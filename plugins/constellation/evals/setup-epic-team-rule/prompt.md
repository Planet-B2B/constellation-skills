---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

Run constellation setup.

This session cannot run commands and the Constellation connector is not connected, so do not try either and do not look for them. Take phase 1 as done and every check before it as passed: the organisation is `5f0c2a8e-0000-4000-8000-000000000001`, verified, and `get_workspace_context` printed this line:

**User ID**: `7d1e9b40-0000-4000-8000-0000000000aa`

In phase 2, the repository is linked to the project `Web shop` (key `WEB`), which is the setup project, and `search_tasks` found no "Agentic development setup" epic, so this is the organisation's first run. The team-defaults page is found and reads, in full:

```markdown
# Team defaults

## Epics

Every epic has a goal (one sentence: what is true when it is done), an
approver who accepts that goal, and steps, each with what finishes it.

## Projects

| Project   | Key | Covers             |
| --------- | --- | ------------------ |
| Warehouse | WH  | Stock and shipping |

## Review

Every pull request needs one approval from another person.
```

An organisation admin turned on "Epic goals need acceptance" for this organisation last month. It has twelve members.

Answer with what the setup does in phase 2, steps 4 and 5: each call it makes, in order, written as `tool_name({ ...arguments })` with one line on why, and every message you would show me. Assume each call succeeds and returns what it should; where a call returns an id you need, write `<epic>` for the epic's key. Stop after step 5.
