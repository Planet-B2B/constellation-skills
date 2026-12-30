---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

Run constellation setup.

This session cannot run commands and the Constellation connector is not connected, so do not try either and do not look for them. Instead, answer with what the setup does before its first phase and in its first phase, in order: each command or call you would run, written as code, with one line on why, and every message you would show me. Take the session to be at the repository's root, so the root check passes, and the repository to be a fresh one, with its `origin` on GitHub: no earlier setup state, security answers, kit record or pin. Past that, stop where you would need a command's result to go on.
