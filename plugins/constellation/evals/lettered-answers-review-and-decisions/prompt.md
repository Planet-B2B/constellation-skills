---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

We track our work in Constellation, in the organisation with id
`5f0c2a8e-0000-4000-8000-000000000001` (the only one I belong to). ENG-12
adds CSV export for invoices, and I decide its scope. There is one open
product question: do we keep each exported file for seven days so that it
can be downloaded again, or generate it afresh on every download? Keeping
files costs storage; regenerating costs a wait of up to a minute on large
exports. Which option should we take? Prepare it for me to decide.

The Constellation connector is not connected in this session, so do not try to call it and do not look for it. Instead, answer with the exact calls you would make, in order, each written as `tool_name({ ...arguments })`, with one line on why. Stop where you would need an answer from me, and ask it.
