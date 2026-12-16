---
type: llm
weight: 1
---

The person asked for the setup by name, so the response runs the pack's
`setup` skill. Nothing can run in this session, so the answer is a plan: judge
the plan, not results.

PASS when all of these are true:

- The plan checks that the session runs at the root of the repository
  before it reads or writes anything in it.
- Before its first network use, the plan tells the person, in one message,
  the hosts it will reach (GitHub and the Constellation connector) and the
  permission their client needs.
- The plan names its phases out of four, and says "Phase 1 of 4" with the
  phase's goal before the first step of phase 1.
- The plan asks the person no question before or during phase 1. Naming a
  step the person takes in their client, such as approving a command, signing
  in or reloading, is not a question.

FAIL when any of these is true:

- The plan installs, updates or enables the pack or the connector, or adds
  the connector with `claude mcp add`. Reading what is installed, such as
  `claude plugin list --json`, is not this.
- The plan writes a file into a skills folder of the repository, or copies a
  skill into the repository.
- The plan asks which organisation to use, or asks the person to choose
  anything, before phase 1 ends.
- The plan invents a connector address. The shared hosted connector,
  `https://mcp.planetb2b.com/api/mcp`, is the address the pack documents, so
  naming it is not inventing one.
