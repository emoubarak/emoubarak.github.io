#!/usr/bin/env python3
"""Render a resume (PDF) from a selection of facts. Every sentence comes from facts.toml, never from a model.

  python3 render.py ../instance/selections/main.toml                 outputs/main-en.pdf in the instance
  python3 render.py ../instance/selections/main.toml --language fr   another language
  python3 render.py --check                                          check the facts only

Refuses the PDF when a fact is unknown or private, when forbidden wording appears, when a fact and the one it replaces
are both selected, or when the resume is not exactly two pages that an applicant tracking system can read.
The preamble and header come from the LaTeX file set by `template` in config.toml.
"""
import argparse
import pathlib
import re
import subprocess
import sys
import tempfile
import tomllib

import common


def forbidden(text, one_fact=True):
    """Rules that link two ideas (".*") only apply inside one fact, not from one end of the resume to the other."""
    return [f'"{m.group(0)}": {why}' for rule, why in common.facts().get("forbidden", {}).items()
            if (one_fact or ".*" not in rule) and (m := re.search(rule, text, re.I))]


def tex(text):
    """Fact markup to LaTeX: **bold**, ==result==, *italic*, [text](link)."""
    links = []

    def link(m):
        links.append(rf"\link{{{m[2].replace('%', chr(92) + '%')}}}{{{m[1]}}}")
        return f"\x00{len(links) - 1}\x00"
    text = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", link, text)
    text = re.sub(r"([&%#$_])", r"\\\1", text).replace("€", r"\texteuro{}").replace("®", r"\textregistered{}")
    text = re.sub(r"(\d) (\d{3})", r"\1\\,\2", text)
    text = re.sub(r"\*\*(.+?)\*\*", r"\\textbf{\1}", text)
    text = re.sub(r"==(.+?)==", r"\\m{\1}", text)
    text = re.sub(r"\*(.+?)\*", r"\\textit{\1}", text)
    return re.sub("\x00(\\d+)\x00", lambda m: links[int(m[1])], text)


def chosen(selection):
    facts, errors = common.facts()["fact"], []
    for i in selection["facts"]:
        if i not in facts:
            errors.append(f"unknown fact: {i}")
        elif facts[i].get("status", "public") != "public":
            errors.append(f"fact not public: {i}")
        elif facts[i].get("replaces") in selection["facts"]:
            errors.append(f"{i} replaces {facts[i]['replaces']}: keep one of the two")
    if len(set(selection["facts"])) < len(selection["facts"]):
        errors.append("the same fact is selected twice")
    if selection["summary"] not in common.facts()["summary"]:
        errors.append(f"unknown summary: {selection['summary']}")
    if errors:
        sys.exit("Resume refused\n- " + "\n- ".join(errors))
    return [facts[i] for i in selection["facts"]]


def template(language):
    """Everything before the first section of the template, with its location line left to fill."""
    path = common.INSTANCE / common.config()["template"].format(lang=language)
    text = path.read_text()
    head = text[: text.index("\\section*{")]
    shown = common.frame()["location"]["public"][language]
    if shown not in head:
        sys.exit(f"Resume refused: the location line of {path.name} changed, update [location.public] in frame.toml")
    return head, shown


def document(selection, language):
    facts, frame = chosen(selection), common.frame()
    title, entries = frame["headings"][language], frame["entry"]

    def of(entry):
        return [f for f in facts if f["entry"] == entry]

    def bullets(entry):
        items = "".join(f"    \\needspace{{2\\baselineskip}}\\item {tex(f[language])}\n" for f in of(entry))
        return "\\begin{itemize}\n" + items + "\\end{itemize}\n" if items else ""

    def organization(entry):
        return rf"\org{{{entries[entry]['url']}}}{{{entries[entry]['name']}}}"

    def stack(items):
        return r"\stackline{" + r"\sep ".join(items) + "}\n"

    out = [f"\\section*{{{title['summary']}}}\n{tex(common.facts()['summary'][selection['summary']][language])}\n",
           f"\\section*{{{title['experience']}}}\n"]
    if frame.get("ventures"):
        out.append(rf"\role{{{title['block']}}}{{{title['company']}}}{{{title['country']}}}{{{title['dates']}}}" + "\n")
        for e in frame["ventures"]:  # a venture without a selected fact keeps its line: the history stays complete
            role, activity = entries[e][language]
            out.append(rf"\venture{{{organization(e)}}}{{{role}}}{{{tex(activity)}}}" + "\n" + bullets(e))
        out.append(stack(frame["stack"]["ventures"]))
    for e in frame["jobs"]:
        role, place, dates = entries[e][language]
        out.append("\n\\expsep\n" + rf"\role{{{role}}}{{{organization(e)}}}{{{place}}}{{{dates}}}" + "\n" + bullets(e) + stack(entries[e]["stack"]))
    if of("projects"):
        out.append(f"\n\\section*{{{title['projects']}}}\n\\begin{{itemize}}\n")
        for f in of("projects"):
            name = f["name"] if isinstance(f["name"], str) else f["name"][language]
            out.append(rf"    \project{{{name}}}{{{f['url']}}}{{{tex(f[language])}" + (rf" \stack{{{f['stack']}}}" if f.get("stack") else "") + "}\n")
        out.append("\\end{itemize}\n")
    rows = []
    for s in selection["skills"]:
        s = frame["skills"][s]
        rows.append(s["title"][language] + " & " + r"\cs ".join(rf"\chip{{{x}}}" for x in s.get(f"items_{language}", s["items"])))
    out.append(f"\n\\section*{{{title['skills']}}}\n" + r"\begin{tabularx}{\linewidth}{@{}>{\raggedright\bfseries}p{3cm}>{\raggedright\arraybackslash\setlength{\lineskiplimit}{2pt}\setlength{\lineskip}{4pt}}X@{}}" + "\n")
    out.append(" \\\\[5pt]\n".join(rows) + " \\\\\n\\end{tabularx}\n\n" + f"\\section*{{{title['education']}}}\n{frame['education'][language]}\n\n\\end{{document}}\n")
    head, shown = template(language)
    return head.replace(shown, frame["location"][selection.get("location", "remote")][language]) + "".join(out)


def render(selection, language, name):
    """Render the PDF and its text; return (path, problems). A faulty resume is kept as .refused.pdf, never as .pdf."""
    if check():
        sys.exit("Resume refused: fix the facts first")
    source = document(selection, language)
    target = common.INSTANCE / "outputs" / f"{name}-{language}.pdf"
    target.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        (pathlib.Path(tmp) / "cv.tex").write_text(source)
        for _ in range(3):  # bookmarks and overlays need three passes
            run = subprocess.run(["pdflatex", "-interaction=nonstopmode", "-halt-on-error", "cv.tex"], cwd=tmp, capture_output=True, text=True, errors="replace")
            if run.returncode:
                sys.exit("LaTeX: " + run.stdout[-1500:])
        target.write_bytes((pathlib.Path(tmp) / "cv.pdf").read_bytes())
    text = subprocess.run(["pdftotext", "-layout", target, "-"], capture_output=True, text=True).stdout
    target.with_suffix(".txt").write_text(text)
    flat = re.sub(r"\s+", " ", text)
    problems = forbidden(flat, one_fact=False)
    pages = int(re.search(r"Pages:\s+(\d+)", subprocess.run(["pdfinfo", target], capture_output=True, text=True).stdout)[1])
    if pages != 2:
        problems.append(f"{pages} pages instead of 2")
    frame = common.frame()
    problems += [f"{frame['entry'][e]['name']} cannot be read by an applicant tracking system"
                 for e in frame.get("ventures", []) + frame["jobs"] if frame["entry"][e]["name"] not in flat]
    if "\ufffd" in text:
        problems.append("unreadable characters in the extracted text")
    if problems:
        target.rename(target.with_suffix(".refused.pdf"))
    return target, problems


def check(verbose=False):
    facts, problems = common.facts(), []
    for i, f in facts["fact"].items():
        about = f["name"] if isinstance(f.get("name"), str) else f["entry"]  # a rule may name the entry a fact belongs to
        for language in common.languages():
            problems += [f"{i} ({language}) {x}" for x in forbidden(f"{about} {f[language]}")]
        if not f.get("proof"):
            problems.append(f"{i} has no proof")
    for i, s in facts["summary"].items():
        problems += [f"summary {i} {x}" for language in common.languages() for x in forbidden(s[language])]
    if source := common.config().get("profile"):  # a changed employer, title or date on the site must show up here
        profile = (common.INSTANCE / source).read_text()
        for e in common.frame()["entry"].values():
            for v in (e["name"], e["en"][0].replace("\\&", "&"), *(x.replace("--", "–") for x in e["en"][2:])):
                if f'"{v}"' not in profile:
                    problems.append(f'{e["name"]}: "{v}" is not in {pathlib.Path(source).name}')
    if problems or verbose:
        print("\n".join(problems) or f"{len(facts['fact'])} facts, {len(facts['summary'])} summaries: nothing to report")
    return bool(problems)


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("selection", nargs="?")
    a.add_argument("--language", default="en")
    a.add_argument("--check", action="store_true")
    a = a.parse_args()
    if a.check:
        sys.exit(check(verbose=True))
    if not a.selection:
        sys.exit("give a selection (selections/*.toml) or --check")
    if a.language not in common.languages():
        sys.exit(f"language not configured: {a.language}")
    path = pathlib.Path(a.selection)
    pdf, problems = render(tomllib.loads(path.read_text()), a.language, path.stem)
    if problems:
        sys.exit("Resume refused\n- " + "\n- ".join(problems))
    print(pdf)


if __name__ == "__main__":
    main()
