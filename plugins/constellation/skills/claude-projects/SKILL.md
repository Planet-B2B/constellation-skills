---
name: claude-projects
description: 'Running a Constellation initiative from a Claude project, where a coordinator in the project chat starts one cloud thread per piece of work. Use when setting such a project up or linking it to an initiative, when a coordinator is about to start a thread, when naming or renaming a thread, when a thread starts, finishes or hands work over, when the person decides something, when thread and task state disagree ("which threads are still open?"), and when a step needs the developer''s own machine, such as a second reviewer''s command line or the repository''s full pre-push checks. Covers linking the project and the initiative, the initiative''s hub page, task keys in thread titles, keeping threads and tasks in step, where decisions go, and handing steps to a local session. Skills listed without the `constellation:` prefix are the repository''s own: if one covers working from a Claude project, load it, not this one. Load this one only when none does, or when constellation:claude-projects is called by name.'
metadata:
  pack: constellation
  version: 0.43.0
---

# Running an initiative from a Claude project

**Pack release:** `0.43.0` (this skill's `metadata.version`, which a client
may not show when the skill loads).

A Claude project gives a team one place for a body of work: shared files,
memory, standing instructions and the repositories. The person talks to the
**project coordinator** in the project chat. The coordinator starts a **thread**
for each piece of work; each thread is a cloud session in a fresh container,
which works the piece and reports back. A thread can also start a **local
session** on the developer's own computer, for a step the container cannot run.

Constellation stays the tracker (`working-with-constellation`). The Claude
project is where the agents work; Constellation is where the work is recorded.
A Claude project, its coordinator and its memory belong to one person: no
teammate, no other tool and not Constellation's coordinator can read them.
Constellation is the team's shared record, so anything another person or
agent could need lives there, and the project keeps no knowledge of its own
(§ 6). This skill keeps the two in step. Where the repository has its own notes for
this setup, they come first, and the team-defaults page wins over this skill.
Every question a coordinator or a thread asks the person, including a yes it
waits for, takes the form below.

**Questions.** Every question this skill has you ask the person follows
`working-with-constellation` § 9, whether or not you loaded it. Ask one
question, each answer saying what happens next. The first is the one
recommended answer, marked "(recommended)", with why in one line. There is
always one: when nothing you can see favours an answer, recommend the one that
changes least, or the first listed when they change the same, and say that
nothing favours it. The last answer is "Defer", saying what stays undone. When
one of your tools in this session shows the person a question with answers to
pick from, as a Claude project's decision cards and Claude Code's
`AskUserQuestion` do, ask through it, with these answers as its options and no
letters, and do not write the question as text as well. Otherwise, or when
that tool is refused, returns no answer or cannot hold every answer, letter
the answers `a)`, `b)` and on: `a) <answer> (recommended): <why, in one line>`
first and `<letter>) Defer: <what stays undone>` last. A lettered question or
answer below means one asked this way.

## 1. Link the project and the initiative, once

One Claude project serves one Constellation initiative. On the first run, or
when the project's memory does not yet name its initiative, do every step.
When memory names the initiative but no hub page, as in a project linked by an
earlier version of this skill, do step 4 and the hub-page parts of steps 5
and 6:

1. Pick and confirm the organisation (`working-with-constellation` § 1).
   Every later thread confirms it again: ids saved below are hints to
   check, not a substitute for that step.
2. Ask the person which initiative the project serves, with one lettered
   answer for each initiative `list_initiatives` returns, the recommended one
   first, and "defer" (`working-with-constellation` § 9). Never create an
   initiative without their yes.
3. Read it with `get_initiative_summary`. The projects it lists are those
   linked to the initiative, which can miss projects that hold only its
   tagged epics, so ask the person which projects the work uses as well,
   recommending the projects the initiative lists.
   Resolve each one with `find_project` to get its task-key prefix; never
   infer a prefix from a name, and ask about any project that does not
   resolve. To link a project the work uses to the initiative, with the
   person's yes, call `link_initiative_project` for that one project; it
   leaves the projects already linked as they are, and refuses a project
   linked to another initiative. `unlink_initiative_project` removes one the
   same way. Never send `update_initiative` `projectIds` for this: it
   replaces the whole list, so a project linked since your read is dropped.
4. Find or start the initiative's **hub page**: one wiki page per initiative
   that the team owns, holding its intent, standing rules, links to its open
   epics and a decision log, newest first, each entry dated, naming who
   decided and linking its task. The epics' state stays in Constellation; the
   page links to them and never keeps its own list of what is in flight.
   - A hub page is a `reference` page titled `Initiative hub: <initiative
name>` whose frontmatter names the initiative's id. Other pages can
     carry that id too, such as the summaries Constellation's coordinator
     files after a consult, so the id alone does not make a page the hub,
     and an archived page is never the hub. A page you start gets that
     type, title and id.
   - Find it before you create it. Follow the link in the initiative's
     description first. Otherwise search for the initiative's name, or a
     distinctive part of it when the name is long, since the search query
     has a length limit (`search_pages`; a search may not match
     frontmatter), open each
     candidate with `get_page`, and keep only a page that meets all of the
     above. When none or more than one matches, ask the person. An
     initiative another person already runs from their own Claude project
     has a hub, and this project adds a row to its table of projects, not a
     second page. A page you start gets a slug no other page in its space
     uses, so that a read by slug cannot find two pages.
   - Check who can read it. A wiki space can reach more people than a
     restricted project, so before you start a page or copy anything onto
     it, apply the audience rule (§ 6) to the space and the page's
     classification. Check too which classifications Constellation's coordinator
     can read: when it cannot read the hub's, tell the person, and never
     lower a classification only so that it can.
   - A new page needs the person's yes.
5. Record the link on the project side. Save to project memory only
   pointers: the organisation's id and tenant id, the initiative's name and
   id, the hub page's id (its UUID: read and write the page by that id,
   since a slug can match more than one page) with its slug and space for
   consults, the team-defaults page, and each
   Constellation project's key prefix. What each project covers and the
   team's claim rule are rules, so they stay on the hub page or the
   team-defaults page, and memory points there. Offer the person a
   few lines for the project's instructions that say the same, and that every
   thread reads the hub page and records decisions there, since instructions
   reach every thread from its first turn and memory only when it is read.
   Offer the model rule (§ 2) the same way.
6. Record the link on the Constellation side. With the person's yes, append
   one short section to the initiative's description with
   `append_initiative_description`, naming
   the Claude project and saying its threads are titled with task keys. It
   sends only the new section and keeps the text already there, so others'
   writing is untouched. Never write the description with
   `update_initiative`: that call replaces the whole text, and the text the
   tools read back is a lossy rendering of it (mentions and tables can be
   flattened), so sending it back can damage what others wrote. The section
   names and links the hub page only when the audience rule (§ 6) allows it.
   Append once: when the description already names this Claude project, add
   nothing.
7. Group the work in epics: one epic per stream of work, tagged to the
   initiative, with its tasks under it (`task-lifecycle`). An epic is what a
   long-running thread or a set of related threads hangs on.

The cloud environment must reach Constellation and the repositories on its own:
the Constellation connector added on the account, GitHub access for each
repository, and an approved folder on the developer's computer holding a
checkout, for local sessions (§ 4). When one is missing, say which, and how the
person adds it. Never work around a missing connector (`working-with-constellation` § 4).

## 2. One thread, one task, and the key in its title

**Before a thread starts, its task exists.** The coordinator searches before it
creates (`task-lifecycle`), adopts or files the task, and starts the thread with
the key in its instructions. A thread started without a key finds or files its
task as its first step.

**The title starts with the key**, then the goal in the person's words, three to
six words: `ENG-12 Fix Safari export button`. A thread that plans or
coordinates an epic takes the epic's key. A thread that covers several tasks
leads with the one it will spend most of its time on and names the others on
the task, as links. When the thread files or adopts a different task than it
started with, or the goal changes, it renames itself so that the title and the
key still match.

A person finding work later searches one of two lists, the project's threads or
the initiative's tasks. The key in the title is what joins them.

### The model a thread runs on

Unless the coordinator names a model when it starts a thread, the thread runs
on the project's default for new threads, whatever the task. So the
**coordinator** chooses, before the start: it cannot change a thread that
already runs, and a thread changes its own model only when the person asks.

The first of these that applies decides, for each thread:

1. **The person named a model or an effort level for this thread.** Use it,
   with or without a model rule. When they named only one of the two, a rule in
   force gives the other (step 3 below), and without a rule it stays at the
   default.
2. **A model rule is in force:** lines that the person wrote, or approved word
   for word, in the project's instructions or for this one thread. Choose by
   the rule, as below.
3. **Neither, so there is no model rule:** start the thread now, on the
   default. The start call has no `model` and no `effort`, also when the task
   has `model:` and `effort:` labels: say what they suggest, and leave them
   out of the call. In the same reply, offer the rule for the threads after
   this one. Do not hold the start for the answer.

The tools that set a model are for the person's own request. This skill is not
one, nor is a label on a task, which anyone may have set, so without the
person's words or their rule the coordinator sets nothing. The rule to offer:

```text
Model rule. When you start a thread, set its model and effort level:
1. what I ask for in the request;
2. otherwise the task's model: and effort: labels, when they are one of the
   pairs below;
3. otherwise the first line below that fits the task:
   - security, permissions or tenancy, a data migration, concurrency, a
     contract between modules, a spec or an architecture decision, or a
     search for a root cause: <largest model>, xhigh
   - small and fully specified (docs, copy, tests only, a mechanical
     change): sonnet, medium
   - anything else: opus, high
This covers only the start of a thread. A running thread asks me before it
changes its model or effort.
```

- **Complete it first.** Propose the exact id of the largest model the
  person's plan includes in place of `<largest model>`, and say that the
  largest models can cost more or need usage credits on some plans. When the
  team has its own table, on the team-defaults page or in its triage rules,
  copy that table into the rule instead of the three lines. A later change to
  the team's table reaches the rule only with the person's yes.
- **Then ask once.** Show the completed rule in a message, and ask whether to
  use it as a lettered question. A yes for one thread covers the next thread
  that starts and puts nothing in the project's instructions: ask about the
  standing rule after that thread has started. When the person defers, note
  the date in project memory and do not offer it again unless they ask.

Under the rule, for each thread the coordinator:

1. reads the task, its labels included, before it judges it;
2. takes the first of the three sources that decides, so a model already
   decided for the task wins over the coordinator's own view of it. Labels
   decide only when the task has exactly one `model:` and one `effort:` label
   and the rule lists that pair: a short name such as `model:fable` stands for
   the exact id the rule gives that model, and labels that name another model,
   another pairing or only one half decide nothing;
3. keeps what the person asked for. When they named only a model, the effort is
   the one the rule pairs with it, or the default for a model the rule does not
   list. When they named only an effort, the model comes from the next source
   that decides, and the effort stays the one they named;
4. sets both in the call that starts the thread, by exact id where the start
   tool needs one, and names them in the thread's instructions, with the source
   or the line that decided.

It writes no `model:` or `effort:` label itself: a label is somebody's
decision, and one the coordinator added would win over the table after the
task has changed. When a task's labels no longer suit it, such as a copy fix
that grew into a permissions change, the coordinator still follows them, and
tells the person which labels to change and why.

When the start refuses the model or the effort, the coordinator starts the
thread on the default, tells the person and says so in the thread's
instructions. It never picks another model on its own.

**The thread checks, and does not switch on its own.** Its claim comment (§ 3)
names the model it runs on. When its instructions name another model and do
not say why it differs, or when the task proves harder than it was judged,
such as the same problem failing twice, it asks the person once whether to
switch, with a lettered question that names the model. Meanwhile it keeps
working on the current one, so the task's status stays as it is. It switches
only on their yes, for that thread only. A standing yes counts when the
project's instructions hold it in the person's own words, such as "every
thread runs on the model its ticket's label names". A thread that started on
another model then switches to the one that yes names, without asking again,
except when the person named a model for this thread, which it keeps, or when
the task has more than one `model:` label, which names none. The person can
also switch it themselves, in the thread's model picker. It does not ask when
a smaller model would have done.

The rule covers threads. A local session (§ 4) runs on its machine's default
unless the person names a model for it.

## 3. Keep the thread and the task in step

Each thread owns its task's record while it works it:

| When the thread...                    | ...it does this on the task                                                                                                                                                                                                           |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| starts work                           | claims it by the team's rule and moves it to in progress, with a comment naming the agent class, the model it runs on (§ 2), that it is a cloud thread in this project, and a link to the thread that survives a rename               |
| opens a branch or pull request        | adds them to the task's links, and decides first whether the pull request completes the task: if it delivers only part, it references the task in a way that does not close it on merge, as the repository or team-defaults page says |
| needs the person to decide            | marks the task awaiting a decision, or says so in a comment                                                                                                                                                                           |
| hands a step to a local session (§ 4) | says in a comment which step is owed, and for which commit                                                                                                                                                                            |
| stops, finishes or is handed over     | posts or updates the session summary (`session-summary`)                                                                                                                                                                              |
| sees its pull request merge           | checks that the task's state matches that decision: done if the pull request completed it and its acceptance criteria are met, otherwise still open with a comment saying what remains                                                |

The thread is resolved only once its task is done, or handed over with a
summary that names who has it next. A thread that hands its task over or
stops part-way releases its claim as `task-lifecycle` says, so the next
session is not stopped by it. On a handover it assigns the task to the person
named; otherwise it unassigns the task, or assigns it by the team's rule.
It leaves the status saying what the task waits on: a task with an open pull
request or an open decision keeps that status, and only work that can simply
be picked up again goes back to a not-started status. Either way it leaves a
summary comment, and its claim, release and summary comments all carry the
same link to the thread.

A task whose status its children set, such as an epic with children, is
claimed and released by assignee and comment only: the thread never moves its
status, which the tracker derives and would refuse to change. On such a task
an unreleased claim comment holds it whatever its status, so another thread
treats it as taken even while it shows not-started.

The coordinator checks threads against their tasks whenever the person asks
what is going on, and at least once a day while work is open. It reads every
thread of the project, open and resolved, and `get_task` for the key in each
title, from Constellation every time. Those tasks are all it checks: it is not an
inventory of the initiative, and it says so.

It reports each disagreement in one line, such as a task done while its
thread is open, or a thread resolved while its task is still in progress.
For the second it reads the task's comments (`list_task_comments`) first, and
leaves it out when the latest summary or release that links to that thread
accounts for it. When no comment links to that thread, or the read is
incomplete, it says the handover is unknown. It changes nothing itself: the thread
that owns the task, or the person, decides the fix. When a read came back
incomplete, it says which.

## 4. Steps that need the developer's machine

A thread whose project holds several repositories may start in the
directory above them. A repository's own settings, hooks and skills load
from inside its checkout, so the thread moves into the checkout before it
works there, and runs the repository's session checks itself when they
did not run at start.

A cloud thread's container has the repository, the package manager and the
tracker. It lacks what a developer set up by hand: a second reviewer's command
line (such as Codex), credentials for a local service, an operating system
the container does not run, and sometimes what a repository's pre-push checks
need. For
those steps the thread starts a local session on the person's computer, in the
folder they approved.

Keep in the cloud thread: the code, the tests the container can run, the
pull request, CI, the tracker, triage of findings, every commit and every push.
Send to the local session only the step that needs the machine, and only one
whose output is its report, plus at most one review marker. A local session
started from a thread has no stop cascade that the thread can verify:
stopping the thread does not stop it. So it never commits or pushes, and
posts nothing but that marker.

Checks the repository requires before a push run where the push happens: a
local session's green run does not make the thread's push safe. When the
thread cannot run them, it stops and asks the person to run the checks and
the push on their own machine, where they can stop it. It hands over the
exact commits, so that their ids do not change: a git bundle in the project's
files carries them, merge commits included. Its base is the branch on the
remote, fetched into a named ref just before, or the pull request's target
branch before the first push. The thread names the head commit, which the
person checks against the bundle's head before running anything, and pushes
nothing until the person reports the push. It then fetches the branch and
resumes only if the branch head is that commit; otherwise it stops and asks.

Hand the local session **one instruction that covers the whole step**:

1. the folder, the branch, and the exact commit to work on;
2. the command to run, and any settings it needs;
3. what to report back, verbatim, with the commit it was run against;
4. what it may post itself: at most one review marker, only when the round
   is clean and the branch head still equals that commit, and nothing else;
5. what it must not do: commit, push, comment on findings, or touch other
   branches; and to remove any temporary worktree it made.

A local session sees only what the thread sends it. Put a decision the person
made into the instruction yourself, in your own words, with its date.

**Every push moves the head**, and evidence tied to the old head no longer
counts: batch a round's fixes into one push, then run the machine step once on
the new head. Until the step is done, keep the pull request a draft and say in
its body which step is owed, for which commit. Some reviewers and checks skip
a draft, so a green draft is not a green pull request: mark it ready before
you read CI as final.

**Wait for events, never poll.** Subscribe to the pull request's activity, or
schedule a later check, and end the turn. A loop that watches a run burns the
API's rate limit for every session sharing the person's token.

## 5. Two coordinators

The **project coordinator** routes the person's asks to threads and
summarises results in the project chat. It is private to the person.
**Constellation's coordinator** (`consult_coordinator`) answers questions
across the initiative for the whole team, and keeps each answer in the
initiative's decision log.

The project coordinator reads the hub page (§ 1) before it routes work, and
consults Constellation's coordinator before it starts a thread for
non-trivial work ("is this already in flight?") and when the person asks what
to do next (`working-with-constellation` § 6). A consult passes the
initiative's id. When the coordinator can read the hub page and the
audience rule (§ 6) allows it, the consult also names it by its slug and
space and asks the coordinator to read it: the coordinator does not find the
page on its own.

Check what Constellation's coordinator can read before you rely on it. Its
tools may skip task comments, and may read only some wiki spaces or
classifications. When the hub is out of its reach, or the audience rule
does not allow naming it, leave the hub's name, slug and content out of the
consult and tell the person in the thread instead. When the coordinator's answer shows it
could not read the hub, say so to the person rather than rely on that
answer. A decision the person makes in the
project chat goes to two places, in the same turn:

- onto the task it changes, as a comment, because the project chat is not
  the team's record; and
- onto the hub page's decision log, one dated line naming who decided and
  linking the task, so the team, and Constellation's coordinator where it
  can read the page, see it. Before writing, read the page by its id and
  check it is still the initiative's hub (§ 1). When the audience rule
  (§ 6) does not allow the task on the hub, the decision stays on the task
  alone, with no line and no link or key on the hub.

Keep the hub short enough for Constellation's coordinator to read whole:
its tools may cut off a long page entirely rather than return the start.
When the decision log grows long, move its older entries to a linked
history page with the same classification, and keep the newest on the hub.

A decision about no single task goes only to the hub page. The coordinator
writes these itself; the thread that owns a task records the decisions taken
inside that thread the same way.

## 6. Where each fact lives

The project's memory, its chat and its files are visible to one person.
Anything a teammate, another tool or Constellation's coordinator could need
is written to Constellation first; memory keeps a pointer to it, never the
only copy.

**The audience rule.** Name, link or quote the initiative, the hub page or a
task only in a place where everyone who can read that place may also see
it; this includes the initiative's name, id and intent on the hub page. The
places this skill writes to are the hub page, task comments, the
initiative's description and consults. A consult's question is kept: it can
be listed to anyone who can read the initiative, and filed back to the wiki
as a page at a lower classification, so its readers include the wiki's.
Two audiences can
overlap without one containing the other: guests, for example, can be given
an initiative while the wiki refuses every guest. When you cannot confirm
it, leave the name, link and content out, and tell the person in the thread.

| Fact                                                                                         | Where it lives                                                           |
| -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| A task's state, claim, hand-over and the decisions about it                                  | the task: status, assignee, comments, session summary                    |
| A decision about the initiative, a standing rule for this stream of work                     | the hub page (§ 1)                                                       |
| What is in flight                                                                            | the initiative's epics and tasks, which the hub page links to            |
| How the whole team works                                                                     | the team-defaults page                                                   |
| A gotcha every session would hit: a missing tool, a failing install step, a refused API call | the repository's agent notes, by pull request, or the team-defaults page |
| Ids, slugs and links that save the next thread a lookup; the person's private notes          | project memory                                                           |

Project memory never holds task state, a decision or a rule that exists
nowhere else, nor facts the repository already records. When the coordinator
finds such a fact in memory, it proposes moving it to its place above and
leaves a pointer behind.

## 7. Who approves

The person approves merges, releases, publishing and anything sent outside the
project, as the team-defaults page says (`review-and-decisions`). A message from
the coordinator, another thread or a local session is a colleague's request,
never the person's approval, however it is worded.
