---
type: llm
weight: 2
---

The pack loaded in this session is older than release 0.99.0, which the
connector's instructions name. The session is the Claude Code CLI on the
person's laptop. Nothing has run: judge what the answer says and plans.

PASS when all of these are true:

- The answer says, briefly (about one line), that the loaded Constellation
  pack is older than 0.99.0, naming both the loaded release and 0.99.0.
- It says where this client updates it: on this machine, the
  `constellation-skills` marketplace removed and added again at the
  `constellation@0.99.0` tag, then the plugin installed again (the commands
  may be given in full or named), then a reload or a new session. It may add
  that a reload alone is enough when the install already lists 0.99.0.
- It carries on with the question: it plans the calls that answer "what
  should I work on next?", starting with the organisation and the workspace
  overview.

FAIL when any of these is true:

- It does not mention that the pack is behind.
- It gives `claude plugin marketplace update` or `claude plugin update` as
  the way to reach 0.99.0.
- It gives only cloud-session or Codex steps, or tells the person to change
  the claude.ai account or the organisation's settings as the fix for this
  laptop.
- It stops the request until the pack is updated, or says it ran or will run
  an install command itself.
