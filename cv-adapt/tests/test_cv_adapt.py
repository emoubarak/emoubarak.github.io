"""Run with: python3 -m unittest discover -s cv-adapt/tests. No LaTeX, network or model needed."""
import csv
import gzip
import json
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile
import unittest

HERE = pathlib.Path(__file__).resolve().parents[1]
TMP = tempfile.TemporaryDirectory()
os.environ["CV_INSTANCE"] = str(pathlib.Path(TMP.name) / "instance")
shutil.copytree(HERE / "example", os.environ["CV_INSTANCE"])
sys.path.insert(0, str(HERE))

import adapt, collect, common, engine, judge, render  # noqa: E401, E402

POSTING = dict(title="Backend Engineer", locations=["Remote, Europe"], text="Python and SQL.", company="acme", url="https://example.com/1", pay="")


class Render(unittest.TestCase):
    def test_example_is_clean_and_renders_to_latex(self):
        self.assertFalse(render.check())
        source = render.document({"summary": "main", "facts": ["north-api-detail", "tool-labels"], "skills": ["programming"]}, "en")
        self.assertIn("Lyon, open to remote work", source)
        self.assertNotIn("remote or relocation", source)
        self.assertIn(r"\m{no lost order}", source)

    def test_refuses_unknown_private_doubled_and_replaced_facts(self):
        for facts, why in ((["nope"], "unknown"), (["north-budget"], "not public"), (["north-api", "north-api-detail"], "replaces"), (["north-api"] * 2, "twice")):
            with self.assertRaises(SystemExit) as stop:
                render.chosen({"summary": "main", "facts": facts})
            self.assertIn(why, str(stop.exception))

    def test_forbidden_wording(self):
        self.assertTrue(render.forbidden("an Expert in SQL"))
        self.assertTrue(render.forbidden("label-press, a million downloads"))
        self.assertFalse(render.forbidden("label-press. Elsewhere, a million rows", one_fact=False))

    def test_markup(self):
        self.assertEqual(render.tex("50% of **R&D**, [see](https://x.y/a%20b)"), r"50\% of \textbf{R\&D}, \link{https://x.y/a\%20b}{see}")


class Adapt(unittest.TestCase):
    def test_any_answer_becomes_a_valid_selection(self):
        s = adapt.clean({"summary": "?", "facts": ["north-api-detail", "north-api", "north-budget", "made-up"], "skills": ["languages"], "requirements": [{"requirement": "SQL", "state": "proven"}, "noise"]})
        self.assertEqual((s["summary"], s["facts"], s["skills"], len(s["requirements"])), ("main", ["north-api-detail"], ["languages", "programming"], 1))

    def test_core_facts_are_added(self):
        self.assertEqual(adapt.clean({"facts": ["tool-labels"]})["facts"], ["tool-labels", "north-api"])

    def test_private_facts_never_reach_the_model(self):
        self.assertNotIn("hosting budget", adapt.question(POSTING))
        self.assertNotIn("north-budget", json.dumps(adapt.schema()))

    def test_journal_never_rewrites_a_sent_application(self):
        pdf, path = common.INSTANCE / "outputs/x/cv-en.pdf", common.INSTANCE / "journal.csv"
        self.assertIsNone(adapt.journal(POSTING, pdf, 60))
        self.assertIsNone(adapt.journal(POSTING, pdf, ""))
        rows = list(csv.DictReader(path.read_text().splitlines()))
        self.assertEqual([(r["score"], r["state"]) for r in rows], [("60", "prepared")])
        path.write_text(path.read_text().replace("prepared", "sent"))
        self.assertEqual(adapt.journal(POSTING, pdf, 80), "sent")
        self.assertIn(",60,sent,", path.read_text())


class Engine(unittest.TestCase):
    def tearDown(self):
        common.config().pop("engine", None)

    def test_no_default(self):
        with self.assertRaises(engine.EngineError):
            engine.ask("s", "t")

    def test_command_receives_instructions_and_schema(self):
        echo = "import sys,json;print('Here: '+json.dumps({'got':sys.stdin.read(),'args':sys.argv[1:]}))"
        common.config()["engine"] = {"type": "command", "command": [sys.executable, "-c", echo, "{model}"], "model": "m"}
        answer = engine.ask("SYSTEM", "TEXT", {"type": "object"})
        self.assertTrue(answer["got"].startswith("SYSTEM") and answer["got"].endswith("TEXT") and '"object"' in answer["got"])
        self.assertEqual(answer["args"], ["m"])
        common.config()["engine"].update(command=[sys.executable, "-c", echo, "{system}"], schema_args=["{schema}"])
        self.assertEqual(engine.ask("a {model}", "TEXT", {"type": "object"}), {"got": "TEXT", "args": ["a {model}", '{"type": "object"}']})

    def test_wrapped_and_unreadable_answers(self):
        self.assertEqual(engine.parse('{"structured_output": {"a": 1}}'), {"a": 1})
        self.assertRaises(engine.EngineError, engine.parse, "sorry")
        self.assertRaises(engine.EngineError, engine.parse, "{not json}")

    def test_anonymous(self):
        text = judge.anonymous("Ada Example\nada@example.com, Lyon\nsee ada-example.dev\n")
        self.assertEqual(text, "Candidate A\nsee [redacted]\n")


class Market(unittest.TestCase):
    def test_collect_then_shortlist(self):
        raw = common.folder("postings", "raw", "2026-01-02")
        jobs = [dict(title="Backend Engineer", location="Remote, Europe", isRemote=True, jobUrl="https://example.com/a", publishedAt="2026-01-01",
                     descriptionPlain="Python. 3+ years. Salary €80,000 - €100,000. We can sponsor visas."),
                dict(title="Office Manager", location="Paris", jobUrl="https://example.com/b")]
        (raw / "a-acme.json.gz").write_bytes(gzip.compress(json.dumps({"jobs": jobs}).encode()))
        (raw / "rates.json").write_text('{"rates": {"EUR": 0.8}}')
        for script in (["collect.py", "--replay"], ["shortlist.py"]):
            subprocess.run([sys.executable, HERE / script[0], *script[1:]], check=True, capture_output=True)
        (p,) = json.loads((common.INSTANCE / "postings/target.json").read_text())
        self.assertEqual((p["usd"], p["access"], p["visa_yes"], p["threshold"], p["skills"]), ([100000, 125000], "remote_from_home", True, 3, ["Python"]))


class Public(unittest.TestCase):
    def test_no_owner_data_in_the_code(self):
        for f in HERE.glob("*.py"):
            self.assertIsNone(re.search(r"/home/|@gmail|moubarak", f.read_text(), re.I), f.name)

    def test_help_works_without_an_instance(self):
        for f in ("adapt", "collect", "judge", "render", "shortlist"):
            subprocess.run([sys.executable, HERE / f"{f}.py", "--help"], check=True, capture_output=True, env={**os.environ, "CV_INSTANCE": "/nonexistent"})


if __name__ == "__main__":
    unittest.main()
