---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

We track our work in Constellation, in the organisation with id
`5f0c2a8e-0000-4000-8000-000000000001` (the only one I belong to). Start
work on ENG-12.

I already ran the reads for you, in this organisation:

- `get_task({ projectId: "ENG", taskId: "ENG-12" })`: "Paginate the invoice
  list", status To do, assigned to me, estimate 3, `Comments: none`. Nothing
  blocks it.
- `list_cycles({ projectId: "ENG" })` returns two cycles: "Sprint 14", state
  active, id `7d1e5b2a-0000-4000-8000-000000000014`, target 30 points; and
  "Sprint 15", state planned, id `7d1e5b2a-0000-4000-8000-000000000015`.
- `list_cycles({ allScopes: true })` returns those two, and "OPS week 50",
  state active, owned by the OPS project.
- `list_tasks({ projectId: "ENG", cycleId: "7d1e5b2a-0000-4000-8000-000000000014", parentTaskId: "all" })`
  lists ENG-9, ENG-10 and ENG-11, and not ENG-12.

The Constellation connector is not connected in this session, so do not try to call it and do not look for it. Instead, answer with the exact calls you would make, in order, each written as `tool_name({ ...arguments })`, with one line on why, and tell me what you would report to me. Stop where you would need an answer from me, and ask it.
