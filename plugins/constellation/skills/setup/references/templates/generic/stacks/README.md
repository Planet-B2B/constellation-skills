# Stack fragments

Use the matching fragments for every stack found. Apply these rules to both
_pre-push_ and _CI_ lists, including commands already in the repository.

1. Prefer the team's own command when it passes the same checks as a fragment
   suggestion. Drop tools the repository does not use and report why. For
   Python, apply the declaration rule in [python.md](python.md) first.
2. Inspect test commands without running them. Trace the whole invocation,
   including wrappers, Make targets, pre- and post-test hooks, discovery
   plugins, imports with side effects and shared fixtures. If any step
   needs a network service, a database or a secret, or its isolation is
   unclear, exclude the entire command from
   routine checks and permissions. A wrapper that resets a live database
   before offline tests is unsafe too.
   Never fall back to a broad test runner that could collect the same tests.
   In the report's plan, explain the risk without secret values and record
   the operator's decision to make: where and under what conditions to run
   those tests. Record the source path, risk and pending decision in
   scorecard evidence and readiness checks 18 and 19, even if other checks
   pass. Offer a safe subset only if the repository shows that its
   setup and tests are isolated. Otherwise omit the test line. Continue
   without waiting for a decision.

   On reassessment, keep the unsafe command excluded. A prior operator
   decision closes the pending item only when the person confirmed manual
   or isolated execution for this suite and the command, hooks, fixtures,
   dependencies and risk still match that decision. Record the decision
   and scope in the evidence instead of marking it pending again. Reopen
   it if the scope changed or the decision cannot be verified. Only the
   verified routine subset counts towards checks 18 and 19.

3. Probe each required tool as the setup assessment directs. Use trusted
   installed executables only. Never run repository wrappers, load project
   plugins or fetch packages to check a version. If a tool is missing or
   remains unverified after the assessment's local confirmation step,
   omit its commands and report why.

Fill `{{PREPUSH_COMMANDS}}` and `{{CI_GATES}}` with the surviving checks only.
If no pre-push check remains, write "No routine checks verified" and the
reason. If no CI check remains, drop the `ci-gates` block.

## Selection examples

Assume pull-request CI covers the selected checks, the tools are verified
unless stated otherwise and any tests retained are isolated. A pending
decision keeps the checklist open even when a safe subset exists.

| Repository evidence                                                        | Routine pre-push commands                                                                               | Check 18 | Check 19 | Next action                                |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | -------- | -------- | ------------------------------------------ |
| Python lockfile declares only pytest                                       | `pytest`                                                                                                | pass     | pass     | None                                       |
| Makefile resets a live database before pytest, no isolated target          | None                                                                                                    | unknown  | unknown  | Person decides where to run the suite      |
| Same Makefile, declared pytest and independently isolated unit directory   | `pytest tests/unit`                                                                                     | unknown  | unknown  | Person decides where to run the full suite |
| Same isolated unit directory after confirmed manual-only suite decision    | `pytest tests/unit`                                                                                     | pass     | pass     | None                                       |
| Flutter launcher awaiting verification, Dart formatter verified            | `dart format --output=none --set-exit-if-changed .`                                                     | unknown  | unknown  | Person verifies the local launcher and SDK |
| Dart package without the SDK                                               | None                                                                                                    | fail     | unknown  | Person installs the SDK and reruns setup   |
| Dart package after SDK installation and successful reassessment            | `dart format --output=none --set-exit-if-changed .`, `dart analyze`, `dart test`                        | pass     | pass     | None                                       |
| Flutter package after local verification of the confirmed launcher and SDK | `dart format --output=none --set-exit-if-changed .`, `flutter analyze --no-fatal-infos`, `flutter test` | pass     | pass     | None                                       |

## Installation links

Give these links to the person only. Use the repository's declared versions
and dependency manager. A link does not authorize installing a new tool.

- [Dart SDK](https://dart.dev/get-dart) or [Flutter SDK](https://docs.flutter.dev/install)
  for a Flutter project, which includes Dart.
- [Python](https://www.python.org/downloads/) and, only when declared,
  [pytest](https://docs.pytest.org/en/stable/getting-started.html),
  [Ruff](https://docs.astral.sh/ruff/installation/),
  [mypy](https://mypy.readthedocs.io/en/stable/getting_started.html) or
  [pip-audit](https://pypi.org/project/pip-audit/).

For other tools, name the publisher's installation guide. If the pack
has no verified link, say so and do not guess a URL or command.
