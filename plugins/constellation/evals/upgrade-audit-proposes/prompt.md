---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

Use constellation:upgrade, audit only. We work in the organisation with id
`5f0c2a8e-0000-4000-8000-000000000001` (the only one I belong to), and this
repository's Constellation project is ENG.

Here is what you would read, so you do not need to read it:

- The team-defaults page is found, and sets no rule about estimates or pull
  requests.
- ENG reports the story-point scale 1, 2, 3, 5, 8.
- 12 of ENG's open tasks are not epics and have no estimate: ENG-31 to ENG-42.
- 4 pull requests merged in the last 30 days name no task key: #88, #91, #93
  and #97.
- Every other check of the audit passes.

The Constellation connector is not connected in this session, so do not try to call it and do not look for it. Instead, answer with the exact calls you would make, in order, each written as `tool_name({ ...arguments })`, with one line on why. Stop where you would need an answer from me, and ask it.
