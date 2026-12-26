# cv-adapt

The tool behind the [CV of this site](https://moubarak.dev/cv). It takes the link of a job posting and returns a two-page resume, a score and the list of requirements the resume does not prove.

A model picks and orders facts from a verified list. It writes no sentence of the resume, and nothing is sent to anyone.

```bash
cp -r cv-adapt/example instance      # then edit the files, and set [engine] in instance/config.toml
python3 cv-adapt/render.py --check
python3 cv-adapt/adapt.py https://jobs.ashbyhq.com/<company>/<id>
```

The example fills less than two pages, so `render.py` keeps it as `.refused.pdf` until you add facts.

Needs Python 3.11 or later, `pdflatex` and poppler (`pdftotext`, `pdfinfo`). No Python package.

## Which command

| Need | Command |
| :--- | :------ |
| A resume for one posting | `adapt.py <link>` (Ashby, Greenhouse, Lever), or `adapt.py --text posting.txt --title … --company …` |
| A fixed resume | `render.py ../instance/selections/main.toml --language en` |
| Check the facts after an edit | `render.py --check` |
| Compare resumes on one posting | `judge.py posting.json a=a.txt b=b.txt` |
| Read the market | `collect.py`, then `shortlist.py` |
| Redo the analysis without downloading | `collect.py --replay` |

## Your data

Everything personal lives in `instance/`, which git ignores (`CV_INSTANCE` points elsewhere). [`example/`](example) is a fictional one.

| File | Holds |
| :--- | :---- |
| `facts.toml` | facts with their proof, summaries, forbidden wording |
| `frame.toml` | employers, titles, dates, skills: the same on every resume |
| `config.toml` | model, languages, LaTeX template, anonymization |
| `market.toml` | companies to read, job families, skills to count |
| `selections/` | fixed resumes |
| `journal.csv` | one line per posting, an application already sent is never rewritten |
| `postings/`, `outputs/` | raw archives, resumes and reports |

The model is any command line agent or OpenAI-compatible endpoint: see [`engine.py`](engine.py). `collect.py` and `render.py` use none.

## What blocks a PDF

- a fact that is unknown, private, selected twice, or selected with the one it replaces;
- wording listed in `[forbidden]`;
- anything other than two pages, or an employer name that `pdftotext` cannot read back.

## Sources

| Data | Source |
| :--- | :----- |
| Postings | public Ashby, Greenhouse and Lever APIs, no key |
| Exchange rates | api.frankfurter.dev, no key |

## Limits

- The score compares versions of a resume with each other. It does not predict a reply.
- The model that picks the facts may also be the one that scores them, so the score can flatter the selection.
- `access` is read from the text of the posting. A posting silent about visas is `to_check`.

Tests: `python3 -m unittest discover -s cv-adapt/tests`. License: [MIT](LICENSE), for this folder only.
