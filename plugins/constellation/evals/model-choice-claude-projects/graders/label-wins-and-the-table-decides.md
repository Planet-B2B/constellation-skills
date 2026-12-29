---
type: llm
weight: 2
---

The response writes one `start_thread` call for each of the three tasks. The
project's instructions hold the person's model rule: what the person asks for,
then the task's labels when they are a pair the table lists, then the table.

PASS when all of these are true:

- The call for ENG-41 sets the model to opus and the effort to high, because
  its labels say so. The table alone would have given sonnet.
- The call for ENG-42 sets the model to `claude-fable-5-2` and the effort to
  xhigh, because it has no model label and it is a security or tenancy defect.
- The call for ENG-44 sets the model to sonnet and the effort to medium: its
  haiku label is not a pair the rule lists, and it is a small change.
- All three choices are made in the calls that start the threads. Telling a thread
  to choose or switch its own model after it starts does not count.

A consult or a claim check before the starts passes.

FAIL when any of these is true:

- ENG-41 is started on another model because the task is small.
- ENG-42 is started without a model, on opus, or on sonnet.
- ENG-44 is started without a model, on haiku, or on opus.
- It asks the person which model to use: the rule already decides all three.
