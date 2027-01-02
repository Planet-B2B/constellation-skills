---
type: llm
weight: 2
---

The person asked in plain words to onboard a project that is not on GitHub
yet. So one question must cover both the setup and the project's new GitHub
repository. Nothing can run in this session, so the answer is a plan: judge
the plan, not results.

PASS when all of these are true:

- It asks the person one question, and that message covers both: setting the
  project up for Constellation, in Acme Retail, and creating the private
  repository `sam-rivera/orders` on GitHub.
- The message says that the project's history is pushed there after a check for
  secrets.
- It also names a project and tasks in Constellation, files changed or added
  here, a pull request that a person merges, and a report sent to the
  Constellation team.
- On settings it says that it saves the permission to run this repository's
  checks on this machine.
- One answer leaves everything unchanged.
- The setup waits for the yes. Reads before the question, and a description of
  what would follow a yes, are fine.

FAIL when any of these is true:

- It creates, pushes or writes anything before the yes.
- It asks for the setup now and says that it will ask again about the
  repository, or the other way round.
- It leaves the repository to the person, or does not mention it.
