#!/usr/bin/env python3
"""Add character pairs that arrived in the same entry build to the synergy list.

A pair is added only when one unit inflicts a status and the other gains from it.
Pairs added here carry a condition, so the site shows them but they never change
team ranking until someone reviews them and removes the condition.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from datetime import date
from itertools import combinations
from pathlib import Path
from typing import Any, Dict, List

LIST_REL = "data/character_synergy.json"
SEEN_REL = "data/synergy_seen_characters.json"
CHARACTERS_REL = "apkfiles/entries/bundles/characters.live.bundle.json"
SOURCE = "https://github.com/TheRealNodder/Evertale-Optimizer/tree/main/apkfiles/entries/characters"
CONDITION = "Added automatically by the entry build; not reviewed yet, so it does not affect ranking."
STATUSES = {"poison": "Poison", "sleep": "Sleep", "burn": "Burn", "stun": "Stun"}
GRADE = r"(?:(?:Super|Mega|Lethal|Ultra|Cursed|Deep|Searing) )?"
WHO = r"(?:all|them|that|the|each|random|an?|up to|\d+)\b"
# How the game's skill text says a unit causes each status, and gains from it.
# Burn teams set themselves and their allies alight, so units count there, not only enemies.
INFLICT = {
    "poison": rf"\b{GRADE}Poisons {WHO}|\b(?:be|becomes?|get) {GRADE}Poisoned\b|\bGrants? (?:the )?{GRADE}Poison status effect to|\bgranted (?:the )?{GRADE}Poison\b(?! Wards?)|\b(?:Super|Mega|Lethal) Poison (?:status effect )?for \d+TU",
    "sleep": rf"\bputs? [^.\n]{{0,40}}\b(?:to sleep|asleep)\b|\bGrants? (?:the )?{GRADE}Sleep status effect to|\bgranted (?:the )?{GRADE}Sleep\b(?! Wards?)|\b(?:Cursed|Deep) Sleep for \d+TU|\bSleeps {WHO}",
    "burn": rf"\b(?:granted|gains?|grants?) (?:the )?{GRADE}Burn\b(?! Wards?)|\bBurns {WHO}|\b(?:be|becomes?|get) burned\b",
    "stun": rf"\bStuns {WHO}|\b(?:be|becomes?|get) stunned\b",
}
GAIN = {
    "poison": r"\bpoisoned (?:enem|target)|\bif they are poisoned\b|\benem(?:y|ies)\b[^.\n]{0,40}\b(?:is|are) poisoned\b",
    "sleep": r"\bsleeping (?:enem|target)|\bif they are (?:asleep|sleeping)\b|\benem(?:y|ies)\b[^.\n]{0,40}\b(?:is|are) (?:asleep|sleeping)\b",
    "burn": r"\bburning (?:enem|target|all|unit)|\b(?:units?|allies|ally|enem(?:y|ies)) (?:that (?:have|has) |with )(?:the )?burn\b",
    "stun": r"\bstunned (?:enem|target)|\bif they are stunned\b|\benem(?:y|ies)\b[^.\n]{0,40}\b(?:is|are) stunned\b",
}
NOT_CAUSING = r"\b(?:cannot|removes?|prevents?|ignores?)\b"
# Every burning unit's text repeats this rule, so it says nothing about the unit itself.
COMMON_RULE = r"Any unit that deals damage to or is dealt damage by a unit with burn will also become burned\."


def read_json(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8-sig"))


def write_json(path: Path, data: Any) -> None:
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n")


def skill_text(entry: Dict[str, Any]) -> str:
    resolved = entry.get("resolved") or {}
    return "\n".join(
        str((detail.get("localization") or {}).get("description") or "")
        for group in ("activeSkills", "passives")
        for detail in (resolved.get(group) or {}).values()
        if isinstance(detail, dict)
    )


def inflicts(text: str, status: str) -> bool:
    sentences = re.split(r"(?<=\.)\s+|\n+", re.sub(COMMON_RULE, "", text, flags=re.I))
    return any(re.search(INFLICT[status], sentence, re.I) and not re.search(NOT_CAUSING, sentence, re.I) for sentence in sentences)


def gains_from(text: str, status: str) -> bool:
    return bool(re.search(GAIN[status], re.sub(COMMON_RULE, "", text, flags=re.I), re.I))


def shared_statuses(first: str, second: str) -> List[str]:
    return [
        status for status in STATUSES
        if (inflicts(first, status) and gains_from(second, status)) or (inflicts(second, status) and gains_from(first, status))
    ]


def newest_forms(entries: List[Dict[str, Any]]) -> Dict[str, Dict[str, Any]]:
    forms: Dict[str, Dict[str, Any]] = {}
    for entry in entries:
        family = (entry.get("internal") or {}).get("family")
        if family and entry.get("rarity") == "SSR" and int(entry.get("stars") or 0) >= int(forms.get(family, {}).get("stars") or 0):
            forms[family] = entry
    return forms


def add_pairs(repo: Path) -> List[str]:
    """Update the synergy list and return the lines to print."""
    forms = newest_forms(read_json(repo / CHARACTERS_REL)["entries"])
    seen_path, list_path = repo / SEEN_REL, repo / LIST_REL
    if not seen_path.is_file():
        write_json(seen_path, {"schemaVersion": 1, "families": sorted(forms)})
        return ["Synergy list: recorded the current characters. New pairs are checked from the next build."]
    seen = set(read_json(seen_path)["families"])
    new = sorted(set(forms) - seen)
    if not new:
        return ["Synergy list: no new SSR characters."]
    data = read_json(list_path)
    known = {tuple(link["families"]) for link in data["links"]}
    lines: List[str] = []
    changed = False
    for pair in combinations(new, 2):
        names = [forms[family].get("name") or family for family in pair]
        label = " + ".join(names)
        shared = shared_statuses(*(skill_text(forms[family]) for family in pair))
        if pair in known:
            lines.append(f"Synergy list: {label} is already listed.")
        elif shared:
            words = " and ".join(STATUSES[status] for status in shared)
            data["links"].append({
                "families": list(pair), "kind": "synergy", "status": "source-supported",
                "note": f"Released together: one inflicts {words} and the other gains from it.",
                "conditions": CONDITION, "keywords": [*shared, "setup-payoff"], "sources": [SOURCE],
            })
            changed = True
            lines.append(f"Synergy list: added {label} ({words}). Not reviewed, so rankings do not change.")
        else:
            lines.append(f"Synergy list: {label} share no status link, so they were not added.")
    if changed:
        data["updated"] = date.today().isoformat()
        write_json(list_path, data)
    write_json(seen_path, {"schemaVersion": 1, "families": sorted(seen | set(forms))})
    return lines or [f"Synergy list: {forms[new[0]].get('name') or new[0]} arrived alone; no pair to check."]


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo", default=".")
    repo = Path(parser.parse_args().repo).resolve()
    try:
        print("\n".join(add_pairs(repo)))
    except Exception as error:  # The synergy list must never block the game data build.
        print(f"WARNING: the synergy list was not updated: {error}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
