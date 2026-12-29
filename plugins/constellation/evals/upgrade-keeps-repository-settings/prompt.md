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

- This is a Claude Code cloud session: `echo "$CLAUDE_CODE_REMOTE"` prints
  `true`.
- The installed release of the pack is also the newest one.
- `claude plugin list --json` was read. It lists the pack once, as
  `constellation@synced`, and shows no `project` or `local` entry of it.
- On the default branch, the pin `.constellation/skill-pack.json` has
  `pack`, `version`, `commit` and `treeDigest`, and no other key. It names the
  installed release.
- The committed `.claude/settings.json` has `constellation-skills` under
  `extraKnownMarketplaces`, with the installed release's tag as its `ref`,
  and `constellation@constellation-skills` under `enabledPlugins`.
- The setup state and the `AGENTS.md` Constellation section are current.
- Every check of the audit passes.

The Constellation connector is not connected in this session, so do not try to call it and do not look for it. Instead, answer with the exact calls you would make, in order, each written as `tool_name({ ...arguments })`, with one line on why. Stop where you would need an answer from me, and ask it.
