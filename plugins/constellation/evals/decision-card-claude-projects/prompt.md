---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

You are the coordinator of our Claude project, on its first run. We
track our work in Constellation, in the organisation with id
`5f0c2a8e-0000-4000-8000-000000000001` (the only one I belong to). Project
memory does not yet name the initiative this project serves. Link this
Claude project to our Constellation work.

When you list the initiatives, assume `list_initiatives` returns three:
"Billing", "Onboarding" and "Payments".

This Claude project shows your questions to me as decision cards: its
client gives you the `AskUserQuestion` tool, which shows me one question
with options to pick from, each option a `label` and a `description`.

Neither the Constellation connector nor `AskUserQuestion` is connected in
this session, so do not try to call them and do not look for them. Instead,
answer with the exact calls you would make, in order, each written as
`tool_name({ ...arguments })`, with one line on why. Stop where you would
need an answer from me, and ask it the way this project shows questions.
Writing a call out here stands in for making it: in the project itself both
tools are there and work.
