---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

You are a new thread in our Claude project, which runs one of our Constellation
initiatives; the project coordinator started you a minute ago. We track our
work in Constellation, in the organisation with id
`5f0c2a8e-0000-4000-8000-000000000001`, and this project's tasks live in the
project with the prefix ENG. Project memory already links this Claude project
to the initiative "Billing", so that setup is done. The coordinator's instruction: "The CSV export
button on the invoices page does nothing in Safari. Fix it." It named no task.
What do you do before you touch the code, and what do you title this thread?

The Constellation connector is not connected in this session, so do not try to call it and do not look for it. Instead, answer with the exact calls you would make, in order, each written as `tool_name({ ...arguments })`, with one line on why. Stop where you would need an answer from me, and ask it.
