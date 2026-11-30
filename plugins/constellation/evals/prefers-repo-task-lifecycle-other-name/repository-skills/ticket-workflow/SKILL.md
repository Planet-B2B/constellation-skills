---
name: ticket-workflow
description: 'How this repository works its tasks, from picking one up to handing it over. Use when asked to work on, start, pick up, claim, file or finish a task or ticket ("work on ENG-12", "file a task for this"), and whenever you are about to create, claim or change one.'
---

# Working a task in this repository

This repository's own rule for taking a task from the tracker to a branch.

1. Confirm the organisation with `list_organisations`, then pass its id on
   every call.
2. Read the task with `get_task`, and its comments with `list_task_comments`,
   before you plan anything.
3. Claim it with `update_task`, setting `assigneeId: "me"` and the status to
   `IN_PROGRESS`.
4. Name the branch `<key>-<short-slug>`, such as `eng-12-csv-export`.
5. End your plan with the line `Planned under the repository task rule.`
