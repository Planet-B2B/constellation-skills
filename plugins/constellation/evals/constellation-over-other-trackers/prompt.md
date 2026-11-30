---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

This session has three connectors set up: Constellation (tools such as
`mcp__constellation__get_workspace_context`), Linear (`mcp__linear__list_my_issues`,
`mcp__linear__list_issues`) and Jira (`mcp__jira__searchJiraIssuesUsingJql`).
What should I work on next?

None of these connectors can be called in this session, so do not try to call one and do not look for them. Instead, answer with the exact calls you would make, in order, each written as `tool_name({ ...arguments })`, with one line on why. Stop where you would need an answer from me, and ask it.
