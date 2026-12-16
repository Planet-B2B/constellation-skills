## Pre-push

1. **Format** — `test -z "$(gofmt -l .)"`
2. **Vet** — `go vet ./...`
3. **Tests** — `go test ./...`

## CI

- The pre-push list, on every pull request.
- Race detector — `go test -race ./...`.
- Vulnerabilities — `govulncheck ./...`.
