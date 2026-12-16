---
name: upgrade
description: 'Use only when a person calls it by name: "/constellation:upgrade", "use constellation:upgrade", "run constellation upgrade", or the same with "audit only". Never on its own, and never because another skill mentions it: `start` and `setup` name it, and the person calls it. Brings a repository set up with an older onboarding kit or an older release of this pack to the installed release. First it audits how the repository''s Constellation project is used (docs, knowledge base, tasks, initiatives, pull requests), proposes one ticket per gap and files them only on the person''s yes. Then it opens one pull request with the AGENTS.md Constellation section and the pin. It runs no install, update or rollback command: it gives them. It merges nothing.'
metadata:
  pack: constellation
  version: 0.17.0
---

# Upgrade a repository's Constellation setup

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
question this skill asks uses lettered answers (`working-with-constellation`
§ 9): the recommended answer first, "defer" last.

When the person says "audit only", run steps 1 and 2, give the report, and
stop. "Audit only" skips the release question of § 3: the report names the
newer release when one is out.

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
- **The installed release.** This skill's own `metadata.version`. Also where
  the pack was loaded from, read as `start` § 4 reads it: the `scope`,
  `installPath` and `projectPath` of this pack's entries in
  `claude plugin list --json`, from the repository's root. In Codex the folder
  is `~/.codex/plugins/cache/constellation-skills/constellation/<version>/`,
  under `$CODEX_HOME` instead of `~/.codex` when that is set.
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
- the Constellation section lacks the lines the installed release's section
  template carries, when the installed pack has that template
  (`references/pull-request.md` names it);
- the committed `.claude/settings.json` holds the pack's keys, and the plugin
  list was read and shows no `project` or `local` entry of this pack for this
  repository. While such an entry is installed, the keys are still in use:
  they are not older, and the report gives the move to user scope (§ 3) as
  their next action. When the plugin list could not be read, as in Codex,
  they are not older either: the report says the list was not read and gives
  the move.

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
3. **Something names an older release.** Run steps 2 to 5, with the installed
   release as the target.
4. **Everything names the installed release, which is the newest.** Run the
   audit (§ 2). Then say "already current: nothing to change in the
   repository". Open no branch and no pull request. When the newest release
   is unknown, say instead "current as far as could be read; the newest
   release was not checked", with the reason.

A pull request **will open** in state 3, and in state 2 when the person keeps
the installed release and something names an older one. Only then does the
audit propose the upgrade's own task.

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
installed release is the target. When the plugin list shows this pack at
`project` or `local` scope for this repository, give the move to user scope
below, and say that the pull request keeps the pack's keys until the move is
done. Then go to § 4.

When the installed release trails the newest (§ 1, state 2), ask once, before
the audit, with the reason in one line ("a newer release of the pack is out;
installing it changes what runs on this machine"):

- a) Install the newest release, then call `upgrade` again (recommended: the
  repository then moves straight to the newest release, and the audit runs on
  that call). Give the commands below for the newest tag, and stop.
- b) Keep the installed release, and run steps 2 to 5 with it as the target.
  When nothing names an older release, this is the audit alone, and the
  report lists what is older.
- c) Defer: run the audit only. Nothing in the repository changes.

In state 1, on a), and on a) or b) of § 4, give the commands for the place
the pack was loaded from, for the tag in question, even when this question
was never asked. Run none of them.

- **Claude Code on a machine, at user scope.** The person runs these:

  ```bash
  claude plugin marketplace remove constellation-skills --scope user
  claude plugin marketplace add "https://github.com/Planet-B2B/constellation-skills.git#constellation@<version>" --scope user
  claude plugin install constellation@constellation-skills --scope user
  ```

  Then run `/reload-plugins`. Say that the first command uninstalls the plugin
  for every repository on this machine until the third puts it back. Also say
  that every repository on this machine then runs the new release.

- **Claude Code at project or local scope**, for this repository or another:
  the pack moves to one install at user scope. First, once, the last two
  commands of the user-scope block above: on a machine with no user-scope
  install there is no marketplace to remove. When the add is refused, the
  pack README's "Installing again" says what to do. Then, only if the person
  confirms, for each `project` or `local` entry, in its `projectPath`, plugin
  first and then marketplace:

  ```bash
  claude plugin uninstall constellation@constellation-skills --scope <scope>
  claude plugin marketplace remove constellation-skills --scope <scope>
  ```

  Give the second command only for a scope whose settings file in that
  repository declares the marketplace: Claude Code refuses to remove it from
  a scope that does not. The pack README's "Installed for one repository:
  move it to user scope" has the same steps. In this repository, the removal
  at project scope edits the working copy of `.claude/settings.json`; the
  pull request of § 5 commits that change. It reads the plugin list again
  right before its commit, and removes the keys only when that read succeeds
  and shows no `project` or `local` entry of this pack for this repository: until the move is done, or
  when the list cannot be read, it keeps them.

- **The earlier plugin**, `working-with-constellation@constellation`, still
  installed: first its uninstall, as the pack README's "Upgrading from
  working-with-constellation" says, then the commands above.
- **Codex:**

  ```bash
  codex plugin marketplace remove constellation-skills
  codex plugin marketplace add https://github.com/Planet-B2B/constellation-skills.git --ref constellation@<version>
  codex plugin add constellation@constellation-skills
  ```

  Then start a new session. Say that this changes the pack in every repository
  the person opens with Codex on this machine.

- **Managed settings:** the organisation's admins own this install. Hand off to
  an admin with the new tag.
- **A cloud session:** the organisation's Owner changes the tag in the
  server-managed settings, or the person changes it in their claude.ai
  account. Never give an install command in a cloud session.

## 4. Check the install before the pin moves

Goal: write the new pin only when the copy installed here is the target
release.

Follow `references/pull-request.md` § 1. In short:

1. Build the candidate pin in a temporary folder: the tag's commit, and the
   `treeDigest` from the release's `manifest.json`.
2. Run this pack's `scripts/check-pin.mjs` with `--source` and `--installed`.
3. Go on only when `pin-valid`, `pin-release-tagged` and `install-matches-pin`
   pass.

When `install-matches-pin` fails, change nothing in the repository, and ask
once:

- a) Install the target release again, with the commands of § 3 for that
  tag, given here, then call `upgrade` again (recommended: the copy here is
  stale or mixed).
- b) Go back to the release the pin names, with the same commands for that
  tag. Offer this only when the pin names a release.
- c) Defer: the report says the install check failed, and the pin is
  unchanged.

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
  `.claude/settings.json`, left there by an older install made for one
  repository.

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
- **Pull request:** its link, or "already current, nothing changed", or why
  none opened.
- **Rollback:** the steps from `references/pull-request.md` § 3, when a pull
  request opened, or when the install check failed.
