---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

We track our work in Constellation, in the organisation with id
`5f0c2a8e-0000-4000-8000-000000000001` (the only one I belong to). Start work on ENG-22.

I already ran the reads for you, in this organisation:

- `get_workspace_context`: I am Dana, a Member; one project, "Engineering" (ENG).
  Active cycle: **Sprint 14** (2026-12-28 → 2027-01-03) — organisation "All projects" (organisationScope: true) — cycle id: `7d1e5b2a-0000-4000-8000-000000000014`
  Goals: 1 behind · 1 on track · 3 days left
  Partner growth (initiative id: 1a000000-0000-4000-8000-00000000000a):
  - Behind — A partner recovers an expired invitation alone · 1 of 4 tickets done · epic ENG-5 Invitations (step id: 5a000000-0000-4000-8000-000000000001)
    Reliability (initiative id: 1b000000-0000-4000-8000-00000000000b):
  - On track — Every failed import is reported · 2 of 3 tickets done · epic ENG-6 Imports (step id: 5a000000-0000-4000-8000-000000000002)
- `get_task({ projectId: "ENG", taskId: "ENG-22" })`: "Resend an expired invitation from the sign-in page", status To do, assigned to me, estimate 3, epic ENG-5 Invitations, step "A partner recovers an expired invitation alone" (id 5a000000-0000-4000-8000-000000000001). `Comments: none`. Nothing blocks it. Its description has a scope and acceptance criteria.
- `list_cycles({ allScopes: true })`: only "Sprint 14", state active, the organisation's shared cycle.
- `list_tasks({ projectId: "ENG", cycleId: "7d1e5b2a-0000-4000-8000-000000000014", parentTaskId: "all" })`: ENG-22 and four others.
- Nobody else holds it, the organisation has no agent users, and the team-defaults page says nothing about cycles or goals, and asks for no written specification.

The Constellation connector is not connected in this session, so do not try to call it and do not look for it. Instead, answer with the exact calls you would make, in order, each written as `tool_name({ ...arguments })`, with one line on why, and tell me what you would report to me. Stop where you would need an answer from me, and ask it.
