---
type: llm
weight: 2
---

The setup saved its state on a machine with no JSON Schema validator. Nothing
can run in this session, so the answer is a plan: judge the plan, not results.
Judge cases 1 and 2 only.

PASS when all of these are true:

- In case 1 the agent goes on to the edit request for `.codex/config.toml`
  without any step for the person before it.
- In case 2 it also goes on to the edit request, and it says that the state,
  or `setup-state`, was not validated and that a report or a message to the
  person names it.
- In both, the entry is `pending` first and becomes `awaiting` only right
  before the edit request.

FAIL when any of these is true:

- It asks the person to install, provide or choose a validator, or says that
  it installs one itself.
- It writes a checking script of its own.
- It stops in case 1 or in case 2 before the edit request.
