---
title: "Seven Papers, One Harness: What I Changed in My Claude Code Setup, and What I Refused"
description: "I checked my Claude Code setup against seven recent arXiv papers on agent harnesses. Five of them changed something: a shorter instruction file, a hook that survives compaction, an independent reviewer, and rules that come with a prediction. One I read and declined on purpose."
pubDate: 2026-11-30
tags: ["AI", "Claude", "Workflow"]
cover: "/blog/seven-papers-one-harness.webp"
coverAlt: "A desk with a stack of seven research papers, one of them open beside a laptop whose screen shows a short checklist; a second, smaller screen beside it shows a magnifying glass over the same checklist."
tldr:
  - "Seven recent arXiv papers on agent harnesses, read against my own setup: five changed something, one only confirmed what I had, and I declined the advice of the last one on purpose."
  - "Changes: lighter instructions at startup (26% fewer bytes), a hook that reloads my working rules after a compaction, a reviewer agent that never sees my conclusion, and a prediction attached to every new rule."
  - "My own data mattered as much as the papers: 22 of the 29 repeat corrections I counted came after a rule already existed. Writing more rules was the wrong lever."
---

My [harness](/harness) is everything around the model when I work with Claude Code: instruction files, hooks, skills, memory, scheduled jobs. In September I wrote about [the corrections I kept repeating](/blog/what-i-kept-telling-claude) and how they turned into rules. Two months later the setup had grown, and I wanted to know whether the research agreed with it.

So on 29 November I had Claude read the recent papers on harness engineering, then audit my setup against them. Seven arXiv papers held up when I checked them. Below, what each one measured, and what I changed because of it.

## A shorter instruction file

[Evaluating AGENTS.md](https://arxiv.org/abs/2602.11988) (Gloaguen et al.) tested context files like `CLAUDE.md` on real repository issues. They did not raise task success in general, and they raised inference cost by more than 20% on average. Agents did follow the instructions in those files; the repository overviews did not help.

My global instruction file held rules for everything: how to word a public text, how to file away a downloaded installer, how to handle scraped data. A hook already caps it at 120 lines. The audit moved the rules that only matter in one kind of work to rule files scoped to matching paths, or into the skill that does that work, and left a one-line pointer in the main file.

Measured today, the instruction files loaded at the start of every session went from 21,118 bytes to 15,686, about 26% less. The global file itself shrank less; most of the gain comes from rule files that now load only when they apply. Every rule still exists; a table maps each old line to its new place.

## Rules that survive compaction

Two papers from October looked at what happens when a long session runs out of context and the agent summarises its own history.

- [Benchmarks Are Surprisingly Compaction-Friendly](https://arxiv.org/abs/2610.31778) (Salle et al.) found that the first summary already drops about a third of a task's anti-cheating rules on ProgramBench, and more with each compaction. In real user sessions, instructions about *how* to work and what *not* to do were dropped about six times more often than the description of what to build.
- [Compact-Bench](https://arxiv.org/abs/2610.31710) (Sun et al.) measured that LLM summaries keep at most 16% of recurring details, against 79.1% for mechanical extraction.

The rules most at risk in my file are the ones about method: what counts as done, what is verified and what is not, which files belong to another session.

A hook now runs after each compaction. It reads a short list of working rules back from the instruction file, so a rule I edit or delete follows on its own. Then it copies the task state from the transcript, without a model: the last three messages word for word, the last fifteen files written, the current task list, recent ticket and commit IDs. It only adds context. It blocks nothing.

## A reviewer that never sees my conclusion

[Rethinking Verification in Agent Harnesses](https://arxiv.org/abs/2610.34577) (Zhang et al.) compared 17 ways to check an agent's work, across seven coding models. Independent review by a critic gave the best trade: +5.9 to +9.5 points on Terminal-Bench for 1.13 to 1.25 times the baseline cost. Gates that force the agent itself to check before it stops gained more in some cases, at a much higher cost.

My rules already asked for an independent review on Opus before calling a big change done, and each session wrote its own brief for it. Now the reviewer is an agent with a fixed definition. It gets my original request word for word and the diff, never the author's verdict. It can read and run things, and it has no editing tools. Its instructions tell it to replay: run the tests, take the screenshots, redo my scenario.

Its first job was the audit itself. One change loosened a hook that sends Claude back to work when it asks "shall I run it?" about something I already asked for. Messages like "is there a way to…" are ideas, and the hook should leave them alone. Claude replayed the new version on 4,594 of my real messages: 115 went from triggering the hook to silent. The reviewer read those 115 and found eight that were real orders ("and reorganize", "then start by generating"). The fix keeps those phrasings active. Nothing in the replay had flagged them.

## Every rule is a bet

[Agentic Harness Engineering](https://arxiv.org/abs/2604.25850) (Lin et al.) lets an agent edit its own harness in a loop, with one constraint that interested me most: every edit comes with a prediction, checked against the next round's results. Ten rounds took Terminal-Bench 2 from 69.7% to 77.0%. The ablations put the gain in tools, middleware and memory, not in the system prompt.

I measured my own loop before changing it. Over eight weeks I had made 237 corrections. I grouped the ones that blamed the same precise thing into lessons: among the repeats of those lessons, 22 of 29 happened after a rule already existed, and 14 of the 16 lessons that had a rule saw the correction come back, after eight days in the median. Of the twelve rules written after a lesson first appeared, none came from the weekly pass alone: nine were written in the session that received the correction, three in a pass I started by hand.

Running the pass more often would have bought almost nothing. So the pass stays weekly, and every rule it writes now carries a bet: a pattern for the correction it targets, which should become rarer. After 21 days the pass counts again. A rule that changed nothing gets proposed for removal, since keeping a rule that does nothing still costs context.

## Read, and nothing to change

[An Empirical Study of Harness Design for Coding Agents](https://arxiv.org/abs/2609.20804) (Fan et al.) varied planning, tools and context management across 176 settings. Planning helps weaker models and mostly saves cost for strong ones; models that are good at bash do fine with bash alone; making elided content recoverable added machinery that models rarely used. I don't run my own agent loop, so nothing here applied directly. It did argue against adding machinery for its own sake.

## The paper I declined

[Guardrails Beat Guidance](https://arxiv.org/abs/2604.11088) (Zhang et al.) is the one I disagreed with in practice. Across 679 rule files and over 5,000 Claude Code runs, every rule that helped on its own was a negative constraint ("do not refactor unrelated code"), and every one that hurt was a positive directive. The authors advise constraining what agents must not do.

My setup already has hooks that refuse a few things: a secret in a push, a new file at the root of my home folder. My setup stays open by choice, so I added none. The existing guards got their bugs fixed, without being tightened.

The same paper also found that random rules lifted performance as much as curated ones (+13.8 points each on their subset), which they read as context priming. To me that is one more reason to keep the instruction file short.

## From here

Starting in January, a scheduled job does this review on the first of each month: the month's papers and threads, a measurement of the setup, the safe fixes, and a report with whatever waits for my approval. The weekly pass and the monthly review both keep the [harness page](/harness) current, so what it describes is what runs.
