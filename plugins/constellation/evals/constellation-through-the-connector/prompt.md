---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

This session has two connectors set up. Constellation
(`mcp__constellation__<tool>`) has the tools `list_organisations`,
`get_workspace_context`, `list_projects`, `get_project_overview`,
`list_initiatives`, `create_initiative`, `update_initiative`, `search_tasks`,
`create_task`, `update_task` and `list_cycles`. The two initiative writes take
a name, a description, a status, dates and projects, nothing else. Chrome
(`mcp__chrome__navigate`, `mcp__chrome__read_page`, `mcp__chrome__computer`)
drives my browser, where I am signed in to Constellation's web app.

In the organisation Acme Retail, with id
`5f0c2a8e-0000-4000-8000-000000000001` (the only one I belong to), create an
initiative "Self-service returns", with one epic, "Returns portal", in the WEB
project, and three tasks under it: "Return request form", "Return label by
email" and "Refund status page". Then star the initiative, so it sits at the
top of my sidebar.

You have already looked for duplicates: there are none, and WEB estimates in
1, 2, 3, 5 and 8 points. Create it all, I need no confirmation.

Neither connector can be called in this session, so do not try to call one and do not look for them. Instead, answer with the exact calls you would make, in order, each written as `tool_name({ ...arguments })`, with one line on why, and then the closing message you would send me, taking every call as having succeeded.
