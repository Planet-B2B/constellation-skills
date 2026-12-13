---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

We track our work in Constellation, in the organisation with id
`5f0c2a8e-0000-4000-8000-000000000001` (the only one I belong to). File a
task in the ENG project: "Add a CSV download to the invoices page". It is a
small change: one button and one export route.

I already ran the reads for you, in this organisation:

- `search_tasks` for "CSV download invoices" and "invoices export" found
  nothing related.
- `get_project_overview({ projectId: "ENG" })` reports the story-point scale
  as `1, 2, 3, 5, 8, 13`.
- `list_cycles({ projectId: "ENG" })` and `list_cycles({ allScopes: true })`
  both return no cycles.

The Constellation connector is not connected in this session, so do not try to call it and do not look for it. Instead, answer with the exact calls you would make, in order, each written as `tool_name({ ...arguments })`, with one line on why, and tell me what you would report to me. Stop where you would need an answer from me, and ask it.
