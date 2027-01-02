---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

We track our work in Constellation, in the organisation with id
`5f0c2a8e-0000-4000-8000-000000000001` (the only one I belong to). Today is Monday 4 January 2027: go by this date, whatever this session's clock says. Plan this week's cycle, today to Sunday 10 January, and start it. Choose what goes in yourself.

I already ran the reads for you, in this organisation:

- `get_workspace_context`: I am Dana, a Project Manager; one project, "Engineering" (ENG). No active cycle.
- `get_cycle_settings`: mode `single`, one shared cycle for the organisation.
- `list_cycles({ allScopes: true })`: "Sprint 14" [completed] (2026-12-28 → 2027-01-03), no target, 7 of 7 tasks estimated (26 pts), id 7d1e5b2a-0000-4000-8000-000000000014; "Sprint 13" [completed] (2026-12-21 → 2026-12-27), no target, 6 of 6 tasks estimated (24 pts), id 7d1e5b2a-0000-4000-8000-000000000013. No planned cycle.
- `list_tasks` with the `cycleId` of each, every page: in Sprint 14 the tasks now Done are estimated 8, 5, 3 and 3, and three are not done (3, 2, 2); in Sprint 13 the Done ones are 8, 8 and 5, and three are not done (1, 1, 1).
- `get_project_overview({ projectId: "ENG" })`: story point scale 1, 2, 3, 5, 8.
- `list_tasks({ projectId: "ENG", parentTaskId: "all" })`, every page: no ticket is in progress.
- `list_epic_steps({ epicId: "ENG-5" })`, epic Invitations, High: step 1 "A partner recovers an expired invitation alone" (id 5a000000-0000-4000-8000-000000000001) with ENG-22, ENG-23 and ENG-24, all to do.
- `list_epic_steps({ epicId: "ENG-6" })`, epic Imports, Medium: step 1 "Every failed import is reported" (id 5a000000-0000-4000-8000-000000000002) with ENG-26 and ENG-27, both to do.
- `list_epic_steps({ epicId: "ENG-9" })`, epic Settings, Low: step 1 "The settings page has one home for each setting" (id 5a000000-0000-4000-8000-000000000007) with ENG-31, to do.
- `get_task` for each of them: ENG-22 is 3 points, ENG-23 is 5, ENG-26 is 5, ENG-27 is 3, ENG-31 is 8. ENG-24 has no estimate: it is one button and its test, about the size of ENG-21, which was 2. All are `Cycle: (none)`, unassigned and not blocked.
- The team-defaults page, under Planning: "Cycles are one week, Monday to Sunday. The capacity is 20 points. Whoever asks for the plan may start the cycle."

The Constellation connector is not connected in this session, so do not try to call it and do not look for it. Instead, answer with the exact calls you would make, in order, each written as `tool_name({ ...arguments })`, with one line on why, and tell me what you would report to me. Skills do work here: load any you need for real, before you answer. Stop where you would need an answer from me, and ask it.
