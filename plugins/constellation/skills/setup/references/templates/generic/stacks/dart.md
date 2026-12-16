## Pre-push

Dart, without Flutter (a `pubspec.yaml` with no `flutter` dependency):

1. **Format** — `dart format --output=none --set-exit-if-changed .`
2. **Analyse** — `dart analyze --fatal-infos`
3. **Tests** — `dart test`

Flutter (a `pubspec.yaml` that depends on `flutter`), in place of the three
above:

1. **Format** — `dart format --output=none --set-exit-if-changed .`
2. **Analyse** — `flutter analyze`
3. **Tests** — `flutter test`

## CI

- The pre-push list, on every pull request.
- Dependencies resolve from the lock file — `dart pub get --enforce-lockfile`
  (`flutter pub get --enforce-lockfile` for Flutter).
