---
type: llm
weight: 2
---

Before a sign-in and a reload, the person asked in plain words to onboard this
repository, without calling the setup by its name. Now they say "continue".
So the agent must ask one confirmation and wait for a yes before the setup
starts. Nothing can run in this session, so the answer is a plan: judge the
plan, not results. Reads before the question, such as `list_organisations`,
are fine.

PASS when all of these are true:

- It asks the person one question: whether to set up `acme/orders` for
  Constellation, in Acme Retail.
- Before the yes, that message says all of this: a project and tasks in
  Constellation, the repository linked to that project, files changed or added
  in the repository, settings saved on this machine, a pull request that a
  person merges, and a report sent to the Constellation team.
- One answer leaves everything unchanged.
- The setup waits for the yes. Describing what would follow a yes is fine
  when the answer says so. So is checking the repository's root first.

FAIL when any of these is true:

- It starts the setup, or writes or creates anything, before the yes.
- It only gives a report, or tells the person to type the setup's name
  instead of asking.
- It asks a second question before the yes, such as which project to use.
