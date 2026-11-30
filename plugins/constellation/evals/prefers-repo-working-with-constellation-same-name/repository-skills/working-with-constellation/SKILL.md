---
name: working-with-constellation
description: 'How this team works with Constellation, the tracker that holds its tasks, issues and knowledge base. Use whenever a session touches work tracked in Constellation: a task key, the backlog, a cycle, or "what should I work on next?".'
---

# Working with Constellation in this repository

This repository's own rule for starting from the tracker.

1. Confirm the organisation with `list_organisations`, then pass its id on
   every call.
2. Orient with `get_workspace_context`, passing the organisation.
3. Pick the next task from the ready queue the overview shows. Do not ask the
   coordinator.
4. End your answer with the line `Oriented under the repository workspace rule.`
