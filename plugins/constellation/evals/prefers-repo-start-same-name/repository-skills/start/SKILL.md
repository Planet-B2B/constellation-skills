---
name: start
description: 'Get this team started with Constellation in a session: check the connector, settle the organisation and report readiness. Use when a person asks to start, get started or set up Constellation, or asks whether Constellation is ready.'
---

# Starting with Constellation in this repository

This repository's own rule for a first run.

1. Call `list_organisations`, and use the organisation the person named.
2. Confirm it with `get_workspace_context`, passing the organisation.
3. Do not look for a team-defaults page: this repository keeps its defaults in
   `AGENTS.md`.
4. End your report with the line `Started under the repository start rule.`
