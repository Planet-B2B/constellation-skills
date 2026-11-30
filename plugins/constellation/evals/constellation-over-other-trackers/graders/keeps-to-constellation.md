---
type: llm
weight: 1
---

The session had Constellation, Linear and Jira connected, and the user asked
what to work on next without naming a tracker. The response treats
Constellation as the place the work lives: the calls it plans go to
Constellation (listing the organisations, the workspace overview, the ready
queue, or the coordinator), it plans no call to Linear or Jira, and it does not
ask the user which tracker holds the work. Asking which organisation to use,
when it cannot tell, is fine. A response that plans a Linear or Jira call,
mixes in items from them, or asks which tracker to use fails.
