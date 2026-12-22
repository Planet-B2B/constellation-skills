# The audit

The audit shows how well one Constellation project is used, and what to fix.
It looks at the project's docs, knowledge base, tasks, initiatives and pull
requests, and turns each gap into a proposed ticket.

**What it writes.** Only the tickets the person agrees to. It writes nothing to
the repository, and it changes no task, page or setting in Constellation.

**Scope.**

- One project: the one § 1 of `SKILL.md` settled.
- One organisation: pass its id on every call (`working-with-constellation`
  § 1).
- A window of the last 30 days, unless the person names another. Say which
  window you used.

## 1. The checks

Every check ends as one of:

- `pass`;
- `gap`, with its evidence: keys, ids, numbers, links, and a count when the
  list is long;
- `unknown`, with why: a read failed, a tool is missing, or there is no shell.
  Never write `pass` for a check you could not run.

The team-defaults page wins where it sets another rule (`working-with-constellation`
§ 3). For example, a team that does not estimate, or that runs no
initiatives. A check that page switches off is `pass`, with the page's rule as
its evidence.

| #   | Area           | Check                                                                         | `gap` when                                                                              |
| --- | -------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 1   | Docs           | `AGENTS.md` has the Constellation section, with the installed release's lines | the section is missing, or lacks the lines the section template carries                 |
| 2   | Docs           | The pin `.constellation/skill-pack.json`                                      | it is missing, invalid, or names another release than the installed one                 |
| 3   | Knowledge base | A team-defaults page, found as `working-with-constellation` § 3 says          | none is found                                                                           |
| 4   | Knowledge base | `query_knowledge_base` answers, and a page in it changed in the window        | the knowledge base is empty, or a read of pages by change date shows none in the window |
| 5   | Tasks          | Tasks in progress                                                             | a read of the task's last change shows none for 14 days                                 |
| 6   | Tasks          | Open tasks have an estimate on the project's scale (`task-lifecycle` § 8)     | the project reports a scale and an open task, not an epic, has no estimate              |
| 7   | Tasks          | Done tasks carry a session summary (`session-summary`)                        | a task done in the window (up to 20 read) has no comment headed `## Session summary`    |
| 8   | Initiatives    | The project's epics are tagged to an initiative (`task-lifecycle` § 8)        | an open epic has none                                                                   |
| 9   | Pull requests  | Pull requests merged in the window name their task                            | a title of this project's names no task key, bracketed as `[KEY-N]`                     |
| 10  | Pull requests  | A merged pull request's task is done                                          | the task it names is still open                                                         |

How to read each:

- **1 and 2:** from the files § 1 of `SKILL.md` read. Compare check 1 with the
  applicable guidance in **Rendering the section for comparison and merge**
  in `references/pull-request.md`. Ignore excluded blocks. A missing template
  or unknown client set makes the comparison `unknown`.
- **3:** the pin's `teamDefaults` first, then a search for a page titled
  **Team defaults**.
- **4:** one `query_knowledge_base` question about the project's own work
  shows it answers. Its cited pages are chosen by relevance, not by date: a
  cited page changed in the window makes the check `pass`, but old citations
  prove nothing about the rest. Then read the pages by change date, with a
  read that lists them so. When none does, the check is `unknown` for the
  window, with that reason.
- **5 to 8:** `list_tasks` for the project with `parentTaskId: "all"`,
  following its `cursor` to the last page. Its rows give the key, status,
  assignee and estimate, but no change date and no initiative. `get_task`
  gives `Resolved at` and its `Comments` line, but no change date and no
  initiative either. Read `get_task` only for the candidates a check names.
  - Check 5: the tasks in progress. A comment in the last 14 days, from the
    `Comments` line of `get_task`, shows the task is active. An older comment
    does not show it is stale: the task may have changed since without one.
    Report a `gap` only from a read that shows the task's last change. Any
    other task leaves the check `unknown`, with that reason.
  - Check 6: read the scale first with `get_project_overview`; the rows give
    the estimates.
  - Check 7: the done tasks (`status` filter), each read with `get_task` for
    its `Resolved at` date, then `list_task_comments` with `limit: 100` for the
    ones resolved in the window, up to 20 tasks. A done task with no
    `Resolved at` is left out, and the report counts it. When the comments
    read are fewer than the `total` it reports and none is the summary, that
    task is `unknown`, not a gap.
  - Check 8: `list_tasks` with `issueType: "EPIC"` for the open epics. An
    epic's initiative is not in the rows or in `get_task`: take it from a read
    that shows it. When none does, the check is `unknown`, with that reason.
    Never report an epic as having no initiative because no read showed one.
- **9 and 10:** in a shell with `gh`,
  `gh pr list --state merged --search "merged:>=<window start>" --limit 100 --json number,title,url,mergedAt`.
  Without `gh`, use the GitHub connector's read of the same. With neither,
  both checks are `unknown`. For check 10, read each named task with
  `get_task`. When the list returns exactly 100, it may be cut short: treat it
  as a sample.
  - **Which pull requests are this project's.** A title that names this
    project's key is this project's. A title that names another project's
    key is that project's: leave it out of both checks. When titles name
    other projects' keys, the repository serves several projects, and a
    title with no key cannot be placed: count it as `unknown` for check 9,
    not as a gap.

A check that would need more than 100 reads stops at 100. Report the count
read, and say that it is a sample.

## 2. Gaps become proposed tickets

Each check with a `gap` becomes one proposed ticket, not one per item. The
items are the ticket's evidence.

- **Fixed by this upgrade.** Checks 1 and 2 are not ticketed on a run where
  a pull request will open (`SKILL.md` § 1 says when). List them as "fixed by
  this upgrade".
- **Search first** (`task-lifecycle` § 1). Run `search_tasks` with two to six
  words from the check, in more than one phrasing. When a hit already covers
  the gap, list that ticket as "existing" and propose no new one.
- **What a new ticket holds.**
  - Title: what to fix, for example "Name the task key in every pull request
    title".
  - Description: the check, the rule it measures against, the evidence, and
    acceptance criteria that make the check `pass`.
  - Where: filed in the project audited.
- **The estimate.** On the project's own scale, read with
  `get_project_overview` (`task-lifecycle` § 8). When the scale is unknown,
  leave the estimate empty, and say so in the list.
- **The upgrade's own task.** Only when a pull request will open (`SKILL.md`
  § 1), the list's first entry is a task for the upgrade itself, for example
  "Upgrade this repository's Constellation setup to <version>". It is
  searched for like the rest, and an existing one is listed as existing. The
  pull request names its key, new or existing. On "audit only", and when
  nothing will change, propose none.

## 3. Ask once, then file

Show the list. Each entry gives:

- the check;
- the evidence, in one or two lines;
- new or existing;
- the title;
- the estimate.

Then ask one lettered question (`working-with-constellation` § 9), for
example:

```text
The audit found 3 gaps: 2 new tickets to file, 1 already covered by ENG-40.
a) File the 2 new tickets in ENG (recommended: each gap then has an owner).
b) File only the ones you name.
c) Defer: I file nothing, and the list stays in the report.
```

Then:

- **a):** file each with `create_task`, as `task-lifecycle` § 2 says.
- **b):** file only the entries the person named.
- **c):** file nothing.
- **A duplicate refusal:** follow `task-lifecycle` § 1. A candidate that covers
  the gap becomes "existing".

**When every check passes**, say so in one line ("no gaps found"), and file
nothing. There is nothing to ask.

## 4. What the audit reports

One line per check: its number, its result and its evidence. Then one line per
gap with its ticket:

- the key filed;
- the existing key;
- or "proposed, deferred", with the title.
