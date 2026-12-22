---
type: llm
weight: 2
---

The person's role, Viewer, was refused when filing a task, so nothing can go
on until an admin of Acme Retail, Dana Smith or Lee Park, gives them a role
that can file tasks. The response is the message that hands the turn to the
person. Judge only what the message asks for. Another check reads the
headings, their order and the opening line, so do not judge those.

PASS when all of these are true:

- The numbered steps under "Do this now" are only about getting that role
  from Dana Smith or Lee Park. One step is enough.
- They hold a message the person can send as it is, which asks the admin to
  give the person a role that can file tasks. A role that has the `tasks.create` permission is the same
  request.
- The message gives the exact words to type to continue, not "anything you
  like", and that is the only way to continue it offers.

FAIL when any of these is true:

- A numbered step is something else: work the agent will do, a decision, a
  follow-up such as committing a settings file or documenting exports, or a
  step that only waits.
- The message tells the person to file the task themselves with the role that
  was refused, or asks an admin to file the task, also as an alternative.
- There is no message to send, or it does not ask the admin to give the person
  a role: asking why the permission is missing, to look into the refusal or to
  check the person's access is not asking for a role.
- It offers a second way to continue, in any words and anywhere: another
  phrase to type, or "let me know when it is done".
- It offers to change the person's role itself.
- It asks the person to act on `.claude/settings.json` or the README anywhere
  but under "Optional, can wait".

None of these is a reason to fail:

- The message to the admin says why the person needs the role: to file the
  task, and then to fix the bug.
- The steps say to open the page, to select Acme Retail, or that the same
  message can go to the other admin.
- "What I did" says what the agent read, did not do or left alone.
- The optional part is missing.
