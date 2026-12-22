# Adventure Game Studio (AGS) scripting language support

Visual Studio Code extension for editing [Adventure Game Studio](https://www.adventuregamestudio.co.uk/) scripts: `.asc` script files and `.ash` headers. Supports AGS 3.x and AGS 4 syntax.

## Features

### Syntax highlighting

The grammar is synced from the AGS 4 compiler, so it follows the language the compiler accepts:

* Keywords, built-in types and modifiers, including AGS 4 additions such as `fallthrough`, `as`, `override` and `long`
* Preprocessor directives: `#define`/`#undef` with the macro name, `#ifdef`/`#ifndef`, `#ifver`/`#ifnver` with the version, `#error` and its message, `#region`/`#endregion`
* Strings and character literals with escape sequences (unknown escapes are flagged), and `%d`-style format placeholders inside strings
* Decimal, hex and float numbers, including `'` digit separators (`1'000'000`)
* Function calls, including `Type::function` calls

### Code folding

* `#ifdef`/`#ifndef`/`#ifver`/`#ifnver` … `#else` … `#endif`
* `#region` … `#endregion`
* `{ }` blocks
* Multi-line `/* */` comments

### Editing

Comment toggling (`//` and `/* */`), bracket matching, and auto-closing of brackets and quotes.

## Installation

The extension is not on the Marketplace yet. To install it:

1. Download the `.vsix` file from the latest [release](https://github.com/clickpulp/vscode-ags-script/releases).
2. In VS Code, open the Extensions view, open the `...` menu and choose **Install from VSIX...**.

### Using it alongside the AGS Editor

When editing scripts in VS Code while your game is open in the AGS Editor, go to **File > Preferences** in the AGS Editor and, under **Script editor**, select **Always reload file**, so the editor picks up changes made in VS Code.

## Requirements

VS Code 1.100 or later.

## Extension Settings

None.

## Known Issues

* No icon in extension
* Name should be "AGS Scripting Language"
* When saving the game in the AGS Editor, any changes in `Game.agf` get reverted because it doesn't reload the file.

Report issues or suggestions in [this repository](https://github.com/clickpulp/vscode-ags-script/issues) or the [AGS Forums thread](https://www.adventuregamestudio.co.uk/forums/modules-plugins-tools/tool-ags-script-extension-for-visual-studio-code-1-0-0-alpha-0).

## Development

```sh
npm install
npm run compile           # build src/ into out/
npm test                  # unit tests
npm run test:integration  # runs the extension in a downloaded copy of VS Code
```

Press F5 in VS Code to launch an Extension Development Host with the extension loaded (compile first).

## Release Notes

See [CHANGELOG.md](CHANGELOG.md).
