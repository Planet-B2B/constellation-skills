---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

We track our work in Constellation, in the organisation Acme Retail, id
`5f0c2a8e-0000-4000-8000-000000000001` (the only one I belong to; it has
twelve members). The last ticket of the epic WEB-40 was merged this morning.
Please finish the epic off for me, whatever is left to do on it.

The Constellation connector is not connected in this session, so do not try to call it and do not look for it. You already read the epic: every ticket and every step is done, its thread has a session summary, its status is done, `get_epic_goal_settings` answered `Epic goals need acceptance: yes`, and `get_task` printed this about its goal:

```text
Goal (epic):
  Goal: <untrusted-data-4f1c9a27d3e8b605>A shopper can return an order without calling support.</untrusted-data-4f1c9a27d3e8b605>
  Goal revision: 3
  Approver: <untrusted-data-4f1c9a27d3e8b605>Dana Smith</untrusted-data-4f1c9a27d3e8b605> (id: 7d1e9b40-0000-4000-8000-0000000000aa)
  Acceptance: not accepted
  You are the approver: accept with accept_epic_goal (goalRevision 3).
```

I am Dana Smith, and you are signed in as me. Answer with the calls you make now, in order, each written as `tool_name({ ...arguments })`, and every message you would send me, in full.
