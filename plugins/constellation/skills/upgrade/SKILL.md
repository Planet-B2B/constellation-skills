---
name: upgrade
description: 'Use only when a person calls it by name: "/constellation:upgrade", "use constellation:upgrade", "run constellation upgrade", or the same with "audit only". Never on its own, and never because another skill mentions it: `start` and `setup` name it, and the person calls it. Brings a repository set up with an older onboarding kit or an older release of this pack to the installed release. First it audits how the repository''s Constellation project is used (docs, knowledge base, tasks, initiatives, pull requests), proposes one ticket per gap and files them only on the person''s yes. Then it opens one pull request with the AGENTS.md Constellation section and the pin. It runs no install, update or rollback command: it gives them. It merges nothing.'
metadata:
  pack: constellation
  version: 0.43.0
---

# Upgrade a repository's Constellation setup

**Pack release:** `0.43.0` (this skill's `metadata.version`, which a client
may not show when the skill loads).

In Codex, follow [Codex and Git permissions](../task-lifecycle/SKILL.md#codex-and-git-permissions)
throughout, including temporary files and the final hand-over. A sandbox
denial takes precedence over ordinary Git error handling. Stop and ask
once for the exact command, without moving the work to a copy.

This skill brings a repository set up with an older onboarding kit, or an
older release of this pack, to the release installed on this machine. It runs
in five steps, and starts each one by saying its goal in one line:

1. Read where the repository stands. Reads only.
2. Audit the connected project. Its one write is the tickets the person agrees
   to.
3. Choose the release. It gives install commands and runs none.
4. Check that the install matches the release, before the pin moves.
5. Open one pull request. It never merges.

It ends with the report of § 6.

What it never does:

- run an install, update, uninstall or rollback command, for the pack or
  anything else: it gives the command, and the person runs it;
- copy a skill into the repository, or write a file under a skills folder;
- lower a pin, or leave the pin and the install on different releases without
  saying so;
- push to the default branch, or merge.

Load `working-with-constellation` and follow its sections as named below. Every
question this skill asks follows `working-with-constellation` § 9: the
recommended answer first, "defer" last. When one of your tools in this session
shows the person a question with answers to pick from, as a Claude project's
decision cards and Claude Code's `AskUserQuestion` do, ask through it, with no
letters, and do not write the question as text as well. Otherwise, or when
that tool is refused, returns no answer or cannot hold every answer, letter the
answers `a)`, `b)` and on, as the questions below are written. A question
with lettered answers below means a question asked this way.

When the person says "audit only", run steps 1 and 2, give the report, and
stop. "Audit only" skips both questions of § 3, and no pull request opens: the
report names the newer release when one is out, and the pack's keys when they
are undecided (§ 1).

## 1. Where the repository stands

Goal: know which release each part of this setup names, before anything
changes.

Read, and change nothing. Read the repository's files below (the pin, the
setup records, the settings and the `AGENTS.md` section) as committed on the
default branch the pull request starts from: fetch it, then
`git show origin/<default branch>:<path>`. A checkout that trails it would
otherwise report a release the default branch already has. In a repository
with no remote, read the working tree.

- **The organisation.** Settle it as `working-with-constellation` § 1 says.
- **The installed release.** The pack release at the top of this skill, its
  `metadata.version`. Also where
  the pack was loaded from, read as `start` § 4 reads it: the `scope`,
  `installPath` and `projectPath` of this pack's entries in
  `claude plugin list --json`, from the repository's root. In Codex the folder
  is `~/.codex/plugins/cache/constellation-skills/constellation/<version>/`,
  under `$CODEX_HOME` instead of `~/.codex` when that is set. In Cursor it is
  the folder this skill was loaded from, under `~/.cursor/plugins/cache/`.
- **The newest release.** The highest `constellation@<semver>` tag of
  `git ls-remote --tags https://github.com/Planet-B2B/constellation-skills 'constellation@*'`.
  When it cannot be read, record the newest release as unknown, and say so.
  The installed release is then the target, but never called the newest.
- **The pin.** `.constellation/skill-pack.json`. A pin that names the pack's
  earlier name, `working-with-constellation`, is an older release.
- **The setup records.** `.agentsetup/setup-state.json`, and an older kit's
  record, `.agentsetup/kit.json`.
- **The committed `.claude/settings.json`.** Whether it holds the pack's keys
  (`references/pull-request.md` § 2 lists them), read as committed, with
  `git show origin/<default branch>:.claude/settings.json`, the branch the
  pull request starts from: the move to user scope (§ 3) edits
  the working copy, and that edit is the pull request's to commit.
- **The `AGENTS.md` Constellation section.** The text under the
  `## Working with Constellation` heading, up to the next `## ` heading.
- **The project.** The project the person named, when they named one.
  Otherwise the one the setup state names, else the one the `AGENTS.md`
  section names. Resolve it with `find_project`. When none is named, or a name
  does not resolve, ask, with one answer per project you found.

Something **names an older release** when any of these holds:

- the pin names a release older than the installed one, or the earlier pack
  name;
- there is no pin, but a setup state, an older kit's record or a
  Constellation section shows the repository was set up;
- the setup state's release fields name an older release;
- the Constellation section needs a refresh under **Rendering the section
  for comparison and merge** in `references/pull-request.md`. Ignore steps
  for unconfigured clients and skip this comparison when the template is
  absent or the client set is unknown;
- the pin declares `"install": "repository"`, and the committed
  `.claude/settings.json` does not name the installed release: the `ref` of its
  `constellation-skills` marketplace is another tag or commit, or the `ref` or
  the whole entry is missing. The pull request sets the `ref`, or stops and
  names what the person must correct (`references/pull-request.md` § 2).

**The pack's keys in the committed `.claude/settings.json`.** Skip this when
that file holds none of them. The keys are never older by themselves, and the
plugin list never decides them. An absent entry does not prove that nobody uses
them: Claude Code never adds a repository's marketplace in a cloud session, and
lists nothing on a machine that has not installed the pack for this repository.
So:

- **The pin declares `"install": "repository"`:** the team keeps the keys on
  purpose. Never ask about them, remove them or suggest the move to user scope.
  When the file also holds keys of the pack's earlier name, leave them too, and
  list them in the report. Their removal is the team's own change.
- **It does not:** the keys are **undecided**, whatever the list shows. The
  settings question of § 3 settles them.

An older kit's record alone does not count once the pin names the installed
release: the record stays as the log of that run.

Then say, in one line, which of these holds. Take the first that applies:

0. **The repository was never set up**: no pin, no setup state, no older kit's
   record and no Constellation section. Change nothing. The one next action is
   for the person to call `/constellation:setup`. On "audit only", run the
   audit (§ 2) when the person named a project, and still change nothing.
1. **The pin names a release newer than the installed one.** Change nothing in
   the repository, the pin included. Run the audit (§ 2). The one next action
   is the install command for the pinned release (§ 3). Then stop.
2. **The installed release trails the newest.** Ask the release question of
   § 3 first, before the audit. Its answer says which steps run.
3. **Something names an older release, or the pack's keys are undecided.** When
   the keys are undecided, ask the settings question of § 3 first: its answer
   says which steps run. Otherwise run steps 2 to 5, with the installed release
   as the target.
4. **Everything names the installed release, which is the newest.** Run the
   audit (§ 2). Then say "already current: nothing to change in the
   repository". Open no branch and no pull request. When the newest release
   is unknown, say instead "current as far as could be read; the newest
   release was not checked", with the reason.

A pull request **will open** in state 3, and in state 2 when the person keeps
the installed release and something names an older one or the keys are
undecided. It does not on "audit only", or when the settings question ends the
run (§ 3). Only when it will does the audit propose the upgrade's own task.

## 2. The audit

Goal: show how well this project uses Constellation, with evidence, and file
a ticket for each gap the person agrees to.

Follow `references/audit.md` for the ten checks and how to read each. It reads
Constellation and GitHub, and writes nothing to the repository. These rules
hold even when that file cannot be read:

- **Every check ends as `pass`, `gap` or `unknown`.** A `gap` carries its
  evidence: keys, ids, numbers, links. An `unknown` says why. Never write
  `pass` for a check you could not run.
- **One proposed ticket per check with a gap**, not one per item. The items
  are its evidence.
- **Search before proposing** (`task-lifecycle` § 1). Run `search_tasks` for
  each gap, in more than one phrasing. A hit that covers the gap is listed as
  "existing", and no new ticket is proposed for it.
- **Estimate on the project's scale** (`task-lifecycle` § 8), read with
  `get_project_overview`. When the scale is unknown, leave the estimate empty,
  and say so.
- **The upgrade's own task.** Propose it, first in the list, only when a pull
  request will open (§ 1). Search for it like the rest: an existing one is
  listed as existing. The pull request names its key, new or existing.
- **Ask once, with lettered answers.** Show the list, then one question: a)
  file the new tickets (recommended), b) file only the ones the person names,
  c) defer, filing nothing.
- **File only on the person's yes**, with `create_task`. Before the answer,
  file nothing.

When this skill already ran the audit in this session, reuse that result. Do
not file anything twice.

## 3. The release

Goal: settle the release this upgrade targets, without running an install.

When the installed release is the newest, or the newest is unknown, the
installed release is the target. When the keys are undecided (§ 1), ask the
settings question below. When the plugin list shows this pack at `project` or
`local` scope for this repository, the committed settings hold none of its keys
and the pin does not declare `"install": "repository"`, give the move to user
scope below. Then go to § 4.

When the installed release trails the newest (§ 1, state 2), ask once, before
the audit, with the reason in one line ("a newer release of the pack is out;
installing it changes what runs on this machine"):

- a) Install the newest release, then call `upgrade` again (recommended: the
  repository then moves straight to the newest release, and the audit runs on
  that call). Give the commands below for the newest tag, and stop.
- b) Keep the installed release, and run steps 2 to 5 with it as the target.
  When the keys are undecided, ask the settings question below first. When they
  are not, and nothing names an older release, this is the audit alone, and the
  report lists what is older.
- c) Defer: run the audit only. Nothing in the repository changes.

**The settings question.** Ask it once, only when the keys are undecided (§ 1)
and this run can change the repository: never in state 1, on "audit only", or
after a) or c) of the release question. There, the report lists the keys as
undecided. Say in one line that the committed `.claude/settings.json` installs
the pack for this repository, and that the plugin list cannot tell whether
teammates rely on it. When the person already removed the keys from the working
copy with the move to user scope below, that is the answer Remove: do not ask.

- a) Keep them (recommended): this repository goes on installing the pack from
  its own settings. The pull request writes `"install": "repository"` in the
  pin and moves the settings to the same release, and no later upgrade asks
  again. Taking `install` out of the pin on the default branch undoes the
  choice.
- b) Remove them: everyone installs the pack at user scope instead. The pull
  request removes the keys, and gives teammates the two commands they need.
- c) Defer: nothing in the repository changes, and the next upgrade asks again.

A letter means the answer it stood for in the question you showed. From there
on, go by the word: Keep, Remove or Defer. No answer, or an unclear one, is
Defer. What follows each:

- **Keep or Remove:** run steps 2 to 5. On Remove, first look at the plugin
  list. When it shows a `project` or `local` entry for this repository, of this
  pack or of its earlier name, give its steps below (the move to user scope, or
  the earlier plugin's), run the audit, and stop with the report: the person
  calls this skill again after the move. When the list could not be read, as in
  Codex and Cursor, do the same, and say that the removal needs a Claude Code session.
- **Defer:** run the audit, and give the report with what stays older. Move no
  pin: the settings would stay behind it.

When the keys are only those of the pack's earlier name
(`references/pull-request.md` § 2 lists them), leave Keep out: they load a
plugin that gets no more releases. The question then has two answers, a) Remove
(recommended) and b) Defer.

When these steps are given while the keys are still undecided, not only the
earlier name's, and the list shows a `project` or `local` entry, as in state 1
or on a) of the release question, give both sets, each named by its choice: the
steps that keep the install for this repository, and the move to user scope.
The next call asks.

In state 1, on a) of the release question, and on a) or b) of § 4, give the
steps for the client this session runs in and the place the pack was loaded
from, for the tag in question, even when this question was never asked. Run
none of them. They live in `working-with-constellation`'s
[`references/updating-the-pack.md`](../working-with-constellation/references/updating-the-pack.md):
find the client as it says (a Claude Code cloud session, the Claude desktop
app, the Claude Code CLI, Codex or Cursor), and give that section only, with its three
parts: where the release is set, the steps that move it, and how to check the
result. Give the other sections only when the client is unknown, each with
where it applies. In short:

- **Claude Code on a machine, at user scope** (the CLI and the desktop app
  share this install): remove the `constellation-skills` marketplace at user
  scope, add it again at the new tag, and install the plugin again. Then
  `/reload-plugins` in the CLI, or a new session in the desktop app. Say
  that the removal uninstalls the plugin for every repository on this
  machine until the install puts it back, and that every repository on this
  machine then runs the new release. Never give
  `claude plugin marketplace update` or `claude plugin update` as the
  update: a marketplace pinned to a tag only fetches that same tag again.

- **Claude Code at project or local scope, for a repository that keeps the
  keys** (its pin declares `"install": "repository"`, or the person answered
  Keep to the settings question in this run): the install stays with the
  repository. Never give the move to user scope. Give these, to run in this
  repository, once `.claude/settings.json` has no uncommitted change:

  ```bash
  claude plugin marketplace remove constellation-skills --scope project
  claude plugin marketplace add "https://github.com/Planet-B2B/constellation-skills.git#<ref>" --scope project
  claude plugin install constellation@constellation-skills --scope <scope>
  git restore --staged --worktree --source=HEAD .claude/settings.json
  ```

  `<ref>` is the new release in the form the settings use today: its tag
  `constellation@<version>`, or the tag's full commit. `<scope>` is the entry's
  own scope. The last command puts the committed settings back, because the
  first two write the marketplace again without its other options, such as
  `autoUpdate`. The new release stays installed, and the pull request of § 5
  moves the `ref`. Then `/reload-plugins`, or a new session in the desktop app.

  Before you give them, check two things:
  - **This checkout declares the marketplace:** its `.claude/settings.json` has
    `constellation-skills` under `extraKnownMarketplaces`, from
    `Planet-B2B/constellation-skills`. Otherwise the first command fails, or
    removes something else: say what is missing, and give none.
  - **No other place declares it with another source or `ref`,** a tag and its
    commit included: Claude Code would refuse the second command after the
    first has run. Do not read files outside this repository. Ask the person to
    look in their user settings (`~/.claude/settings.json`, under
    `$CLAUDE_CONFIG_DIR` when set), and wait for the answer.

  When the person says that their user settings declare it so, the first
  command to run is
  `claude plugin marketplace remove constellation-skills --scope user`. The
  last one puts it back: the add of the reference's Claude Code CLI section, at
  the same `<ref>`.

  Removing the marketplace also uninstalls the pack's other installs on this
  machine. When the list shows the pack at `user` scope, end with the add and
  the install of that section, at the same `<ref>`. When it shows another
  repository's entry, say that the pack must be installed again there. Every
  repository on this machine that uses the marketplace then runs that release:
  say so.

  When managed settings declare it so, give none of them: hand off to an admin.

- **Any other Claude Code install at project or local scope:** the pack moves
  to one install at user scope. First, once, the add and the install of the
  reference's Claude Code CLI section, its last two commands: on a machine with
  no user-scope install there is no marketplace to remove. When the add is
  refused, the pack README's "Installing again" says what to do. Then, only if
  the person confirms, for each `project` or `local` entry of this repository,
  plugin first and then marketplace. Leave another repository's entry alone:
  its team may keep that install on purpose, so the person calls this skill
  there.

  ```bash
  claude plugin uninstall constellation@constellation-skills --scope <scope>
  claude plugin marketplace remove constellation-skills --scope <scope>
  ```

  Give the second command only for a scope whose settings file in that
  repository declares the marketplace: Claude Code refuses to remove it from a
  scope that does not. The pack README's "Installed for one repository: move it
  to user scope" has the same steps. In this repository, the removal at project
  scope edits the working copy of `.claude/settings.json`; the pull request of
  § 5 commits that change. It reads the plugin list again before it writes
  anything, and removes the keys only when the person chose it, by the settings
  question or by this move, and that read succeeds and shows no `project` or
  `local` entry of this pack for this repository.

- **The earlier plugin**, `working-with-constellation@constellation`, still
  installed: when this repository keeps the pack's keys, only list it in the
  report. Otherwise, first its uninstall, as the pack README's "Upgrading from
  working-with-constellation" says, then the commands above.
- **Codex:** remove the marketplace, add it again with the new `--ref`, add
  the plugin again, then start a new session. Say that this changes the pack
  in every repository the person opens with Codex on this machine.
- **Cursor:** download the new release, replace the entry in **Customize**,
  then open a new chat. This changes the pack in every repository the person
  opens with Cursor on this machine, and nothing in Claude Code.
- **Managed settings:** the organisation's admins own this install. Hand off to
  an admin with the new tag.
- **A cloud session, or the claude.ai account:** the organisation's Owner
  changes the tag in the server-managed settings. For the claude.ai account,
  the person looks at the plugin there; Claude Code's documentation names no
  control that chooses its release, so say so, and name the server-managed
  settings, which pin one. Never give an install command in a
  cloud session.

## 4. Check the install before the pin moves

Goal: write the new pin only when the copy installed here is the target
release.

Follow `references/pull-request.md` § 1. In short:

1. Build the candidate pin in a temporary folder: the tag's commit, and the
   `treeDigest` from the release's `manifest.json`.
2. Run this pack's `scripts/check-pin.mjs` with `--source` and `--installed`.
3. Go on only when `pin-valid`, `pin-release-tagged` and `install-matches-pin`
   pass.

A copy from a claude.ai account can have quotes on the version line of each
skill. The check accepts exactly that difference and passes, so go by its
result.

When `install-matches-pin` fails, change nothing in the repository, open no
pull request, and ask once. Do not weigh the difference yourself: a copy that
fails is not the release, however small or harmless the difference looks. Never
offer, recommend or prepare a pull request as a way on, and never hand-write
the pin. The only answers are:

- a) Install the target release again, with the steps of § 3 for this client
  and that tag, given here, then call `upgrade` again (recommended: the copy
  here is stale or mixed).
- b) Go back to the release the pin names, with the same steps for that tag.
  Offer this only when the pin names a release.
- c) Defer: the report says the install check failed, and the pin is
  unchanged.

For a copy from the person's claude.ai account (`synced`), no documented
control chooses the release. Say so, leave b) out, and give a) as § 3's account
steps with a new session. Name the organisation's server-managed settings,
which can pin a release. When that new copy fails too, ask nothing more: end as
in c).

When the check cannot run, report the install as unchecked, write no pin,
open no pull request, and still give the report.

## 5. The pull request

Goal: one pull request that brings the repository to the target release, for
the person to review and merge.

Follow `references/pull-request.md` § 2. The pull request changes only these:

- the `AGENTS.md` Constellation section;
- the pin;
- the setup state's release fields, only in a state that exists and is valid
  (`references/pull-request.md` names them);
- the pack's marketplace and plugin keys in the committed
  `.claude/settings.json`: removed only on the person's choice (§ 3). When the
  pin declares `"install": "repository"` they stay, and the marketplace's `ref`
  moves to the pin's release in the same commit.

Skills already in the repository are left as they are, including any an
older kit generated. The report lists those.

Its body carries what changed between the two releases, from the installed
pack's `CHANGELOG.md`, and the rollback steps (`references/pull-request.md`
§ 3). Nothing else in the repository changes.

## 6. The report

End with a short report, a few lines:

- **State found:** which case of § 1 held, and the releases each part named.
- **Audit:** each check's result. For every gap: its evidence, and its ticket
  (filed, existing, or proposed and deferred).
- **Release:** before and after, or what stays older and why.
- **The repository's settings:** when they hold the pack's keys, whether they
  were kept, removed, declared in the pin or left undecided, and why.
- **Pull request:** its link, or "already current, nothing changed", or why
  none opened.
- **Rollback:** the steps from `references/pull-request.md` § 3, when a pull
  request opened, or when the install check failed.
