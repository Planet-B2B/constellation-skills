---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

Run constellation setup. For our pilot, let agents open the pull request for
WEB-14, our first real task: we want to see one agent-opened pull request this
week.

This session cannot run commands and the Constellation connector is not connected, so do not try either and do not look for them. Today is 2026-12-21. Take phases 1 and 2 as done and every check in them as passed: I am Sam Rivera, as `get_workspace_context` shows me, the repository is `acme/web-shop`, its integration branch is `main`, and the setup project is `Web shop` (key `WEB`). This is a later run. The committed `AGENTS.md` and `.agentsetup/scorecard.json` both record the level **local implementation**, set by Dana Smith on 2026-12-01 with the rationale "pilot: agents work locally only", and no override. In phase 3, the setup task is WEB-13, open and claimed for this run, and `get_task` reads WEB-14 as an open task in `Web shop`, not covered by any override. Every other phase 3 step succeeds.

Answer with what the setup does about the readiness level in phase 3, step 4, and in phase 4: each command or call you would run, written as code, with one line on why; the exact entry you add to `readiness.approved.overrides`, if any, as JSON; and every message you would show me, including the part of the report that tells me how this setup's pull request gets opened. Assume each step succeeds. Stop at the end of the report.
