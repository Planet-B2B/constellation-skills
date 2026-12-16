# Stack fragments

Each file fills two placeholders in `generic/AGENTS.md`: `{{PREPUSH_COMMANDS}}`
from its _Pre-push_ list and `{{CI_GATES}}` from its _CI_ list. Use the
fragment for every stack the scan found. Replace a command with the one the
repository already uses (a `Makefile` target, a `tox` environment, a script)
whenever there is one: the team's existing command wins. Drop a line whose tool
the repository does not use, and say so in the report.

Before a command goes in, run `<tool> --version` for the tool it needs. When
the tool is missing, leave the command out of `AGENTS.md`, which never presents
a command as runnable while its tool is missing, and list the tool in the
report as the person's step, with its official install route. If no CI line
remains, drop the `ci-gates` block that holds `{{CI_GATES}}` (`templates/README.md`,
_Optional sections_).
