#!/usr/bin/env python3
"""Fetch game JSON and English localization into a review folder. No dependencies."""
from __future__ import annotations

import argparse
from collections.abc import Callable, Iterator
from contextlib import contextmanager, suppress
import hashlib
from http.client import HTTPException
import json
import os
from pathlib import Path
import re
import shutil
import sys
from tempfile import TemporaryDirectory, gettempdir
import time
from urllib.error import HTTPError, URLError
from urllib.request import HTTPRedirectHandler, Request, build_opener

BASE = "https://prd.evertaleserver.com/Prd300/"
MANIFEST = "Manifest.json"
LOCAL_INDEX = "Localization/FileHashes.json"
ENGLISH = "Localizable_English.txt"
STATE = "download-state.json"
MAX_BYTES = 64 * 1024 * 1024
HERE = Path(__file__).resolve().parent
REPO = HERE.parents[1] if HERE.name == "new_structure" and HERE.parent.name == "tools" else None
DEFAULT_OUTPUT = (REPO.parent if REPO else HERE) / "Evertale-Downloads"


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


def make_fetcher() -> Callable[[str], bytes]:
    opener = build_opener(NoRedirect())
    next_request = 0.0

    def fetch(relative: str) -> bytes:
        nonlocal next_request
        for attempt in range(3):
            time.sleep(max(0.0, next_request - time.monotonic()))
            next_request = time.monotonic() + 0.25
            try:
                # All paths are fixed or derived from a validated manifest key.
                req = Request(BASE + relative, headers={"User-Agent": "EvertaleOptimizerDataSync/1.0"})
                with opener.open(req, timeout=20) as response:
                    length = response.headers.get("Content-Length")
                    if length is not None and not 0 < int(length) <= MAX_BYTES:
                        raise ValueError(f"Unexpected Content-Length for {relative}: {length}")
                    data = response.read(MAX_BYTES + 1)
                    if not 0 < len(data) <= MAX_BYTES or (
                        length is not None and len(data) != int(length)
                    ):
                        raise ValueError(f"Empty, incomplete, or oversized response for {relative}")
                    return data
            except HTTPError as exc:
                status = exc.code
                exc.close()
                if status == 429:  # Don't repeatedly call a rate-limiting server.
                    raise RuntimeError(f"{relative}: HTTP 429; retry later") from exc
                if status not in {408, 500, 502, 503, 504} or attempt == 2:
                    raise RuntimeError(f"{relative}: HTTP {status}") from exc
            except (OSError, URLError, HTTPException) as exc:
                if attempt == 2:
                    raise RuntimeError(f"{relative}: {exc}") from exc
            time.sleep(2 ** attempt)
        raise AssertionError("unreachable")

    return fetch


def parse_object(data: bytes, label: str) -> dict:
    obj = json.loads(data.decode("utf-8-sig"))
    if not isinstance(obj, dict):
        raise ValueError(f"{label} must contain a JSON object")
    return obj


def plan(manifest: bytes, localization: bytes) -> dict:
    result = {}
    index = parse_object(manifest, MANIFEST)
    if set(index) != {"unity", "api"}:
        raise ValueError("Main manifest schema changed; review it before syncing")
    seen = {MANIFEST.casefold(), STATE.casefold(), "localization-filehashes.json"}
    for group, entries in index.items():
        if not isinstance(entries, dict) or not entries:
            raise ValueError(f"Missing or invalid manifest section: {group}")
        for key, version in entries.items():
            if not re.fullmatch(r"[A-Za-z][A-Za-z0-9_]{0,79}", key):
                raise ValueError(f"Unsafe or unsupported {group} key: {key!r}")
            if type(version) is not int or version <= 0:
                raise ValueError(f"Invalid published version for {key!r}")
            if re.fullmatch(r"CON|PRN|AUX|NUL|COM[0-9]|LPT[0-9]", key, re.I):
                raise ValueError(f"Reserved filename: {key}")
            name = key + ".json"
            if name.casefold() in seen:
                raise ValueError(f"Duplicate or reserved filename: {name}")
            seen.add(name.casefold())
            result[name] = (name, f"{group}:{version}")
    digest = parse_object(localization, LOCAL_INDEX).get(ENGLISH)
    if not isinstance(digest, str) or not re.fullmatch(r"[0-9a-fA-F]{32}", digest):
        raise ValueError("English file missing a valid published MD5")
    result[ENGLISH] = ("Localization/" + ENGLISH, digest.lower())
    return result


def sha(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def file_sha(path: Path) -> str:
    with path.open("rb") as handle:
        return hashlib.file_digest(handle, "sha256").hexdigest()


def lock_path(folder: Path) -> Path:
    key = sha(os.path.normcase(folder.resolve()).encode("utf-8"))[:16]
    return Path(gettempdir()) / f"evertale-pull-{key}.lock"


@contextmanager
def exclusive(folder: Path) -> Iterator[None]:
    """Allow one pull per folder at a time.

    The operating system holds the lock and drops it when the process ends, even
    after a crash, so the small file left in the temp folder never blocks a run.
    It stays out of the download folder because OneDrive can mark items there
    read-only, which stopped the old lock folder from being removed.
    """
    with lock_path(folder).open("a+b") as handle:
        handle.seek(0)
        try:
            if os.name == "nt":
                import msvcrt
                msvcrt.locking(handle.fileno(), msvcrt.LK_NBLCK, 1)
            else:
                import fcntl
                fcntl.flock(handle, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except OSError as exc:
            raise RuntimeError("Another download is already running. Wait for it to finish, then try again.") from exc
        try:
            yield
        finally:
            if os.name == "nt":  # Closing the file also releases it.
                with suppress(OSError):
                    handle.seek(0)
                    msvcrt.locking(handle.fileno(), msvcrt.LK_UNLCK, 1)


def previous_state(output: Path) -> dict:
    path = output / STATE
    if not path.is_file():
        return {}
    obj = parse_object(path.read_bytes(), STATE)
    if obj.get("schema") != 1 or not isinstance(obj.get("files"), dict):
        raise ValueError(f"Unsupported {STATE}; use a new output folder")
    return obj["files"]


def sync(output: Path, fetch: Callable[[str], bytes], dry_run=False, force=False) -> dict:
    manifest, localization = fetch(MANIFEST), fetch(LOCAL_INDEX)
    targets = plan(manifest, localization)
    prev = previous_state(output)
    metadata = {MANIFEST: manifest, "Localization-FileHashes.json": localization}
    for name in (*targets, *metadata, STATE):
        dest = output / name
        if dest.is_symlink() or (dest.exists() and not dest.is_file()):
            raise ValueError(f"Not a regular destination file: {dest}")
    pending, rows = {}, {}
    for name, (relative, revision) in targets.items():
        path = output / name
        row = prev.get(name, {})
        if (not force and path.is_file() and isinstance(row, dict)
                and row.get("revision") == revision and row.get("sha256") == file_sha(path)):
            rows[name] = row
        else:
            pending[name] = (relative, revision)
    report = {
        "dry_run": dry_run,
        "output": str(output),
        "source_files": len(targets),
        "downloads_needed": list(pending),
        "unchanged": list(rows),
        "no_longer_listed_not_deleted": sorted(set(prev) - targets.keys()),
    }
    if dry_run:
        return report
    with TemporaryDirectory(prefix=".incoming-", dir=output) as tmp:
        stage = Path(tmp)
        changed = []
        for name, (relative, revision) in pending.items():
            print(f"Downloading {name}", file=sys.stderr)
            data = fetch(relative)
            if name == ENGLISH:
                if hashlib.md5(data, usedforsecurity=False).hexdigest() != revision:
                    raise ValueError(f"{ENGLISH} does not match the published checksum")
                data.decode("utf-8-sig")  # Verify expected text encoding.
            elif not isinstance(json.loads(data.decode("utf-8-sig")), (dict, list)):
                raise ValueError(f"{name} is not a JSON object or array")
            checksum = sha(data)
            rows[name] = {"revision": revision, "sha256": checksum, "bytes": len(data)}
            dest = output / name
            if not dest.is_file() or file_sha(dest) != checksum:
                (stage / name).write_bytes(data)
                changed.append(name)
        if pending and (fetch(MANIFEST) != manifest or fetch(LOCAL_INDEX) != localization):
            raise RuntimeError("An upstream index changed during the pull; rerun for a consistent batch")
        metadata[STATE] = (
            json.dumps({"schema": 1, "files": rows}, indent=2, sort_keys=True) + "\n"
        ).encode()
        for name, data in metadata.items():
            dest = output / name
            if not dest.is_file() or file_sha(dest) != sha(data):
                (stage / name).write_bytes(data)
                changed.append(name)
        promote(stage, output, changed)
    report["written"] = changed
    return report


def promote(stage: Path, output: Path, names: list[str]) -> None:
    """Replace only validated files; roll back ordinary write errors."""
    backup = stage / "backup"
    backup.mkdir()
    for name in names:
        dest = output / name
        if dest.is_symlink() or (dest.exists() and not dest.is_file()):
            raise ValueError(f"Not a regular destination file: {dest}")
        if dest.exists():
            shutil.copy2(dest, backup / name)
    written = []
    try:
        for name in names:
            (stage / name).replace(output / name)
            written.append(name)
    except OSError:
        for name in reversed(written):
            saved = backup / name
            if saved.exists():
                saved.replace(output / name)
            else:
                (output / name).unlink()
        raise


def update_apkfiles(repo: Path, fetch=None, cache: Path | None = None) -> dict:
    """Download and verify in a separate cache, then update raw inputs only."""
    repo = repo.resolve()
    output = repo / "apkfiles"
    if not output.is_dir() or output.resolve() != output:
        raise ValueError(f"Expected a regular apkfiles folder under {repo}")
    cache = (cache or repo.parent / f"{repo.name}-Downloads").resolve()
    if cache.is_relative_to(repo):
        raise ValueError("Download cache must be outside the repository")
    cache.mkdir(parents=True, exist_ok=True)
    with exclusive(cache):
        result = sync(cache, fetch or make_fetcher())
        manifest = (cache / MANIFEST).read_bytes()
        targets = plan(manifest, (cache / "Localization-FileHashes.json").read_bytes())
        rows = previous_state(cache)
        written = []
        with TemporaryDirectory(prefix=".master-control-pull-", dir=output) as tmp:
            stage = Path(tmp)
            # Commit the manifest last. Keep cache metadata outside apkfiles.
            for name in (*targets, MANIFEST):
                source, dest = cache / name, output / name
                if dest.is_symlink() or (dest.exists() and not dest.is_file()):
                    raise ValueError(f"Not a regular destination file: {dest}")
                expected = sha(manifest) if name == MANIFEST else rows[name]["sha256"]
                if dest.is_file() and file_sha(dest) == expected:
                    continue
                shutil.copyfile(source, stage / name)
                if file_sha(stage / name) != expected:
                    raise ValueError(f"Cached file failed SHA-256 verification: {name}")
                written.append(name)
            promote(stage, output, written)
        result["apkfiles_written"] = written
        return result


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT,
                        help="review folder outside this checkout (default: sibling Evertale-Downloads)")
    parser.add_argument("--dry-run", action="store_true", help="check indexes without writing files")
    parser.add_argument("--force", action="store_true", help="fetch every data file even if already cached")
    args = parser.parse_args()
    output = args.output.resolve()
    try:
        if REPO and output.is_relative_to(REPO):
            raise ValueError("Use a review folder outside the repository")
        if args.dry_run:
            result = sync(output, make_fetcher(), dry_run=True, force=args.force)
        else:
            output.mkdir(parents=True, exist_ok=True)
            with exclusive(output):
                result = sync(output, make_fetcher(), force=args.force)
        print(json.dumps(result, indent=2))
    except (ValueError, OSError, RuntimeError) as exc:
        print(f"Pull failed: {exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

