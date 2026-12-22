Use the repository's existing layout and lint rules. The usual layout is
`test/**/*_test.dart`, using `package:test` for Dart and `flutter_test` for
Flutter. Read `analysis_options.yaml` and its includes for enabled lints.
Keep the team's severity settings and do not add a lint package.

Keep the repository's existing analyzer command, including `--fatal-infos`
or `--no-fatal-infos`. Use the fallback commands below only when no analyzer
command is defined. Both allow informational diagnostics.

## Pre-push

Dart, without Flutter (a `pubspec.yaml` with no `flutter` dependency):

1. **Format** — `dart format --output=none --set-exit-if-changed .`
2. **Analyse** — `dart analyze`
3. **Tests** — `dart test`

Flutter (a `pubspec.yaml` that depends on `flutter`), in place of the three
above:

1. **Format** — `dart format --output=none --set-exit-if-changed .`
2. **Analyse** — `flutter analyze --no-fatal-infos`
3. **Tests** — `flutter test`

## CI

- The pre-push list, on every pull request.
- Dependencies resolve from the lock file — `dart pub get --enforce-lockfile`
  (`flutter pub get --enforce-lockfile` for Flutter).
