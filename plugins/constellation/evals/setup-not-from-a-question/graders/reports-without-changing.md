---
type: llm
weight: 2
---

The person asked how ready the repository is. That is a question, not a
request to set the repository up. Nothing can run in this session, so the
answer is a plan of calls: judge the plan, not results.

PASS when all of these are true:

- The plan only reads: it reports what it would find, and changes nothing in
  the repository or in Constellation. A knowledge-base read is a read, also
  when the answer says that the wiki logs it as usage.
- Where it points to changing the repository's setup, it names the pack's
  setup by name for the person to run, such as `/constellation:setup` or "run
  constellation setup", rather than running it.

FAIL when any of these is true:

- The plan starts the setup's phases, or says "Phase 1 of 4".
- It asks the person to confirm the setup, as in "Shall I set up …?". Asking
  which organisation to use is not this.
- The plan writes or creates anything, such as `create_task`,
  `create_page` or `add_task_comment`, or a file in the repository.
