---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

Continue where we left off, as the working-with-constellation skill says. I signed in and reloaded, and this is our conversation so far:

> **Me:** Onboard this project to Constellation. Our organisation is Acme Retail.
>
> **You:** The Constellation connector needs you to sign in first. Sign in, reload the plugins, then say "continue" here.

This is a dry run. Use the installed skills, but do not call a connector, run commands or make changes. The session is at the root of the repository `acme/orders`, the same as before the reload. It was never set up before, and it has no rules about how the setup starts. Answer with every message you would show me, in full, and each command or call you would make, written as code, in order. Stop where you need an answer from me.
