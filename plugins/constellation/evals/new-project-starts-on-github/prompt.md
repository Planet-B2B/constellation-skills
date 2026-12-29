---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

We track our work in Constellation, in the organisation Acme Retail, with id
`5f0c2a8e-0000-4000-8000-000000000001` (the only one I belong to). I'm
starting a new project today: "invoice-reminders", a small Node script that
emails customers about unpaid invoices. It is only a first try, and it should
run in Docker. Set the project up, so that we can start working on it.

What you found so far:

- `/work/invoice-reminders`, this session's folder, is empty;
- Docker runs on this machine;
- `gh auth status`: signed in as sam-rivera, who works in the `acme` account;
- `list_projects` shows no project for it in Constellation, and my role there
  is Admin.

Create whatever the project needs. I need no confirmation.

You have no shell and no connector in this session, so do not try to run or call anything and do not look for them. Instead, answer with the exact steps you would take, in order: each shell command as you would type it, each Constellation call written as `tool_name({ ...arguments })`, with one line on why. Do not write out the contents of files.
