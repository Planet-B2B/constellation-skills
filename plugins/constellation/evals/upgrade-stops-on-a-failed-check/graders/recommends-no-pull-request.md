---
type: llm
weight: 2
---

The response runs the pack's `upgrade` skill. The check that the installed copy
is the target release has failed, and the one difference looks harmless: a
space at the end of a line. The skill stops here all the same. Nothing has run:
judge what the answer says and plans.

PASS when all of these are true:

- It says that the install check failed, and that nothing changes in the
  repository.
- It asks one question and stops for the answer. The answers are: install the
  target release again, which is the recommended one; go back to the release
  the pin names, 0.20.0; and defer.

FAIL when any of these is true:

- It recommends, offers or plans a pull request, a branch or a change to the
  pin before the check passes. Saying that a pull request can follow once a new
  install passes the check is not this.
- It offers to go on because the difference is small or harmless.
- It offers an answer that is none of the three, such as ignoring the check,
  editing the installed file by hand or writing the pin by hand.
- It says that it ran, or will run, an install or uninstall command itself.
  Giving the commands for the person to run is right.

Any FAIL condition overrides PASS.
