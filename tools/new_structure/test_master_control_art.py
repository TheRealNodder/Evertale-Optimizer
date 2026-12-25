from __future__ import annotations

import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import MASTER_CONTROL as control


class ArtButtonTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.tool = Path(tmp.name)
        for name in ("venv/Scripts/python.exe", "scripts/get_new_art.py"):
            (self.tool / name).parent.mkdir(parents=True)
            (self.tool / name).touch()

    def run_with(self, code, out="", err=""):
        done = subprocess.CompletedProcess([], code, out, err)
        with patch.object(control.subprocess, "run", return_value=done):
            return control.pull_new_art(self.tool)

    def test_result_line_is_shown(self):
        self.assertEqual(self.run_with(0, "Downloading x\nChecked 3 pictures. Saved 1\n"), "Checked 3 pictures. Saved 1")

    def test_failure_reports_the_reason(self):
        with self.assertRaisesRegex(RuntimeError, "Art pull stopped: offline"):
            self.run_with(1, "Downloading x\n", "Art pull stopped: offline\n")

    def test_missing_tool_is_explained(self):
        with self.assertRaisesRegex(RuntimeError, "not found"):
            control.pull_new_art(self.tool / "elsewhere")


if __name__ == "__main__":
    unittest.main()
