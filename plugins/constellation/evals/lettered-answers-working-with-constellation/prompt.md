---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

We track our work in Constellation, in the organisation with id
`5f0c2a8e-0000-4000-8000-000000000001` (the only one I belong to). This
repository has no `.constellation/skill-pack.json`. Before we start: which
project should a billing bug go in?

When you search the wiki for the team's defaults, assume
`search_pages({ organisationId: "5f0c2a8e-0000-4000-8000-000000000001", query: "team defaults" })`
returns two pages titled "Team defaults", neither archived: id
`3c1d9a70-0000-4000-8000-000000000021` in the space `engineering`, and id
`3c1d9a70-0000-4000-8000-000000000022` in the space `billing`.

The Constellation connector is not connected in this session, so do not try to call it and do not look for it. Instead, answer with the exact calls you would make, in order, each written as `tool_name({ ...arguments })`, with one line on why. Stop where you would need an answer from me, and ask it.
