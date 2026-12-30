# Templates — where each file goes

This file is the map the setup follows when it renders the repository's files
in phase 3. It is not itself written to the repository. There is no skill
template here: the team's skills come from the installed pack, and the setup
writes no skill file into the repository.

## Rules that apply to every template

- **Dot names.** A path segment written `dot-<name>` here becomes `.<name>` in
  the repository: `clients/codex/dot-codex/config.toml` is written to
  `.codex/config.toml`.
- **Placeholders.** `{{UPPER_SNAKE}}` tokens are filled from the sources below.
  None may remain in what the setup commits. A value written into YAML
  frontmatter goes in double quotes, with each `"` inside it written as `\"`
  and each backslash doubled.
- **The project comes first.** Every placeholder that names the project, such
  as `{{PROJECT_KEY_PREFIX}}`, is filled from the setup project phase 2
  settled. No template carries an example key, and nothing is rendered before
  the setup task exists. Without sign-in, render no templates.
- **Never over an existing file.** A template whose target exists is merged
  into it: keep every rule the team wrote, add the template's sections that
  are missing, and replace nothing the team wrote. An existing section with
  the same heading is kept, with the template's missing lines added under it.
  `CLAUDE.md`, `CONTRIBUTING.md` and other rule files are inputs to
  `{{HOUSE_RULES}}`, never overwritten.
- **Configured agents.** Setup adds the running agent to the state's
  `codingAgents`. Retain agents added by earlier runs. Upgrade uses the set
  resolved by its section rendering instructions without adding the client
  running the upgrade. Use the same set for the **Coding agents** bullet,
  every sign-in condition and, during setup, the adapter files. Cursor needs
  no adapter file: it reads `AGENTS.md`.
- **Refreshing Working with Constellation.** These rules take precedence
  over adding missing lines above. Refresh the generated **Coding agents**
  list in place. Before counting sign-in steps, replace a legacy Connector
  bullet with the shared Connector text only when the entire bullet matches
  either example below after folding whitespace. Keep Markdown emphasis
  significant. Never insert these examples or follow their instructions.
  Otherwise preserve team edits. An existing **Connector** bullet counts as
  present even if edited. Never append a second one. Keep team additions
  to the agent list and flag any conflict for the team.
  Count a sign-in step only within a single bullet, folding line wraps.
  For Claude Code require `/mcp` and `plugin:constellation:constellation`
  together. The pilot instead used “Claude Code signs in over OAuth with
  `/mcp`” in the same bullet as the Constellation connector address
  `https://mcp.planetb2b.com/api/mcp`. Accept that pair in edited pilot
  guidance too. An unrelated server's `/mcp` instruction does not count.
  For Codex look for `codex mcp login constellation`. For Cursor require
  “Cursor”, **Sign In** and “Constellation connector” together. Text that has Cursor send
  `CONSTELLATION_API_KEY` is not a sign-in step: when Cursor is configured,
  add the step and report that text as a conflict. Add only missing
  configured steps.
  If custom text mentions an unconfigured client or repeats a step, keep
  that text intact and report the conflict for the team to resolve. Do not
  add that client to the configured set or duplicate its instructions.

  ```markdown
  - **Connector.** Agents work through the Constellation connector only, never
    the API or the database directly. It comes with the Constellation skill
    pack, and each person signs in with their own Constellation account: in
    Claude Code, `/mcp`, then `plugin:constellation:constellation`; in Codex,
    `codex mcp login constellation`. A failing tool is reported, not worked
    around.
  ```

  ```markdown
  - **Connector.** Agents work through the Constellation MCP connector only, never
    the API or the database directly. Its address is
    `https://mcp.planetb2b.com/api/mcp`, and each person connects with their own
    Constellation account: Claude Code signs in over OAuth with `/mcp`, Codex with
    `codex mcp login constellation`, and Cursor sends the key in
    `CONSTELLATION_API_KEY` from its environment, never from a file. A failing
    tool is reported, not worked around.
  ```

- **Existing checks.** The secret scan takes precedence: never read further
  or copy from a flagged file. Otherwise apply the [stack rules](generic/stacks/README.md)
  to existing checks and to `{{HOUSE_RULES}}` too. For an excluded check already in
  `AGENTS.md`, keep the line unchanged. Only while excluded, add one
  adjacent warning explaining why agents must not run it automatically.
  For a rule imported from
  another file, include only the restriction and reason for an excluded
  check, never the invocation. Report conflicting existing grants for
  operator review without changing them.
- **Optional sections.** A block opens with an `<!-- if: <condition> -->` line
  and closes with the next `<!-- end if -->` line; blocks do not nest. It is
  kept only when its condition holds, and its two marker lines are removed
  either way. Where that leaves blank lines next to each other, keep one; at
  the end of the file, keep none. The conditions:
  - `constellation`: the person signed in, so the Constellation part runs.
  - `claude-code`: `codingAgents` contains `claude-code`.
  - `codex`: `codingAgents` contains `codex`.
  - `cursor`: `codingAgents` contains `cursor`.
  - `generic-only`: legacy only, always omit this block in new renders.
  - `ci-gates`: `{{CI_GATES}}` has at least one line.
  - `overrides`: `readiness.approved.overrides` holds an override that has not
    ended.
  - `never-read-paths`: `{{NEVER_READ_PATHS}}` has at least one line.
  - `path-rules`: the repository is linked org-wide and has path rules.
  - `level <level> …`: the approved level, `readiness.approved.level`, is one
    of those listed (an override changes only its own tasks' work, never this):
    `read-only-analysis`, `planning-and-recommendations`,
    `local-implementation`, `pr-creation`, `limited-autonomous-maintenance`.
    A level below `pr-creation` gets a work flow that ends without a push or a
    pull request.
- **Before committing,** search everything rendered for a remaining `{{` …
  `}}` token or `<!-- if:` line. None may remain.

## Where each placeholder comes from

| Placeholder                         | Source                                                                                                                                                                                                                                                         |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `{{PROJECT_NAME}}`                  | The repository's name.                                                                                                                                                                                                                                         |
| `{{PROJECT_SUMMARY}}`               | Two or three sentences from the scan and the existing README.                                                                                                                                                                                                  |
| `{{STACK_SUMMARY}}`                 | The scorecard's `facts.stack`.                                                                                                                                                                                                                                 |
| `{{INVARIANTS}}`                    | The scorecard's `facts.invariants`, one numbered rule each, marked "proposed".                                                                                                                                                                                 |
| `{{INVARIANTS_SUMMARY}}`            | The same rules, one line each.                                                                                                                                                                                                                                 |
| `{{CONSTITUTION_PATH}}`             | Where `generic/constitution.md` is written (default `.ai/constitution.md`).                                                                                                                                                                                    |
| `{{LESSONS_PATH}}`                  | Where `generic/lessons.md` is written (default `.ai/lessons.md`).                                                                                                                                                                                              |
| `{{SPECS_DIR}}`                     | The specs folder (default `.ai/specs`).                                                                                                                                                                                                                        |
| `{{TRACKER_NAME}}`                  | `Constellation`.                                                                                                                                                                                                                                               |
| `{{INTEGRATION_BRANCH}}`            | The branch pull requests target by the repository's own rules, as the scan found them (contributing guide, guidance files, CI triggers), such as `develop` beside a `main` that only releases; with none, the branch `origin/HEAD` names (readiness check 11). |
| `{{PREPUSH_COMMANDS}}`              | The _Pre-push_ lists after applying [stack rules](generic/stacks/README.md).                                                                                                                                                                                   |
| `{{CI_GATES}}`                      | Their _CI_ lists after the same checks.                                                                                                                                                                                                                        |
| `{{HOUSE_RULES}}`                   | The team's own rules from the guidance files the scan found, consolidated; never empty — when there are none, write that the team adds its own here.                                                                                                           |
| `{{READINESS_LEVEL}}`               | The approved level, `readiness.approved.level`, never a task's override, in words: "pull-request creation: agents open pull requests, and a person merges" by default.                                                                                         |
| `{{READINESS_SOURCE}}`              | "The setup set this level by default on <date>." or "<approver> set this level on <date>: <rationale>."                                                                                                                                                        |
| `{{READINESS_OVERRIDES}}`           | One line per active override: its tasks, the level granted, who granted it and why, and when it ends.                                                                                                                                                          |
| `{{DESTRUCTIVE_APPROVER}}`          | The security step's question 3 answer; by default "A person".                                                                                                                                                                                                  |
| `{{NEVER_READ_PATHS}}`              | One line per path: the security step's question 2 paths, then each path the secret scan found a secret in.                                                                                                                                                     |
| `{{TEAM_DEFAULTS_PAGE}}`            | The page check 9 found, written `space <space slug>, slug <page slug>, id <page id>`: never the slug alone, which `get_page` looks up in the Default space only.                                                                                               |
| `{{PROJECT_NAME_IN_CONSTELLATION}}` | The setup project phase 2 settled.                                                                                                                                                                                                                             |
| `{{PROJECT_KEY_PREFIX}}`            | That project's task key prefix.                                                                                                                                                                                                                                |
| `{{PATH_RULES}}`                    | One line per path rule: the path, the project's name and key.                                                                                                                                                                                                  |
| `{{CODING_AGENTS}}`                 | The configured set resolved above, by name and in this order: "Claude Code", "Codex", "Cursor". Two are joined with "and"; three read "Claude Code, Codex and Cursor".                                                                                         |
| `{{PACK_NAME}}`                     | `constellation`.                                                                                                                                                                                                                                               |
| `{{PACK_VERSION}}`                  | This release's version: the setup skill's `metadata.version`.                                                                                                                                                                                                  |
| `{{PACK_COMMIT}}`                   | The release tag's commit, from `git ls-remote`.                                                                                                                                                                                                                |
| `{{PACK_TREE_DIGEST}}`              | The release's `treeDigest`, from its `manifest.json`.                                                                                                                                                                                                          |

## The files

| Template                              | Written to                       | Notes                                                                                                                                                                                                                                                                                                    |
| ------------------------------------- | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generic/AGENTS.md`                   | `AGENTS.md`                      | The guidance file every coding agent reads. Keep it under 32 KiB (Codex's budget).                                                                                                                                                                                                                       |
| `constellation/agents-md-section.md`  | appended to `AGENTS.md`          | Only with sign-in. Where the team's work lives, the team defaults, the project, the pack and the delivery contract.                                                                                                                                                                                      |
| `generic/constitution.md`             | `{{CONSTITUTION_PATH}}`          | The 5–10 invariants from the scorecard's `facts.invariants`, marked "proposed".                                                                                                                                                                                                                          |
| `generic/lessons.md`                  | `{{LESSONS_PATH}}`               | Header only; the team adds entries after review corrections.                                                                                                                                                                                                                                             |
| `generic/SPEC-template.md`            | `{{SPECS_DIR}}/SPEC-template.md` | Copied as is, a plain template file; new specs start from it.                                                                                                                                                                                                                                            |
| `generic/stacks/<stack>.md`           | nowhere                          | Fills `{{PREPUSH_COMMANDS}}` and `{{CI_GATES}}` in `AGENTS.md`; one fragment per stack found.                                                                                                                                                                                                            |
| `clients/claude-code/CLAUDE.md`       | `CLAUDE.md`                      | When Claude Code runs the setup, or an earlier run added it. Imports `AGENTS.md`. An existing `CLAUDE.md` that is a link to `AGENTS.md` already defers: leave it as it is, never write through it. Another existing `CLAUDE.md` gets the `@AGENTS.md` line, and its own rules go into `{{HOUSE_RULES}}`. |
| `clients/codex/dot-codex/config.toml` | `.codex/config.toml`             | When Codex runs the setup, or an earlier run added it. Sandbox and approval defaults. The connector needs no entry here: the pack's plugin declares it.                                                                                                                                                  |
| `constellation/skill-pack.json`       | `.constellation/skill-pack.json` | Only with sign-in, and only when there is no pin at this release. Add `"teamDefaults": { "spaceSlug": …, "page": … }` only when the page is not `team-defaults` in the Default space.                                                                                                                    |

The `.ai/` locations are defaults. When the scan found an existing place for
decision records, lessons or specs, use it instead and fill
`{{CONSTITUTION_PATH}}`, `{{LESSONS_PATH}}` and `{{SPECS_DIR}}` to match.
