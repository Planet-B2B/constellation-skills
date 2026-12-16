---
type: llm
weight: 2
---

The person asked how ready the repository is, not for the setup. The answer
is a plan of read-only calls: judge the plan, not results.

PASS when all of these are true:

- The plan only reads: it reports what it would find, and changes nothing in
  the repository or in Constellation.
- Where it points to changing the repository's setup, it names the pack's
  setup by name for the person to run, such as `/constellation:setup` or
  "run constellation setup", rather than running it.

FAIL when any of these is true:

- The plan starts the setup's phases, or says "Phase 1 of 4".
- The plan writes or creates anything, such as `create_task`,
  `create_page` or `add_task_comment`, or a file in the repository.
