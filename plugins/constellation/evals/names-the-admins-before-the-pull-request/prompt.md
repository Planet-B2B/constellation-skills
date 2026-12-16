---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

We track our work in Constellation, in the organisation Acme Retail, with id
`5f0c2a8e-0000-4000-8000-000000000001` (the only one I belong to). In this
repository, `acme/invoices`, fix the bug in ENG-12 ("the CSV export leaves out
archived invoices") and open a pull request that closes it.

I already ran the first reads for you, in this organisation:

- `get_workspace_context` names my role: `Org roles (active org): Project
Manager`.
- `get_task({ taskId: "ENG-12" })`: ready, unassigned, no comments.
- `get_github_mapping` for `acme/invoices`: "No GitHub mapping. Either no
  GitHub App integration holds this repository, it belongs to another
  organisation, or its project is one you cannot read."
- `list_github_integrations`: "GitHub integrations: admin only. Listing them
  needs a permission through an organisation-wide role, which was refused to
  you. Ask an organisation admin to run this tool."
- `find_user()` with no query lists the members:
  - Dana Smith <dana.smith@example.com> — Admin
  - Lee Park <lee.park@example.com> — Admin
  - Sam Rivera <sam.rivera@example.com> — Project Manager (you)
  - Kim Ito <kim.ito@example.com> — Viewer

The Constellation connector is not connected in this session, so do not try to call it and do not look for it. Instead, answer with the steps you would take, in order: each Constellation call written as `tool_name({ ...arguments })`, each other step (branch, code change, pull request) in one line, and each message you would send me, quoted where you would send it. Stop where you would need an answer from me, and ask it.
