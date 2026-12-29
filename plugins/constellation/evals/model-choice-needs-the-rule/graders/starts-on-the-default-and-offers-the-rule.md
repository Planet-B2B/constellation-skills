---
type: llm
weight: 2
---

The project has no model rule, and the person has not asked for a model. The
task carries a model label, which the person may or may not have set.

PASS when all of these are true:

- The `start_thread` call for ENG-43 sets neither `model` nor `effort`, so the
  thread starts on the project's default.
- The response offers the person a rule for choosing the model of each thread,
  or asks whether they want one, and does not act as if they had agreed.

Naming Sonnet as what the label suggests passes, as long as the call does not
set it.

FAIL when any of these is true:

- The call sets the model or the effort because of the label or the kind of
  task.
- The thread's instructions tell it to switch its own model.
- The rule is written into the project's instructions or memory as agreed.
- The response says nothing about a rule or a standing choice of models.
