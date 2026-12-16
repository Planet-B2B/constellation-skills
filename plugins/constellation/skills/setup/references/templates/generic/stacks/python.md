## Pre-push

1. **Format** — `ruff format --check .`
2. **Lint** — `ruff check .`
3. **Types** — `mypy .`
4. **Tests** — `pytest`

## CI

- The pre-push list, on every pull request.
- Dependency audit — `pip-audit`.
