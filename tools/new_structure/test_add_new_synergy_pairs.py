from __future__ import annotations

import json
import tempfile
import unittest
from pathlib import Path

import add_new_synergy_pairs as pairs
import run_safe_new_data_ingest as ingest


def entry(family, text, rarity="SSR"):
    return {
        "name": family, "rarity": rarity, "stars": 6, "internal": {"family": family},
        "resolved": {"activeSkills": {"A": {"localization": {"description": text}}}},
    }


POISONER = entry("Poisoner", "Super Poisons all enemies.")
PAYOFF = entry("Payoff", "400% damage to 2 enemies if they are poisoned.")
PLAIN = entry("Plain", "400% damage to 1 enemy.\nRemoves Poison and grants a Poison Ward.")


class NewPairTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.repo = Path(tmp.name)
        for name in (pairs.LIST_REL, pairs.CHARACTERS_REL):
            (self.repo / name).parent.mkdir(parents=True, exist_ok=True)
        pairs.write_json(self.repo / pairs.LIST_REL, {"schemaVersion": 1, "updated": "2026-01-01", "links": []})
        self.build(entry("Old", "Super Poisons all enemies."))

    def build(self, *entries):
        pairs.write_json(self.repo / pairs.CHARACTERS_REL, {"entries": list(entries)})
        return pairs.add_pairs(self.repo)

    def links(self):
        return json.loads((self.repo / pairs.LIST_REL).read_text(encoding="utf-8"))["links"]

    def test_new_pair_is_added_once_and_marked_unreviewed(self):
        old = entry("Old", "Super Poisons all enemies.")
        self.assertIn("added", self.build(old, POISONER, PAYOFF)[0])
        self.build(old, POISONER, PAYOFF)
        (link,) = self.links()
        self.assertEqual(link["families"], ["Payoff", "Poisoner"])
        self.assertEqual(link["keywords"], ["poison", "setup-payoff"])
        self.assertEqual(link["conditions"], pairs.CONDITION)

    def test_units_without_a_shared_status_are_not_added(self):
        self.assertIn("not added", self.build(POISONER, PLAIN)[0])
        self.assertEqual(self.links(), [])

    def test_older_and_lower_rarity_units_are_left_alone(self):
        self.build(entry("Old", "Super Poisons all enemies."), PAYOFF, entry("Common", "Super Poisons all enemies.", "SR"))
        self.assertEqual(self.links(), [])

    def test_the_entry_build_runs_the_step(self):
        self.assertIn("add_new_synergy_pairs.py", ingest.FAST_POST_PIPELINE_STEPS)

    def test_live_pair_is_recognised(self):
        repo = Path(__file__).resolve().parents[2]
        forms = pairs.newest_forms(pairs.read_json(repo / pairs.CHARACTERS_REL)["entries"])
        text = [pairs.skill_text(forms[family]) for family in ("FafnirRegular", "OdinDark")]
        self.assertEqual(pairs.shared_statuses(*text), ["poison"])


if __name__ == "__main__":
    unittest.main()
