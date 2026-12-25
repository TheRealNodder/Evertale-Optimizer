#!/usr/bin/env python3
from __future__ import annotations

from path_utils import display_command, display_path, display_report

import argparse
import json
import subprocess
import sys
import time
from pathlib import Path
from typing import Any, Dict, List

from path_utils import find_repo_root, resolve_repo_path

ROOT_MARKERS = ["apkfiles", "tools"]
REPORT_REL = "apkfiles/entries/reports/safe_new_data_ingest_report.json"
PIPELINE_SCRIPT = "run_entry_pipeline.py"

PASSIVE_REGISTRY_STEP = "build_passive_definition_registry.py"
PASSIVE_REGISTRY_REL = "apkfiles/entries/runtime/passive_definition_registry.json"

FAST_POST_PIPELINE_STEPS = [
    # Offline provenance sidecar first, so validate_entries.py checks a fresh file.
    # It is not part of the runtime manifest and is never loaded by pages.
    PASSIVE_REGISTRY_STEP,
    "extract_optimizer_knowledge.py",
    "build_optimizer_ability_graph.py",
    "build_optimizer_runtime_model.py",
    "split_optimizer_runtime_model.py",
    "runtime_optimizer_trace.py",
    "validate_entries.py",
    "audit_master_field_contract.py",
    "add_new_synergy_pairs.py",
]

ORDER_REPORTS = {
    "characters": "apkfiles/entries/reports/character_order_sync_report.json",
    "weapons": "apkfiles/entries/reports/weapon_order_sync_report.json",
    "accessories": "apkfiles/entries/reports/accessory_order_sync_report.json",
    "bosses": "apkfiles/entries/reports/boss_order_sync_report.json",
}

RUNTIME_MANIFEST = "apkfiles/entries/runtime/optimizer_runtime_manifest.json"
VALIDATION_REPORT = "apkfiles/entries/reports/validation_report.json"
ENTRY_PIPELINE_REPORT = "apkfiles/entries/reports/entry_pipeline_report.json"
FIELD_CONTRACT_REPORT = "apkfiles/entries/reports/master_field_contract_audit_report.json"
LIVE_DATA_CONFIG_REPORT = "apkfiles/entries/reports/live_data_config_version_report.json"


def read_json(path: Path, fallback: Any = None) -> Any:
    try:
        return json.loads(path.read_text(encoding="utf-8-sig"))
    except Exception:
        return fallback


def write_json(path: Path, data: Any) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(display_report(data, path), ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def run_command(repo: Path, command: List[str], label: str, dry_run: bool = False) -> Dict[str, Any]:
    started = int(time.time())
    printable = " ".join(display_command(command, repo))
    print("\n" + "=" * 78)
    print(f"STEP: {label}")
    print(f"COMMAND: {printable}")
    print("=" * 78)

    if dry_run:
        return {
            "label": label,
            "command": printable,
            "status": "dry_run_skipped",
            "returnCode": 0,
            "startedAt": started,
            "finishedAt": int(time.time()),
            "durationSeconds": 0,
        }

    result = subprocess.run(command, cwd=str(repo))
    finished = int(time.time())
    return {
        "label": label,
        "command": printable,
        "status": "ok" if result.returncode == 0 else "failed",
        "returnCode": result.returncode,
        "startedAt": started,
        "finishedAt": finished,
        "durationSeconds": finished - started,
    }


def summarize_order_reports(repo: Path) -> Dict[str, Any]:
    out: Dict[str, Any] = {}
    for category, rel in ORDER_REPORTS.items():
        payload = read_json(repo / rel, {}) or {}
        out[category] = {
            "report": rel,
            "appendedNewEntries": int(payload.get("appendedNewEntries") or 0),
            "missingCanonicalEntries": int(payload.get("missingCanonicalEntries") or 0),
            "orderedCount": int(payload.get("orderedCount") or 0),
            "canonicalExistingCount": int(payload.get("canonicalExistingCount") or 0),
            "indexEntryCount": int(payload.get("indexEntryCount") or 0),
            "appended": payload.get("appended", [])[:50],
        }
    return out


def summarize_runtime_manifest(repo: Path) -> Dict[str, Any]:
    manifest = read_json(repo / RUNTIME_MANIFEST, {}) or {}
    chunks = manifest.get("chunks") or {}
    return {
        "manifest": RUNTIME_MANIFEST,
        "runtimeFlags": manifest.get("runtimeFlags") or {},
        "chunks": {key: {"file": row.get("file"), "count": row.get("count")} for key, row in chunks.items() if isinstance(row, dict)},
    }


def summarize_validation(repo: Path) -> Dict[str, Any]:
    payload = read_json(repo / VALIDATION_REPORT, {}) or {}
    return {
        "report": VALIDATION_REPORT,
        "status": payload.get("status"),
        "errors": payload.get("errors", [])[:100] if isinstance(payload.get("errors"), list) else payload.get("errors"),
        "warnings": payload.get("warnings", [])[:100] if isinstance(payload.get("warnings"), list) else payload.get("warnings"),
    }


def summarize_field_contract(repo: Path) -> Dict[str, Any]:
    payload = read_json(repo / FIELD_CONTRACT_REPORT, {}) or {}
    return {
        "report": FIELD_CONTRACT_REPORT,
        "status": payload.get("status"),
        "errorCount": int(payload.get("errorCount") or 0),
        "warningCount": int(payload.get("warningCount") or 0),
        "entrySummary": payload.get("entrySummary") or {},
        "runtimeSummary": payload.get("runtimeSummary") or {},
        "errors": payload.get("errors", [])[:100] if isinstance(payload.get("errors"), list) else payload.get("errors"),
        "warnings": payload.get("warnings", [])[:100] if isinstance(payload.get("warnings"), list) else payload.get("warnings"),
    }


def summarize_live_data_config(repo: Path) -> Dict[str, Any]:
    return read_json(repo / LIVE_DATA_CONFIG_REPORT, {}) or {"report": LIVE_DATA_CONFIG_REPORT, "status": "missing"}


def passive_registry_freshness(steps: List[Dict[str, Any]], args: argparse.Namespace) -> Dict[str, Any]:
    """Never let a skipped, partial or failed run imply the sidecar is current."""
    step = next((s for s in steps if s.get("label") == PASSIVE_REGISTRY_STEP), None)
    validation = next((s for s in steps if s.get("label") == "validate_entries.py"), None)
    generated = bool(step and step.get("status") == "ok" and step.get("returnCode") == 0)
    validated = bool(generated and validation and validation.get("status") == "ok" and validation.get("returnCode") == 0)
    if args.dry_run:
        state = "not_refreshed_dry_run"
    elif args.skip_post_checks:
        state = "not_refreshed_post_checks_skipped"
    elif step is None:
        state = "not_refreshed_pipeline_stopped_before_registry"
    elif not generated:
        state = "refresh_failed"
    elif validation is None:
        state = "generated_unvalidated"
    elif not validated:
        state = "validation_failed"
    else:
        state = "validated"
    current = state == "validated"
    return {"path": PASSIVE_REGISTRY_REL, "state": state,
            "generated": generated and not args.dry_run and not args.skip_post_checks,
            "validated": current, "refreshed": current}


def step_command(tools_dir: Path, raw_step: str) -> List[str]:
    parts = raw_step.split()
    return [sys.executable, str(tools_dir / parts[0]), *parts[1:]]


def main() -> int:
    parser = argparse.ArgumentParser(description="Run safe append-only new-data ingest, runtime rebuild, and fast checks.")
    parser.add_argument("--raw", default=None, help="Input folder containing Monster.json, Weapon.json, Equipment.json, Boss.json. Defaults to ./apkfiles when --extract is used.")
    parser.add_argument("--extract", action="store_true", help="Run extraction from apkfiles/raw game JSON before rebuilding bundles.")
    parser.add_argument("--force", action="store_true", help="Pass --force into run_entry_pipeline.py extraction step.")
    parser.add_argument("--no-resume", action="store_true", help="Ignore partial extraction markers. Used only with --extract.")
    parser.add_argument("--skip-post-checks", action="store_true", help="Only run the entry pipeline; skip runtime rebuild/checks.")
    parser.add_argument("--full-audit", action="store_true", help="Compatibility flag; audit-only tools were removed from the operational pipeline.")
    parser.add_argument("--dry-run", action="store_true", help="Print intended commands without running them.")
    args = parser.parse_args()

    repo = find_repo_root(Path(__file__).resolve())
    tools_dir = repo / "tools" / "new_structure"
    report_path = repo / REPORT_REL

    input_folder = resolve_repo_path(repo, args.raw, "apkfiles")
    should_extract = bool(args.extract or args.raw or args.force or args.no_resume)

    # The sidecar can only certify repository raw data. Refuse before entry
    # extraction, not after it has left entries/runtime at different generations.
    if should_extract and input_folder.resolve() != (repo / "apkfiles").resolve() and not args.dry_run:
        print("ERROR: external --raw cannot be certified; copy raw files into repository apkfiles before ingest. No pipeline steps ran.", file=sys.stderr)
        return 2

    steps: List[Dict[str, Any]] = []
    pipeline_cmd = [sys.executable, str(tools_dir / PIPELINE_SCRIPT)]
    if should_extract:
        pipeline_cmd.append("--extract")
        pipeline_cmd.extend(["--raw", str(input_folder)])
    if args.force:
        pipeline_cmd.append("--force")
    if args.no_resume:
        pipeline_cmd.append("--no-resume")

    final_code = 0
    started = int(time.time())

    first = run_command(repo, pipeline_cmd, "safe_entry_pipeline", args.dry_run)
    steps.append(first)
    if first["returnCode"] != 0:
        final_code = first["returnCode"] or 1

    if final_code == 0 and not args.skip_post_checks:
        post_steps = list(FAST_POST_PIPELINE_STEPS)
        for raw_step in post_steps:
            command = step_command(tools_dir, raw_step)
            if raw_step == PASSIVE_REGISTRY_STEP and should_extract:
                # Same raw source as extraction. The writer rejects an external
                # source before it can replace the repository's trusted sidecar.
                command += ["--input", str(input_folder)]
            result = run_command(repo, command, raw_step.split()[0], args.dry_run)
            steps.append(result)
            if result["returnCode"] != 0:
                final_code = result["returnCode"] or 1
                break

    report = {
        "schemaVersion": 4,
        "purpose": "Single safe runner for append-only new game data ingest and post-ingest checks.",
        "startedAt": started,
        "finishedAt": int(time.time()),
        "status": "ok" if final_code == 0 else "failed",
        "dryRun": args.dry_run,
        "mode": "extract" if should_extract else "safe_rebuild",
        "inputFolder": display_path(input_folder) if should_extract else None,
        "force": args.force,
        "fullAudit": args.full_audit,
        "fullAuditDeprecated": bool(args.full_audit),
        "resume": not args.no_resume,
        "rules": [
            "Existing canonical order is preserved.",
            "New entries are appended by sync_category_order_canonical.py.",
            "This wrapper does not delete, quarantine, or overwrite unrelated data.",
            "Runtime outputs are rebuilt after ingest so the site uses the new extracted data.",
            "Operational rebuilds regenerate optimizer knowledge, ability graph, runtime model, runtime chunks, trace report, the Master Control field contract audit, and the live data cache token.",
            "--full-audit is accepted for compatibility but no longer runs deleted audit-only scripts.",
            "Fresh game JSON files are expected in apkfiles by default when extraction is requested."
        ],
        "steps": steps,
        "passiveDefinitionRegistry": passive_registry_freshness(steps, args),
        "entryPipelineReport": read_json(repo / ENTRY_PIPELINE_REPORT, {}) if not args.dry_run else {},
        "orderSummary": summarize_order_reports(repo) if not args.dry_run else {},
        "runtimeSummary": summarize_runtime_manifest(repo) if not args.dry_run else {},
        "validationSummary": summarize_validation(repo) if not args.dry_run else {},
        "fieldContractSummary": summarize_field_contract(repo) if not args.dry_run else {},
        "liveDataConfigSummary": summarize_live_data_config(repo) if not args.dry_run else {},
        "nextSteps": [
            "Review this report first.",
            "Review apkfiles/entries/reports/master_field_contract_audit_report.json before optimizer work.",
            "Run local server from repo root: python -m http.server 8000.",
            "Test index.html, roster.html, optimizer.html, and test-catalog-v2.html.",
            "Only commit/push after local pages work."
        ],
    }

    if not args.dry_run:
        write_json(report_path, report)

    print("\nSAFE NEW DATA INGEST COMPLETE")
    print(json.dumps({
        "status": report["status"],
        "mode": report["mode"],
        "inputFolder": report["inputFolder"],
        "report": str(report_path),
        "fullAudit": args.full_audit,
        "validationSummary": report["validationSummary"],
        "passiveDefinitionRegistry": report["passiveDefinitionRegistry"],
        "fieldContractSummary": report["fieldContractSummary"],
        "liveDataConfigSummary": report["liveDataConfigSummary"],
    }, ensure_ascii=False, indent=2))
    return final_code


if __name__ == "__main__":
    raise SystemExit(main())
