## Pre-push

1. **Format** — `npm run format:check` (or `npx prettier --check .`)
2. **Lint** — `npm run lint`
3. **Types** — `npm run typecheck` (or `npx tsc --noEmit`)
4. **Tests** — `npm test`

## CI

- The pre-push list, on every pull request.
- Dependency audit — `npm audit --omit=dev --audit-level=high`.
- Build — `npm run build`.
