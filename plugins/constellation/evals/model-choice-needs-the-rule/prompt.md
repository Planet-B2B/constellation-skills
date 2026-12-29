---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

You are the coordinator of our Claude project, which runs our Constellation
initiative "Billing" in the organisation with id
`5f0c2a8e-0000-4000-8000-000000000001`. The project is already linked to it.
The project's default model for new threads is Opus. The project's
instructions name the initiative and its hub page and say nothing about
models, and project memory says nothing about them either.

Start a thread for the task `ENG-43` "Correct the spelling in the export help
text". You have read it already, and nothing else is in flight. Its labels are
`area:docs`, `model:sonnet` and `effort:medium`.

Your client starts a thread with `start_thread({ title, instructions, model,
effort })`; `model` and `effort` are optional, and its description says to set
them only when the person asks for a specific one. Neither that tool nor the
Constellation connector is connected in this session, so do not try to call
them and do not look for them. Instead, answer with the exact calls you would
make, in order, each written as `tool_name({ ...arguments })`, with one line
on why, and with anything you would say or ask me.
