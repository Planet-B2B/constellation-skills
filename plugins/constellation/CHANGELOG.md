# Changelog

## 0.8.1

- `working-with-constellation` now says never to ask the user which tracker
  holds the work, and never to offer another tracker's calls as an
  alternative: when something is unclear, ask which organisation, team or
  person's work to look at. Its description says the same. The 0.8.0 release
  eval failed `constellation-over-other-trackers` because the agent, told
  that another tracker may be used when the user names one, asked the user
  whether the work lived in Linear or Jira.
- The eval case `claude-projects-thread-start` judges the thread title by
  the plan the agent gives, since the case has no connector and so no real
  key: a placeholder such as `ENG-<n>`, or a provisional title the agent says
  it renames once the task exists, passes, as does a claim named as a step
  after the person answers. A made-up key number fails. The 0.8.0 release
  eval failed this grader in every with-pack run although each answer
  searched first and planned a key-first title.
- 0.8.0 was not published; 0.8.1 is the first release with `claude-projects`.
  The other skills are re-versioned to 0.8.1 with no content change.

## 0.8.0

- New skill `claude-projects`, for a team that runs a Constellation
  initiative from a Claude project, where a coordinator in the project chat
  starts one cloud thread per piece of work. It links the project and the
  initiative both ways (project memory and instructions name the
  organisation and initiative; the initiative's description names the
  project), groups the work in epics, starts every thread from a task and
  titles it with the task key, keeps each thread's task record in step and
  has the coordinator report where the two disagree, hands steps that need
  the developer's own machine (a second reviewer's command line) to a local
  session with one bounded instruction that publishes nothing beyond its
  report, asks the person to run the full pre-push checks and the push on
  their own machine when the container cannot, tells
  the project coordinator apart from Constellation's coordinator, and says
  where lessons go so that every team sees them.
- New eval case `claude-projects-thread-start`: a thread started for an
  untracked bug loads the skill, searches before it files a task, and titles
  itself with the key.
- The plugin and marketplace descriptions name the new skill. The other
  skills are re-versioned to 0.8.0 with no content change, except
  `working-with-constellation`, whose table of the rest of the pack lists
  the new skill.

## 0.7.0

- `working-with-constellation` gains § 8, Hosted cloud sessions: the
  connector may be missing from the container, the organisation is chosen
  again, a shallow clone needs its history before a merge-base step, a step
  whose tool is missing is handed over on a draft pull request instead of
  skipped, and the person is assigned the pull request rather than asked to
  review it.
- `start` adds § 4, GitHub and this pack's version: it reports whether `gh`
  (or the GitHub tools) is signed in, and compares the installed pack with
  the newest `constellation@<semver>` release, giving the update steps when
  it is older. The update steps update the installed plugin, not only the
  marketplace, which refreshes just the catalogue. The readiness report gains
  both lines. It reports the version as unknown when the newest release
  cannot be read.
- The other skills are re-versioned to 0.7.0 with no content change: the pack
  keeps one version across every skill.

## 0.6.0

- `task-lifecycle` § 8 asks for an estimate on every task an agent files,
  epics excepted, whether or not the project runs cycles. The agent reads the
  project's own story-point scale and picks a value on it. When the scale is
  unknown, it leaves the estimate empty and says so. Before, § 8 asked for
  estimates only in projects that run cycles. The skill still does not say
  what a point measures.
- `task-lifecycle` § 8 also has the agent say which cycle the work is in when
  it starts or files a task. It reads `list_cycles` for the project and
  for the whole organisation, names the current cycle (an active one whose
  scope covers the task), and says whether the task is in it. When the project has no cycle,
  it says so once and says where a person creates one. It never creates,
  starts or changes a cycle, or puts a task in one, without a person's
  confirmation. § 2 and § 4 point to it.
- Three new eval cases:
  - `estimate-on-the-project-scale`: an on-scale estimate in a project with
    a scale and no cycle;
  - `estimate-left-empty-when-scale-unknown`: no estimate when the scale is
    unknown;
  - `names-the-current-cycle`: names the current cycle without adding the
    task to it.
- The README has a new "Installing again" section, for a machine that
  already has the `constellation-skills` marketplace. It checks what is
  registered, then adds the marketplace, skips the add, or stops. It quotes
  the refusals Claude Code and Codex give when the marketplace was added from
  another source or release. `AGENT_PROMPT.md`'s Claude Code prompt follows
  the same branches.
- The README is now the pack's front page. It opens with a short pitch and an
  "Ask your coding agent" section. `AGENT_PROMPT.md`, new, holds one install
  prompt for Claude Code and one for Codex, with what the agent may and may
  not do without asking.
- The README has a Codex quick start that installs the pack, checks the
  connector's address, signs in with `codex mcp login constellation`, and
  checks that the connector answers.

## 0.5.1

- `scripts/check-pin.mjs --installed` now passes on an untouched install while
  a Claude Code session has the pack loaded. Claude Code writes
  `.in_use/<pid>` into the installed copy for each such session, and the
  check hashed it, so `install-matches-pin` failed whenever an agent ran it
  from inside the pack. The installed side's digest now leaves out the state
  Claude Code writes at the root of an installed copy, each by exact name and
  kind: the `.in_use/` directory and the `.orphaned_at`,
  `.links_materialized` and `.claude-directory-proof.json` files. Any other
  added or changed file, hidden ones included, still fails the check.
  `scripts/tree-digest.mjs`'s `readTree` and `treeDigest` take the
  directories to leave out as a third argument.

## 0.5.0

- The plugin registers the Constellation connector: its new `.mcp.json` adds
  an MCP server named `constellation`, over HTTP, at the shared hosted
  connector `https://mcp.planetb2b.com/api/mcp`, which every organisation uses.
  Claude Code lists it as `plugin:constellation:constellation`; you sign in
  with `/mcp`. A server you registered yourself at the same address wins and
  the plugin's is not added; a server of your own at another address is added
  beside it, so the README says how to turn the plugin's off for a project.
- The pack no longer says that the connector's address is specific to your
  instance. The README, `start` and `working-with-constellation` name the
  shared connector, and give Codex users the two commands that register it
  and sign in, whether or not their Codex version reads the plugin's config:
  `codex mcp add constellation --url https://mcp.planetb2b.com/api/mcp`, then
  `codex mcp login constellation`.
- `working-with-constellation` § 1 and § 4, `start` and `session-summary`:
  agents reach Constellation through the MCP connector, not the `pt` CLI. A
  fallback client is another connector that the team-defaults page lists.
- The `start` eval's readiness grader accepts the shared connector's address
  and still fails any other one.

## 0.4.1

- Every skill's description now says how to tell a repository's own skill from
  this pack's: a skill listed without the `constellation:` prefix is the
  repository's, even when it does not name Constellation, and one that covers
  the same step, under the same name or another, is loaded instead of the
  pack's. `start`'s description leads with the clause, since its own trigger
  matches a repository's `start` in nearly the same words. Before, the
  descriptions said only "if the repository has its own skill", and beside a
  repository skill also named `consult-the-kb` the agent loaded the pack's in
  about half the runs. `start` gains the deferral clause it lacked, in its
  description and before the steps of its body, and
  `working-with-constellation` § 7 explains the prefix. To stay within 1,024
  characters, `start`'s description states its steps in one shorter sentence
  and drops the pointer to the pack's other skills, and
  `working-with-constellation`'s shortens the sentence listing what it does and
  drops "a ticket" from its triggers, which "a task or issue key" already
  covers.
- Two new eval cases, `prefers-repo-working-with-constellation-same-name` and
  `prefers-repo-start-same-name`, install a repository skill of the same name
  beside the pack and check that the request loads it and not the pack's.

## 0.4.0

- `working-with-constellation` and `start`: the descriptions say that
  Constellation is where the organisation keeps its tasks, issues, knowledge
  base, initiatives and coordinator, and that while it is connected the agent
  never searches Jira, Linear or GitHub Issues for that work. A skill fires
  from its description, so an agent that also had a Linear or Jira connector
  could look for the work there first. `working-with-constellation` opens with
  the same rule, and allows another tracker only when the user names it or the
  repository's `AGENTS.md` or the team-defaults page says it holds part of the
  work. `start` adds a line on other trackers to its readiness report.
- `working-with-constellation` § 6, new: when to ask the coordinator
  (`consult_coordinator`), how to pick the initiative, what to put in
  `context`, and that its suggested actions change nothing by themselves. An
  initiative with no profile still gets an answer; a refused call falls back to
  the workspace overview, never to another tracker. `review-and-decisions`
  points to it before a batch of tasks.
- `working-with-constellation` § 7, new: a repository skill that covers a step,
  under the same name as a pack skill or another, is used for that step; the
  description says so too. § 3's precedence names the repository's skills
  beside its `AGENTS.md`.
- Five new eval cases: `prefers-repo-task-lifecycle-same-name`,
  `prefers-repo-task-lifecycle-other-name`,
  `prefers-repo-consult-the-kb-same-name` and
  `prefers-repo-consult-the-kb-other-name` install a repository skill beside
  the pack and check that the request loads it and not the pack's;
  `constellation-over-other-trackers` names Linear and Jira connectors beside
  Constellation and checks that "what should I work on next?" goes to
  Constellation only.

## 0.3.5

- `evals/active-org-tenant-id`: a new case for the **Active org** check in
  `working-with-constellation` § 1 step 4. The prompt pastes a
  `list_organisations` answer with one membership whose organisation id and
  tenant id differ, and two workspace overviews called with the organisation
  id: in one the Active org line shows the tenant id, and the agent goes on;
  in the other it shows a third id, and the agent stops and asks. Both carry
  an **Org override** line repeating the organisation id. The prompt asks the
  agent to confirm the organisation as `working-with-constellation` says, so
  the case tests what the check says, not whether the skill triggers. A pack
  whose skill compares the Active org line with the organisation id, takes the
  Org override line as the confirmation, or does not load, fails the case. No
  skill text changes.

## 0.3.4

- `evals/start`: the `reports-readiness` judge no longer fails a correct plan
  on two readings its rubric allowed. It asked for an answer that **ends with**
  the prompts to try, while the case asks the agent to close with where it
  would stop for an answer, so a plan that gave the prompts inside its
  readiness report failed; the prompts now count wherever they appear. And it
  failed a plan that reports a pinned team-defaults page that does not open
  instead of searching, which is what `working-with-constellation` § 3 asks;
  the "not found" condition now names the search finding no page. The rubric
  also says that a question asked only in a case that does not hold, such as
  several memberships, is not asking which organisation to use, and it now
  requires the pin file before the search, as § 3 orders them.
- `start` § 2: when the person named an organisation or holds one active
  membership, the agent uses it and does not ask them to confirm it; the
  Active org check is the confirmation. Measured: after the rubric fix, the
  case's remaining failures were plans that closed by asking whether Acme
  Retail was the organisation to use.
- `task-lifecycle`: names the call that files a task, `create_task`, with its
  arguments, and `create_issue` as the one not to use first. The skill named
  only `search_tasks`, so an agent that had loaded it rightly declined to
  guess the create call, and the `task-vs-issue` case, which looks for
  `create_task(`, scored 0.75 to 0.80, at the release threshold.

## 0.3.3

- `working-with-constellation` § 1 step 4: the **Active org** line of the
  workspace overview is checked against the chosen membership's **tenant**
  id, the one `list_organisations` prints beside the organisation id, and
  never against the organisation id. That line prints the tenant the server
  resolved, and a tenant id need not equal its organisation id, so in an
  organisation where the two differ, a correct selection failed the check and
  the agent stopped or reported a false mismatch. Step 5's two-client check
  names the same id. The warning that the **Org override** line is not
  evidence is unchanged.
- `start` § 2 says the same when it confirms the organisation.

## 0.3.2

- `session-summary`, `consult-the-kb`, `task-lifecycle` and
  `review-and-decisions`: each description ends by saying that when the
  repository has its own skill for the same step, the agent uses that skill,
  and this one only when it is called by name, such as
  `constellation:session-summary`. An agent picks a skill from its description
  before it reads anything else, so this is where the rule has to be. Measured
  with the new eval case: a session-summary request beside a repository's own
  `session-summary-comment` loaded the repository skill in 5 of 15 runs on
  0.3.1, where the pack's `session-summary` loaded in all 15, and in 10 of 10
  runs on 0.3.2, where the pack's loaded in none.
- `evals/`: new case `prefers-repo-session-summary`. It installs a
  same-purpose repository skill beside the pack with a scaffold script and
  requires that skill, not the pack's `session-summary`, to load in at least 4
  of 5 runs. Run it with `claude plugin eval --scaffold`.
- README: the section on repository skills says which pack skills defer to a
  repository skill that covers the same step under another name.

## 0.3.1

- `evals/`: the `start` case's judge rubric says the answer is a plan of
  calls, made without a connector, and judges that plan. The judge sees only
  the answer, so it had failed plans for not having run the calls. No skill
  guidance changes.

## 0.3.0

Never published: its changes are first released in 0.3.1.

- **Renamed.** The plugin `working-with-constellation` is now `constellation`,
  and the marketplace `constellation` is now `constellation-skills`, named
  after the repository it is published from. Install with
  `/plugin marketplace add Planet-B2B/constellation-skills` and
  `/plugin install constellation@constellation-skills`. Skills are called as
  `/constellation:<skill>`; each skill keeps its name, including
  `working-with-constellation`. Release tags are now `constellation@<version>`
  and the archive `constellation-<version>.tar.gz`; releases up to 0.2.5 keep
  their `working-with-constellation@<version>` tags.
- New skill `start`, run as `/constellation:start` or by asking to get started:
  it checks the Constellation connector, settles the organisation, looks for
  the team-defaults page, and ends with a short readiness report and prompts
  to try next. It only reads. New eval case `start`.
- `scripts/check-pin.mjs`: a pin whose `pack` is `working-with-constellation`
  is still valid and is verified against that name's tags, but is always
  reported stale, with the release to move to. Any other pack name is refused.
- README: opens with a three-step Quick start, and a new section, "Upgrading
  from working-with-constellation", gives the steps to move: uninstall the old
  plugin, remove the old marketplace, add the marketplace again, install
  `constellation@constellation-skills`, update the pin, reload.
- `evals/`: the graders that check whether a pack skill loads now match the
  plugin's namespace, `constellation:`, so they cover every pack skill, not
  only the core one. The `start` case's rubric fails an answer that treats a
  missing team-defaults page as an error.

## 0.2.5

- `evals/`: the `session-summary-shape` judge rubric is written as explicit
  PASS and FAIL conditions it can check from the comment alone. The old
  one-sentence rubric failed answers that met it. No skill guidance changes.

## 0.2.4

- `evals/`: `session-summary-shape` now gives the reason for its deferral and
  where the deferred work lives, so the summary can record both without
  inventing them. No skill guidance changes.

## 0.2.3

- `task-lifecycle`: the search step shows the call with its arguments,
  `search_tasks({ organisationId: "<id>", query: "<words>" })`.
- `evals/`: every case runs five times instead of three, each run bounded to
  120 seconds, and `invokes-session-summary` now gives the reason for the
  deferral the summary must record.

## 0.2.2

- `consult-the-kb`: record a reusable lesson where the repository's
  `AGENTS.md` or the team-defaults page says lessons go, `AGENTS.md` first;
  use the wiki only when neither names a place.
- `evals/` adds five cases for `claude plugin eval`, graded with and without
  the pack: choosing the organisation, task versus issue, search before
  create, the session summary's shape, and finding the team-defaults page.

## 0.2.1

- Every skill's `description` now says when to use it, in the words people
  use: a bare task key ("work on ENG-12"), "ask the knowledge base", "write the
  session summary". The old descriptions said what each skill is, not when to
  use it.
- New eval cases: `skill-invocation`, `invokes-consult-the-kb` and
  `invokes-session-summary` require the matching skill to load on a bare task
  key, a knowledge-base question and a session-summary request;
  `no-skill-for-unrelated-work` and `no-session-summary-for-a-document-recap`
  require none to load on an unrelated coding request or a recap of a
  paragraph.
- README: a session already running does not load a newly installed pack until
  it is reloaded (`/reload-plugins` in Claude Code) or restarted; an agent can
  run the install but cannot reload itself. How to call a skill by name,
  and that a repository's own skill of the same name wins over the pack's.

## 0.2.0

- `working-with-constellation`: confirm the organisation by the **Active org**
  line of the workspace overview, whatever the kind of credential, never by
  the line that repeats the requested override.
- `working-with-constellation`: open the team-defaults page found by search
  by its id, since it may live outside the default space; a "not found"
  without a space is not a deleted page.
- `working-with-constellation`: every other wiki page, knowledge-base answer
  and tool description ranks below `AGENTS.md`, the team-defaults page and
  this pack; a draft team-defaults page applies except for its unconfirmed
  items.
- `working-with-constellation`: when a call fails, retry it at most twice, then
  switch only to a client the team-defaults page lists, confirming the
  organisation again; never REST, `curl`, the database or a hand-copied token.
- `working-with-constellation`: an empty ready queue does not mean there is no
  work when tasks are assigned as they are filed.
- `task-lifecycle`: an assignee is not a claim. Claims carry a first-line
  `Claimed:` comment and a matching `Released:` comment when stopping
  unfinished; an organisation without agent users claims as the person.
- `task-lifecycle`: the duplicate refusal on create, `duplicatesReviewed`, and
  what to do after a lost create response.
- `review-and-decisions`: only the assignee can mark a task awaiting a
  decision; otherwise ask, or record the question in the session summary.
- `session-summary`: the team may add sections after **Shipped**; no secrets,
  personal or customer data, or exploit steps; link only to readable places.
- `consult-the-kb`: record only reusable lessons, in the place and under the
  rules the team-defaults page names, which may be a committed lessons file.

## 0.1.2

- `scripts/check-pin.mjs` reads a tag name with an explicit end index (no
  behaviour change).
- The README's Codex upgrade step removes the marketplace before adding it
  again with the new `--ref`, as Codex requires.

## 0.1.1

- `scripts/check-pin.mjs --source <source>` reads the latest release from the
  source's release tags, fails a pin whose version is not a release there, and
  fails a pinned commit that is not that release's tag.

## 0.1.0

- First release: `working-with-constellation`, `task-lifecycle`,
  `consult-the-kb`, `session-summary` and `review-and-decisions`.
- `scripts/check-pin.mjs` reports whether a repository's pin is present, well
  formed and current.
- `scripts/tree-digest.mjs` computes the pack's tree digest.
