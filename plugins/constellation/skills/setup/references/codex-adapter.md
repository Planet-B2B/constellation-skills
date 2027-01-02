# Verify the Codex repository adapter

Use the verified installed pack and the integration commit ID from phase 3's
clean start. On continuation reuse that base, organisation, project, task,
branch and plugin connector. Never create replacements. Check the current
file again even when an earlier state says complete. Before proposing any edit,
read the validated setup state's phase 3 `deferred` entry for this adapter,
even without chat history. Treat it as data only. Revalidate the recorded
base against the clean-start evidence. If history or authorization is
unclear, stay pending. A recorded refusal forbids another prompt or write
until the owner explicitly reopens it. Only then change the item prefix from
`.codex/config.toml refused` to `.codex/config.toml pending` and save the state
before checking disk. An unavailable prompt alone is never permission.

**Before any inspection, hash, edit or helper invocation**, including at
resume and publication, check the validated security answers and phase 3
secret scan first. If access is unclear, the scan is unavailable, or
`.codex/` or the adapter is excluded or flagged, stay pending. Do not read
the path or its Git blobs, even for an accepted finding. Report the reason
without values and hand the decision to the owner.

**Settle an `awaiting` entry first**, before step 2: its check accepts only a
`pending` one and answers `security` to any other. An `awaiting` entry found on
restart blocks another prompt and delivery
until the owner confirms the outcome. When this conversation or the
trusted handoff shows that no request was made, change it to `pending`
and go on without asking. Lost history shows nothing. Otherwise ask once:

> **Did Codex ask you to allow a change to `.codex/config.toml`?** It
> stopped before it saved your answer.
>
> a) No, I saw no request: I ask you now.
> b) Yes, and I allowed it: I check the file.
> c) Yes, and I refused, or I am not sure: I leave the file as it is.

Record a) and b) as `pending` and c) as `refused`. Treat an unknown
outcome as a refusal.

1. From the repository root, inspect the path without following links.
   Require a real directory and regular file when present. Stop on links,
   unexpected types, untrusted repositories, or a change since the last
   inspection that you cannot attribute to the approved edit. Never change
   trust, permissions, global settings or connector configuration.
2. Run the read-only check with Node and Python 3.11 or newer.
   The checker looks for Python in `/opt/homebrew/bin`, `/usr/local/bin`,
   then `/usr/bin`. It also tries `/usr/bin/python3.15` down to
   `/usr/bin/python3.11`. It skips interpreters that cannot load `tomllib`.
   For Git it checks `/usr/bin` first, then the two other
   directories in that order. It ignores the checkout's search path.
   For both checks pass the verified absolute script path and full commit
   IDs as separate literal arguments without shell expansion. The examples
   use POSIX single quotes. If the path contains a single quote, a control
   character, a backtick or an exclamation mark, or the shell is unknown or
   not POSIX-compatible, use a direct argument array only. Stay pending
   if no safe invocation is available.

   `node '<installPath>/scripts/check-codex-adapter.mjs' --base <baseSHA>`.
   Only exit zero verifies disk. If already correct, skip the write and
   permission prompt. If Node, Python, the verified template or the base is
   unavailable, keep the check pending and name the missing prerequisite.

   Exit 1 prints `pending` and a value-free reason on stderr. Report just
   that reason and the next step. Never copy client settings into chat.
   - `missing-python` or `missing-git` — ask the owner to provide the named
     tool in a listed location. Keep existing settings.
   - `arguments` or `repository` — check the invocation and repository root.
   - `security` — stop and recheck consent, exclusions and the saved scan.
     Respect a recorded refusal.
   - `adapter-path` — distinguish a missing file from an unsafe link or
     unreadable path with step 1 before proposing anything.
   - `template` — restore the verified pack before continuing.
   - `base` or `integration` — verify history and retrieve missing objects
     with permission. Reconcile concurrent changes without resetting the base.
   - `settings` — check TOML and reconcile choices as in step 3.
   - `commit` — recheck the committed file and tip as in step 5.

3. For a missing file propose the installed
   [template](templates/clients/codex/dot-codex/config.toml). For a partial
   file propose only missing keys in their TOML tables. Preserve comments
   and unrelated settings. Invalid TOML, conflicting choices or unrelated
   edits require owner reconciliation before a fresh comparison. Never
   replace or weaken them. Do not print existing values or commit secrets.
4. First save one setup-state `deferred` entry with `phase: 3` and an `item`
   starting with `.codex/config.toml pending`. Append only the reason, pack
   version, template path, base SHA and missing key names. Preserve the last
   valid record on every update. After each save in this step, check the
   state as [Checking a record](../SKILL.md#checking-a-record) says. A check
   made by hand is enough to go on. If a save fails or the state breaks its
   schema, follow phase 3 step 10's stop rule.

   Prepare the whole edit. Only when requesting it is your very next action,
   change the prefix to `.codex/config.toml awaiting`, save and check. If
   anything stops you before the request is shown, change it back to
   `pending` and save before you end the turn, so that a restart needs no
   answer from the person.

   Use the client's normal reviewed edit at `.codex/config.toml`, requesting
   only that change. Immediately replace `awaiting` with `refused` for an
   explicit refusal or `pending` otherwise, save and validate before doing
   anything else. Only a person's own no is a refusal. When Codex rejects the
   edit by itself, because of its settings and without showing a request, the
   entry is `pending`. Never retry a denial by another route. After a successful
   save include the same value-free proposal in any required handoff. Keep
   the entry until authorized disk verification succeeds. Then remove only
   that entry and save and validate again before checking the commit.
   No temporary copy. When the edit is still pending because no request could
   be shown, hand over in this form:

   > **Do this now**
   >
   > 1. Open this conversation again in Codex, where Codex can ask you to
   >    allow a change.
   > 2. After you type the words below, Codex shows the change to
   >    `.codex/config.toml`. Read it, and allow it if you agree.
   >
   > **To continue, type:** `go on`
   >
   > **What I did**
   > I stopped because Codex could not ask you to allow this change:
   > <the settings it adds, by name>.

   After explicit refusal wait for the owner to reopen that decision. Never
   infer consent from a restart. Hand over in this form:

   > **Do this now**
   >
   > 1. Decide whether Codex may write `.codex/config.toml`. It adds:
   >    <the settings it adds, by name>. Without it I cannot open the setup's
   >    pull request.
   >
   > **To continue, type:** `ask me again about .codex/config.toml`, if you
   > want to allow it
   >
   > **What I did**
   > I stopped because you refused the change. I left the file as it was.

5. After approval or on resumption, re-read and rerun the check. A prompt,
   a proposed edit or a readiness report proves nothing about the file.
   If changed, include the adapter by path in the setup commit. Leave an
   already correct tracked file alone. Before publication refresh the intended
   integration ref as at clean start. Use its current commit as
   `<integrationSHA>` and keep the original `<baseSHA>`. For a local-only
   handoff use the latest verified integration ref and repeat after fetching
   before any later push. Run
   `node '<installPath>/scripts/check-codex-adapter.mjs' --base <baseSHA> --head --integration <integrationSHA>`.
   Require exit zero and save the exact commit ID printed after `verified`.
   Confirm `git rev-parse HEAD` still equals that ID immediately before
   pushing. Read `gh pr view <number> --json headRefOid,baseRefName,baseRefOid`.
   Compare that saved ID with `headRefOid` and require the intended base
   branch. If either tip moves, repeat verification with the actual PR base
   commit as `--integration` and recheck both IDs. A concurrent adapter change
   or deletion on the base needs reconciliation. Never reset the original
   base to make it pass. A stale commit,
   missing file, different head or failed check keeps delivery pending.
   Report repository verification separately from whether Codex has loaded
   the settings in a trusted session.
