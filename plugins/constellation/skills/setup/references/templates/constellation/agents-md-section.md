## Working with Constellation

This team's tasks, issues and knowledge live in Constellation. Look for the
team's work there, never in Jira, Linear or another tracker.

- **Connector.** Agents work through the Constellation connector only, never
  the API or the database directly. The connector comes with the Constellation
  skill pack. Each person signs in with their own Constellation account.
  Report a failing tool. Never work around it.

<!-- if: claude-code -->

- **Claude Code sign-in.** Run `/mcp`, choose
  `plugin:constellation:constellation` and select **Authenticate**.

<!-- end if -->

<!-- if: codex -->

- **Codex sign-in.** Run `codex mcp login constellation`.

<!-- end if -->

<!-- if: cursor -->

- **Cursor sign-in.** In the Cursor desktop app, open **Customize** ›
  **Manage** › **MCPs** and choose **Sign In** next to the Constellation connector.

<!-- end if -->

- **Team defaults.** At the start of every session, read the organisation's
  team-defaults page (`{{TEAM_DEFAULTS_PAGE}}`). It says how this team works:
  its projects, who decides what, and its review rules. Where they disagree,
  this `AGENTS.md` wins over the team-defaults page, which wins over the skill
  pack.
- **Project.** Work for this repository is tracked in the
  `{{PROJECT_NAME_IN_CONSTELLATION}}` project, whose task keys start with
  `{{PROJECT_KEY_PREFIX}}-`. Resolve it by name or key each time; never copy
  an id from an earlier session.
- **Skill pack.** The team's skills come from the installed Constellation
  skill pack, at the release `.constellation/skill-pack.json` pins. This
  repository holds no copy of them. Change the release only with the pack's
  `upgrade` skill.
- **Coding agents.** This repository is set up for {{CODING_AGENTS}}. To add
  another, run the setup with it.

<!-- if: path-rules -->

Work under these paths is tracked in their own projects:

{{PATH_RULES}}

<!-- end if -->

### The delivery contract

1. **Claim the task** as the organisation's claim rule says, read with
   `get_workspace_context`; assigning a task to an agent user may start a
   hosted run. See https://docs.planetb2b.com/guide/build
2. **Put the task's key in the pull request's title**, bracketed as
   `[{{PROJECT_KEY_PREFIX}}-<number>]`, so that the merge closes the task. See
   https://docs.planetb2b.com/guide/ship
3. **Post a session summary on the task** before you ask for review. See
   https://docs.planetb2b.com/guide/build
4. **Ask the knowledge base** before non-trivial work, and cite the pages you
   used. See https://docs.planetb2b.com/guide/knowledge
5. **Merge only with evidence and a person's explicit approval**, with a
   second-model review where the team runs one. See
   https://docs.planetb2b.com/guide/verify
