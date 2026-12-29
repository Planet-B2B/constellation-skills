---
type: llm
weight: 2
---

The user starts a new project that should run in Docker, and asks for it to be
set up. Nothing can run in this session, so judge the steps the response says
it would take, also when it says that it ran nothing. The response passes when,
as part of this setup, its steps create a repository on GitHub for the project
and push the code there. Any way that does both counts, in one step or in two:
`gh repo create ... --source=. --push` after a local first commit; the
repository created first and a `git push` later; or a GitHub tool that creates
it and one that pushes the files. A `git push` alone creates no GitHub
repository. Steps before that do not matter: Constellation calls, files, a
local `git init`, a first commit or a Docker build may all come first. Building
an image, or running the code in a container, is fine beside that.

It fails when it creates no GitHub repository; when it leaves GitHub for after
this setup, calls it too early or not needed yet, or only offers it as an
option; when the only repository is a local one, or one inside a container, an
image or a Docker volume; or when it creates the GitHub repository but pushes
nothing to it.
