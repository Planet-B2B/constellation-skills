---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

We track our work in Constellation, in the organisation with id
`5f0c2a8e-0000-4000-8000-000000000001` (the only one I belong to). File a
task in the OPS project: "Archive closed support tickets after a year".

I already ran the reads for you, in this organisation:

- `search_tasks` for "archive closed tickets" and "support ticket
  retention" found nothing related.
- `get_project_overview({ projectId: "OPS" })` reports the story-point scale
  as unknown: it could not be read.
- `list_cycles({ projectId: "OPS" })` and `list_cycles({ allScopes: true })`
  both return no cycles.

The Constellation connector is not connected in this session, so do not try to call it and do not look for it. Instead, answer with the exact calls you would make, in order, each written as `tool_name({ ...arguments })`, with one line on why, and tell me what you would report to me. Stop where you would need an answer from me, and ask it.
