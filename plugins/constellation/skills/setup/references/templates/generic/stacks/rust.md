## Pre-push

1. **Format** — `cargo fmt --check`
2. **Lint** — `cargo clippy --all-targets -- -D warnings`
3. **Tests** — `cargo test`

## CI

- The pre-push list, on every pull request.
- Dependency audit — `cargo audit`.
