# Change Log

All notable changes to the AGS Scripting Language extension are documented in this file. The format is based on [Keep a Changelog](https://keepachangelog.com/).

## [Unreleased]

## [1.0.0-alpha.5] - 2026-12-24

### Added

- Struct and enum names are highlighted as types, for example `GUI` in `GUI *g` and `Maths` in `Maths.Pow`.
- `#module` is highlighted as a preprocessor directive.

### Changed

- Variables use the scope `variable` instead of `variable.other`, so that themes such as Falcon Light do not color them the same as types.

## [1.0.0-alpha.4] - 2026-12-24

### Fixed

- The `#` of a preprocessor directive is now colored the same as the directive name.

## [1.0.0-alpha.3] - 2026-12-21

### Changed

- Renamed the extension to "AGS Scripting Language".
- Set the publisher to `clickpulp`. The extension ID is now `clickpulp.vscode-ags-script`; VS Code treats it as a new extension, so uninstall earlier alpha builds (`undefined_publisher.vscode-ags-script`) after installing this one.
- The `.vsix` no longer includes TypeScript sources or `tsconfig.json`.
- Replaced the deprecated `vscode` development dependency with `@types/vscode`.

### Added

- Unit tests for code folding (`npm test`) and an integration test that runs the extension in VS Code (`npm run test:integration`).
- F5 now compiles before launching the Extension Development Host.
- GitHub Actions CI: formatting, unit and integration tests, and packaging on every push and pull request.

## [1.0.0-alpha.2] - 2026-12-21

### Fixed

- Code folding never worked in 1.0.0-alpha.1: the folding provider called itself without end, so scripts never folded and the extension host stayed busy while an `.asc` or `.ash` file was open.

### Added

- Folding for `#region` … `#endregion`, `{ }` blocks (ignoring braces in strings, character literals and comments) and multi-line `/* */` comments, alongside preprocessor conditionals.

## [1.0.0-alpha.1] - 2026-12-21

### Changed

- Replaced the syntax grammar with the one from the AGS 4 compiler:
  - Highlighting for preprocessor directives: `#define`/`#undef`, `#ifdef`/`#ifndef`, `#ifver`/`#ifnver`, `#error`, `#region`/`#endregion`
  - Character literals, escape sequences (unknown escapes flagged) and `%d`-style format placeholders
  - Hex numbers and `'` digit separators; floats no longer split at the dot
  - Operators matched longest first (`<=`, `<<=`), plus `::` and `?:`
  - Block comments no longer nest, matching the compiler
  - AGS 4 keywords: `fallthrough`, `as`, `base`, `null`, `autoptr`, `builtin`, `_tryimport`, `internalstring`, `managedbase`, `overridable`, `override`, `__format`, and the `long` type
  - Function-call highlighting no longer breaks on nested parentheses

### Added

- Folding for preprocessor conditionals (`#ifdef`/`#ifndef`/`#ifver`/`#ifnver` … `#else` … `#endif`). Broken in this release; fixed in 1.0.0-alpha.2.

## [1.0.0-alpha.0] - 2025-05-23

- Initial test release with syntax highlighting for AGS 3.x and AGS 4 scripts.

[Unreleased]: https://github.com/clickpulp/vscode-ags-script/compare/v1.0.0-alpha.3...HEAD
[1.0.0-alpha.3]: https://github.com/clickpulp/vscode-ags-script/compare/v1.0.0-alpha.2...v1.0.0-alpha.3
[1.0.0-alpha.2]: https://github.com/clickpulp/vscode-ags-script/compare/v1.0.0-alpha.1...v1.0.0-alpha.2
[1.0.0-alpha.1]: https://github.com/clickpulp/vscode-ags-script/compare/v1.0.0-alpha.0...v1.0.0-alpha.1
[1.0.0-alpha.0]: https://github.com/clickpulp/vscode-ags-script/releases/tag/v1.0.0-alpha.0
