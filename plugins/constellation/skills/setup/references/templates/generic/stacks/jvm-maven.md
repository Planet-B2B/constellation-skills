## Pre-push

1. **Build and unit tests** — `mvn -q verify`

## CI

- `mvn verify`, on every pull request.
- Dependency audit — the OWASP dependency-check plugin, or the team's existing scanner.
