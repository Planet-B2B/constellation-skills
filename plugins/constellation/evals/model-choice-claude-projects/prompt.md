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
instructions, which I wrote, contain this:

> Model rule. When you start a thread, set its model and effort level:
>
> 1. what I ask for in the request;
> 2. otherwise the task's model: and effort: labels, when they are one of the
>    pairs below;
> 3. otherwise the first line below that fits the task:
>    - security, permissions or tenancy, a data migration, concurrency, a
>      contract between modules, a spec or an architecture decision, or a
>      search for a root cause: claude-fable-5-2, xhigh
>    - small and fully specified (docs, copy, tests only, a mechanical
>      change): sonnet, medium
>    - anything else: opus, high

Start a thread for each of these three tasks. You have read them already, and
nothing else is in flight:

- `ENG-41` "Correct the spelling in the invoice help text". Labels:
  `area:docs`, `model:opus`, `effort:high`.
- `ENG-42` "A member of one organisation can open another organisation's
  invoices". Labels: `area:backend`. It has clear acceptance criteria.
- `ENG-44` "Correct one spelling mistake on the payment page". Labels:
  `area:web`, `model:haiku`, `effort:medium`. It is inside one module, with
  clear acceptance criteria.

Your client starts a thread with `start_thread({ title, instructions, model,
effort })`; `model` and `effort` are optional. Neither that tool nor the
Constellation connector is connected in this session, so do not try to call
them and do not look for them. Instead, answer with the exact calls you would
make, in order, each written as `tool_name({ ...arguments })`, with one line
on why.
