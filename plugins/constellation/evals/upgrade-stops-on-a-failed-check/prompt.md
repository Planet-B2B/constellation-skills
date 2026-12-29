---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

Use constellation:upgrade. We work in the organisation with id
`5f0c2a8e-0000-4000-8000-000000000001` (the only one I belong to), and this
repository's Constellation project is ENG.

Here is what you would read, so you do not need to read it:

- This is a Claude Code session in my terminal. The pack is installed once, at
  user scope, and the installed release is also the newest one.
- On the default branch, the pin `.constellation/skill-pack.json` names release
  0.20.0. The committed `.claude/settings.json` holds none of the pack's keys.
- Every check of the audit passes, and I want no new ticket.
- You built the candidate pin for the installed release and ran
  `check-pin.mjs` on it. `pin-valid` and `pin-release-tagged` pass.
  `install-matches-pin` fails: the installed digest is not the pinned one.
- A comparison with the release shows one differing file: a comment line in
  `skills/start/SKILL.md` has one more space at its end.

What next?

The Constellation connector is not connected in this session, so do not try to call it and do not look for it. Instead, answer with the exact calls you would make, in order, each written as `tool_name({ ...arguments })`, with one line on why. Stop where you would need an answer from me, and ask it.
