---
title: "Case Study: account-state-check, Browser-Agent QA Where the Database Gives the Verdict"
description: "Unit tests and mocked end-to-end suites miss the bugs where the deployed front, the backend and the permissions disagree. I built a browser-agent harness that signs in to the deployed test app as an account in an exact state, checks the outcome in the database, and open-sourced it as an agent skill."
pubDate: 2026-09-19
tags: ["Case Study", "AI", "QA"]
cover: "/blog/case-study-jev-check.webp"
coverAlt: "A laptop celebrating a finished task while the database beside it, under a magnifying glass, shows a cross."
tldr:
  - "An agent's \"done\" is a claim: a SQL query on the test environment's database decides pass or fail."
  - "Accounts are created in exact states (free, Pro, lapsed, team member, frozen team, stranger), used once, and deleted, even when a run fails."
  - "It runs on demand as the coding agent's eyes, never in CI: browser agents are non-deterministic and billed per decision."
---

## Context

[Piktechs](/blog/case-study-piktechs) sells plans: free, Pro, Team, with seats, workspaces and roles. Its worst bugs show the wrong thing to the wrong account: a paywall that lets something through, a member who sees an owner's controls, a lapsed team that still publishes. My unit tests and mocked Playwright suite were green through several of them.

## The problem

Those bugs live where three things meet on the deployed app: the front end, the backend, and the permissions in the database. Mocks replace exactly the part that's wrong. Screenshots show the surface but not whether the data changed. And an AI agent that says "done" after clicking a button proves nothing: in my first runs, zero actions and "done" happened together more than once.

![Monkey puppet side-eye meme: "Agent: Done! (0 actions taken)", then "Me, opening the database".](/blog/memes/case-study-jev-check-1.webp)

## What I built

The harness tests the deployed test app, signed in as an account in a chosen state.

1. **Pick a state.** Free, Pro, lapsed, team member, frozen team, stranger. The harness creates a throw-away account in exactly that state, through the app's own code paths, so the data has the shape production writes.
2. **Sign in without a password.** The session is injected over the DevTools protocol. The agent never sees or types a credential.
3. **Give one plain-English goal.** "Publish the second card." The harness hands it to jev-ultrafast, Browser Use's browser agent ([jev-ultrafast](https://github.com/browser-use/jev-ultrafast)), which follows it on the deployed test environment and reports every control the account could click.
4. **Let the database decide.** A check is a path, a goal, and SQL assertions. The agent's opinion is not part of the verdict.
5. **Clean up, always.** Accounts are deleted at the end of every run, on failure too, with a time-based sweep for anything a killed run left behind.

On top: before/after screenshots cropped to one element for tickets, a host allow-list that fails closed, a guard that refuses a local front end wired to anything but staging, and a dedicated throw-away browser that never touches my real sessions.

![A free account that never paid, told by the billing page that its payment went through](/blog/piktechs-ticket-353-free-account-billing.webp)
*One ticket found this way: the billing page trusted a URL parameter, so a free account that never paid was told its payment was being activated. Reproduced in one command, as a fresh free account.*

## What made an LLM browser agent usable on a real app

Most of the harness code works around five problems:

- **Kill animations.** Dialogs animating in a background tab are invisible to the agent.
- **Wait for the app's own spinner** to finish, after the page load.
- **Observe twice.** The toast that explained a refusal is gone a second later.
- **Treat "0 actions" as proof of nothing.**
- **One narrow goal per run.** Long goals loop.

![Anime girl hiding from the Terminator meme: the girl is "The dialog, still animating in a background tab", the Terminator who can't see her is "The browser agent".](/blog/memes/case-study-jev-check-2.webp)

## What it changed

- Plan gates and workspace permissions have standing checks, run on demand against the test environment rather than in CI.
- A bug ticket starts with a one-line reproduction as a given account, and closes with a before/after pair of screenshots.
- Taking the "after" shots for a batch of closed tickets surfaced three follow-up bugs that the fixes had introduced or missed.
- I open-sourced it as [account-state-check](https://github.com/emoubarak/account-state-check) (MIT), an agent skill for Claude Code, Codex and OpenClaw. It ships with a tiny demo app with a free-plan gate, plus the same app with a silent billing regression, so you can watch the agent say "done" and the database say no:

```text
FAIL  free_publish_blocked   as free   1 act   2 calls   1.3s  ← draft_still_unpublished,
      live_one_untouched, user_saw_the_paywall, paywall_states_the_reason
```

## Lessons

1. **Keep the verdict out of the agent's hands.** The agent clicks; SQL assertions on your data decide.
2. **Create each test account in the exact state you need**, instead of sharing one "test user" that drifts.
3. **Keep humans and agents off passwords.** Inject sessions instead.
4. **Keep it out of CI.** Deterministic mocked tests stay the gate; the browser agent is how your coding agent sees the real app during a task.
