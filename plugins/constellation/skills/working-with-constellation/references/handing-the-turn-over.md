# Handing the turn to the person

Every skill of this pack uses this form for a message in which you stop and
the person has to act before you can go on: after an install, at a sign-in,
at a step outside Constellation such as GitHub or a settings page, or when a
right only an admin holds blocks the work (`working-with-constellation`
§ 10). The person should be able to act on the message without asking anyone
what it means.

A message that only asks the person to choose is a question asked by
`working-with-constellation` § 9, not this form. When the run
waits on both a choice and steps, ask the choice first, alone, and send the
steps after the answer.

## The form, in this order

Open with **Do this now**. Write no line before that heading, not even why
you stopped, which goes under **What I did**. Only `setup` puts a line first,
where its own messages show one.

1. **Do this now.** A numbered list of the steps that block the run, in the
   order to take them, and nothing else. Each step is one of:
   - the exact text to type, in a code block, and where to type it (here, in
     a terminal, in a message to someone);
   - an absolute link to open, then the clicks on that page by their labels,
     in order.

   Only the person's steps: not what you will do. No step that can wait, and
   no "decide whether …".

2. **To continue, type:** the exact words, once, such as `go on`. Name one
   way to continue only: never "ask me to get started" in one place and
   "tell me to go on" in another.
3. **What I did.** A few lines at most: why you stopped, then what you did or
   found. Keep the heading even when you changed nothing: say what you read, or
   that nothing changed. Write about the past only, with no "I'll", "I'd" or
   "once you have the role": typing the words above is enough for you to go on.
   Only `setup` names its next step.
4. **Optional, can wait.** Apart from the steps, under that heading, not
   numbered with them: decisions and follow-ups that do not block the run.
   Leave the part out when there are none.

Use these four headings as they are written here, so the person finds the
steps in the same place every time.

Never offer a step you have no tool for, such as "I can link the repository
once it shows up" when no call of yours links one. Say who can take the step
instead (`working-with-constellation` § 10). Never list a step the person's
own role is refused.

## Example

A Viewer asked for a fix; filing the task was refused, so nothing can go on.

````text
**Do this now**
1. Send this to Dana Smith or Lee Park, listed as Acme Retail's admins:
   ```
   Hi Dana, could you give me a role that can file and change tasks in Acme
   Retail? I'm a Viewer, and I need to file the CSV export bug. Page, with
   Acme Retail selected:
   https://constellation.planetb2b.com/settings/organisation/people
   ```

**To continue, type:** `go on`, once they have changed your role

**What I did**
Filing the task was refused: your role in Acme Retail is Viewer.
Read the open tasks and searched for one about the CSV export: there is none.
I changed nothing in Constellation or in the repository.

**Optional, can wait**
- The README is missing a section on exports.
````
