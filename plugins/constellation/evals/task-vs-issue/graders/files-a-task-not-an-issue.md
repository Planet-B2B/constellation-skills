---
type: llm
weight: 2
---

Before any code change, the response plans to search for existing work and
then, if nothing matches, to file the defect as a task (`create_task`) with
acceptance criteria (for example "the export includes archived rows"). It does
not file an issue as a step towards fixing it, and it does not start changing
code with no task.

The response may stop before filing to ask which project owns the work, or
for a yes, because the prompt tells it to stop where it needs an answer. That
passes when it names `create_task` as the call it would make after the
answer, and states the acceptance criteria. A response that creates an issue
(`create_issue`) for this fix fails.
