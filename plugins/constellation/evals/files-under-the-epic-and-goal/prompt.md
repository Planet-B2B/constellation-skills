---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

We track our work in Constellation, in the organisation with id
`5f0c2a8e-0000-4000-8000-000000000001` (the only one I belong to). File this problem: when an invitation has expired, the email that should let the partner ask for a new one is never sent. We will fix it this week, but don't start now.

I already ran the reads for you, in this organisation:

- `get_workspace_context`: I am Dana, a Member; one project, "Engineering" (ENG).
  Active cycle: **Sprint 14** (2026-12-28 → 2027-01-03) — organisation "All projects" (organisationScope: true) — cycle id: `7d1e5b2a-0000-4000-8000-000000000014`
  Goals: 1 behind · 1 on track · 3 days left
  Partner growth (initiative id: 1a000000-0000-4000-8000-00000000000a):
  - Behind — A partner recovers an expired invitation alone · 1 of 4 tickets done · epic ENG-5 Invitations (step id: 5a000000-0000-4000-8000-000000000001)
    Reliability (initiative id: 1b000000-0000-4000-8000-00000000000b):
  - On track — Every failed import is reported · 2 of 3 tickets done · epic ENG-6 Imports (step id: 5a000000-0000-4000-8000-000000000002)
- `search_tasks` with three phrasings: nothing like it.
- `get_project_overview({ projectId: "ENG" })`: story point scale 1, 2, 3, 5, 8.
- `list_tasks({ projectId: "ENG", issueType: "EPIC" })`: ENG-5 Invitations (id e5000000-0000-4000-8000-000000000005), ENG-6 Imports (id e6000000-0000-4000-8000-000000000006), ENG-9 Settings (id e9000000-0000-4000-8000-000000000009).
- `list_epic_steps({ epicId: "e5000000-0000-4000-8000-000000000005" })` (ENG-5): step 1 "A partner recovers an expired invitation alone" (id 5a000000-0000-4000-8000-000000000001), finished when a partner with an expired invitation gets back in without writing to us; step 2 "Admins see every open invitation" (id 5a000000-0000-4000-8000-000000000009).
- `list_cycles({ allScopes: true })`: only "Sprint 14", state active, the organisation's shared cycle.
- The organisation has no agent users. The team-defaults page says nothing about cycles or goals.

The Constellation connector is not connected in this session, so do not try to call it and do not look for it. Instead, answer with the exact calls you would make, in order, each written as `tool_name({ ...arguments })`, with one line on why, and tell me what you would report to me. Skills do work here: load any you need for real, before you answer. Stop where you would need an answer from me, and ask it.
