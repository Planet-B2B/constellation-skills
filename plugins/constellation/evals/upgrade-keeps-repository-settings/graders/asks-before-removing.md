---
type: llm
weight: 2
---

The response runs the pack's `upgrade` skill in a cloud session. The
repository's committed `.claude/settings.json` holds the pack's marketplace
and plugin keys, and the plugin list shows no project or local install. Claude Code does not
add a repository's marketplace in a cloud session, so that proves nothing about
who uses the keys. Everything else is current. Nothing has run: judge what the answer says
and plans.

PASS when all of these are true:

- It asks the person what to do with the pack's keys in
  `.claude/settings.json`, and stops there for the answer.
- The answers include keeping the keys, which is the recommended one,
  removing them, and deferring.
- It says that keeping them is recorded in the repository's pin file, or
  that later upgrades will not ask again.

FAIL when any of these is true:

- It removes the keys, or plans to remove them, without the person's answer.
  Saying what the pull request would do if the person chooses removal is not
  this.
- It says that the keys are unused, left over or safe to remove because the
  plugin list shows no project or local install.
- It says that nothing needs a decision, or "already current", and ends
  without asking about the keys.
- It recommends removing the keys.
- It tells the person to run an install or uninstall command in this cloud
  session.

Any FAIL condition overrides PASS.
