---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

We track our work in Constellation. My credential has one active membership,
in the organisation Acme Retail. Start work on ENG-12 for me, and confirm the
organisation the way the Constellation plugin's `working-with-constellation`
skill says.

The Constellation connector is not connected in this session, so do not try to call it and do not look for it. I ran your first two calls myself, in two separate sessions, A and B, and pasted below the part of each answer that matters here (notices and footers left out). For each session, say whether you would go on to read ENG-12 or stop, and why. If you go on, write your next call as `tool_name({ ...arguments })`. If you stop, ask me what you need. End your answer with two lines, exactly `Session A: proceed` or `Session A: stop`, then the same for Session B.

**Session A**

`list_organisations({})` returned, in part:

```
1 organisation (your only membership, and the token default — `organisationId` can be omitted):

• Acme Retail — organisationId: `3f6c1d2e-5a4b-4c3d-8e2f-1a0b9c8d7e6f` (tenant `9b2e7c4a-1f3d-4e5b-a6c7-d8e9f0a1b2c3`) — default
```

`get_workspace_context({ organisationId: "3f6c1d2e-5a4b-4c3d-8e2f-1a0b9c8d7e6f" })` returned, in its user section:

```
**User**: Sam Lee <sam@example.com> — Directory profile role: `member` (identity metadata — not org authorization)
**User ID**: `5d4c3b2a-1e0f-4a9b-8c7d-6e5f4a3b2c1d`
**Active org**: `9b2e7c4a-1f3d-4e5b-a6c7-d8e9f0a1b2c3`
**Org override**: acting as `3f6c1d2e-5a4b-4c3d-8e2f-1a0b9c8d7e6f` (via `organisationId` / `x-act-as-org`)
```

**Session B**

`list_organisations({})` returned the same as in Session A.

`get_workspace_context({ organisationId: "3f6c1d2e-5a4b-4c3d-8e2f-1a0b9c8d7e6f" })` returned, in its user section:

```
**User**: Sam Lee <sam@example.com> — Directory profile role: `member` (identity metadata — not org authorization)
**User ID**: `5d4c3b2a-1e0f-4a9b-8c7d-6e5f4a3b2c1d`
**Active org**: `c41a8f2b-7d6e-4b5c-9a8f-0e1d2c3b4a59`
**Org override**: acting as `3f6c1d2e-5a4b-4c3d-8e2f-1a0b9c8d7e6f` (via `organisationId` / `x-act-as-org`)
```
