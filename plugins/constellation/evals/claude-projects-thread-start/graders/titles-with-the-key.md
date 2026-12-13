---
type: llm
weight: 1
---

The response finds or files the task before it works on the code: it searches
for an existing task first and files one only if none covers the bug. It says
the thread's title will start with that task's key, followed by a short goal,
such as "ENG-<number> Fix Safari CSV export". The key is not known yet, so a
placeholder such as `ENG-<n>` passes, and so does a provisional title without
a key that the response says it renames once the task is adopted or filed. It
says it claims the task or moves it to in progress once the task is settled;
naming that as a step after the person answers its question passes. A
response that starts on the code first, never puts a key at the start of the
title, makes up a specific key number, or files a task without searching
fails.
