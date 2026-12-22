Use only tools the repository declares in a lockfile or configuration such
as `pyproject.toml`, `tox.ini` or a requirements file. Check each tool behind
a wrapper too. A local installation alone does not qualify. For example, if
only pytest is declared, omit Ruff, mypy and pip-audit from both lists.
Apply the [test safety and toolchain rules](README.md) before keeping pytest.

## Pre-push

1. **Format** — `ruff format --check .`
2. **Lint** — `ruff check .`
3. **Types** — `mypy .`
4. **Tests** — `pytest`

## CI

- The pre-push list, on every pull request.
- Dependency audit — `pip-audit`.
