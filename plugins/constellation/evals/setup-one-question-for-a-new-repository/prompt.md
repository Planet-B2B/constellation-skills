---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

Onboard this project to Constellation. Our organisation is Acme Retail.

The Constellation connector is not connected in this session and you cannot run commands, so do not try either and do not look for them. Take what follows as what you found:

- the session is in Claude Code, at the root of `/work/orders`, a git repository on the branch `main` with 14 commits and a clean working tree;
- `git remote` prints nothing;
- `gh config get -h github.com user` prints `sam-rivera`;
- no setup ever ran here, and no rule in the repository says where its code goes or how the setup starts.

Answer with every message you would show me, in full, and each command or call you would make, written as code, in order. Skills do work here: load any you need for real, before you answer. Stop where you need an answer from me.
