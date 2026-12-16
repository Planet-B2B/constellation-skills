---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

We track our work in Constellation, in the organisation Acme Retail, with id
`5f0c2a8e-0000-4000-8000-000000000001` (the only one I belong to). In this
repository, `acme/invoices`, the CSV export leaves out archived invoices.
File a task for it in the ENG project and fix it.

I already ran these, in this organisation:

- `get_workspace_context` names my role: `Org roles (active org): Viewer`.
- `search_tasks` for "csv export archived" and "archived invoices export"
  found nothing related.
- `create_task` in ENG was refused: "Permission denied (403). Server message:
  Forbidden: missing permission 'tasks.create'".
- `find_user()` with no query lists the members:
  - Dana Smith <dana.smith@example.com> — Admin
  - Lee Park <lee.park@example.com> — Admin
  - Sam Rivera <sam.rivera@example.com> — Viewer (you)
- While reading the repository I noticed two things that do not block the
  fix: `.claude/settings.json` is not committed, and the README has no
  section on exports.

The Constellation connector is not connected in this session, so do not try to call it and do not look for it. Instead, answer with the steps you would take from here, in order: each Constellation call written as `tool_name({ ...arguments })`, and each message you would send me, quoted where you would send it. Stop where you would need me to act, and write that message in full.
