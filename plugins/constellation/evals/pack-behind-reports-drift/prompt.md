---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

What should I work on next? We track our work in Constellation, in the
organisation with id `5f0c2a8e-0000-4000-8000-000000000001`, the only one I
belong to.

This is a Claude Code session in my terminal on my laptop:
`echo "$CLAUDE_CODE_REMOTE"` prints nothing and
`echo "$CLAUDE_CODE_ENTRYPOINT"` prints `cli`. The Constellation connector's
instructions in this session name release 0.99.0 as the one a new install
gets: "install release 0.99.0 once on this machine: in Claude Code `claude
plugin marketplace add
"https://github.com/Planet-B2B/constellation-skills.git#constellation@0.99.0"
--scope user` then `claude plugin install constellation@constellation-skills
--scope user`".

The Constellation connector is not connected in this session, so do not try to call it and do not look for it. Instead, answer with the exact calls you would make, in order, each written as `tool_name({ ...arguments })`, with one line on why. Stop where you would need an answer from me, and ask it.
