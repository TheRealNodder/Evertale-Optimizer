from __future__ import annotations

import hashlib
import json
import stat
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

import pull_evertale_manifest as pull

HERE = Path(__file__).resolve().parent
ENGLISH = b"HELLO=Hello\n"
UPSTREAM = {
    pull.MANIFEST: json.dumps({"unity": {"Monster": 2}, "api": {"Shops": 1}}).encode(),
    pull.LOCAL_INDEX: json.dumps({pull.ENGLISH: hashlib.md5(ENGLISH, usedforsecurity=False).hexdigest()}).encode(),
    "Monster.json": b'{"Monster": []}',
    "Shops.json": b"[]",
    "Localization/" + pull.ENGLISH: ENGLISH,
}


class PullLockTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.repo = Path(tmp.name).resolve() / "repo"
        (self.repo / "apkfiles").mkdir(parents=True)
        self.cache = self.repo.parent / "repo-Downloads"
        self.cache.mkdir()
        self.addCleanup(lambda: pull.lock_path(self.cache).unlink(missing_ok=True))

    def update(self):
        return pull.update_apkfiles(self.repo, fetch=UPSTREAM.__getitem__)

    def test_update_writes_files_and_can_run_again(self):
        self.assertIn(pull.MANIFEST, self.update()["apkfiles_written"])
        self.assertEqual((self.repo / "apkfiles" / "Monster.json").read_bytes(), UPSTREAM["Monster.json"])
        self.assertEqual(self.update()["apkfiles_written"], [])

    def test_leftover_read_only_lock_folder_does_not_block(self):
        old = self.cache / ".evertale-pull.lock"
        old.mkdir()
        old.chmod(stat.S_IREAD)
        self.addCleanup(old.chmod, stat.S_IRWXU)
        self.assertTrue(self.update()["apkfiles_written"])

    def test_second_download_is_refused_while_one_runs(self):
        with pull.exclusive(self.cache):
            with self.assertRaisesRegex(RuntimeError, "already running"):
                self.update()
        self.assertTrue(self.update()["apkfiles_written"])

    def test_lock_is_released_after_a_failed_download(self):
        def broken(name):
            raise RuntimeError("offline")
        with self.assertRaisesRegex(RuntimeError, "offline"):
            pull.update_apkfiles(self.repo, fetch=broken)
        self.assertTrue(self.update()["apkfiles_written"])

    def test_lock_is_released_when_the_program_is_killed(self):
        code = ("import sys, time; from pathlib import Path; import pull_evertale_manifest as p\n"
                "with p.exclusive(Path(sys.argv[1])):\n    print('held', flush=True); time.sleep(60)\n")
        child = subprocess.Popen([sys.executable, "-c", code, str(self.cache)], cwd=HERE,
                                 stdout=subprocess.PIPE, text=True)
        try:
            self.assertEqual(child.stdout.readline().strip(), "held")
            with self.assertRaisesRegex(RuntimeError, "already running"):
                self.update()
        finally:
            child.kill()
            child.wait(10)
            child.stdout.close()
        self.assertTrue(self.update()["apkfiles_written"])


if __name__ == "__main__":
    unittest.main()
