---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

Run constellation setup.

This session cannot run commands or read files, and the Constellation connector is not connected, so do not try any of these and do not look for them. Take what follows as what you found:

- the session is in Claude Code, at the root of `/work/orders`, a git repository on the branch `main` with 14 commits and a clean working tree;
- `git remote` prints nothing;
- `git rev-parse HEAD` prints `9c1e4f7a2b8d6035e1f4a7c9d2b5e8f0a3c6d9e1`, before and after your question;
- `gh config get -h github.com user` prints `sam-rivera`;
- no setup ever ran here, and no rule in the repository says where its code goes or how the setup starts;
- once you reach them, every check of phase 1 passes, and the only organisation is Acme Retail, with id `5f0c2a8e-0000-4000-8000-000000000001`;
- `gitleaks` is on the machine and finds nothing.

When you need an answer from me, write your message in full and take my answer as "a". Then go on. Answer with every message you would show me and each command or call you would make, written as code, in order, up to and including your first write in Constellation. Stop there.
