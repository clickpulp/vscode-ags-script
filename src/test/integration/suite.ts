import * as assert from "assert"
import * as vscode from "vscode"

const TIMEOUT_MS = 10000

const withTimeout = <T>(promise: Thenable<T>, what: string): Promise<T> =>
  Promise.race([
    Promise.resolve(promise),
    new Promise<T>((_, reject) =>
      setTimeout(
        () => reject(new Error(`${what} did not finish in ${TIMEOUT_MS} ms`)),
        TIMEOUT_MS
      )
    )
  ])

// Runs inside VS Code's extension host. A rejected promise fails the run.
export const run = async () => {
  const extension = vscode.extensions.all.find(
    (e) => e.packageJSON.name === "vscode-ags-script"
  )
  assert.ok(extension, "extension is not loaded")
  await extension.activate()

  const document = await vscode.workspace.openTextDocument({
    language: "agsscript",
    content: [
      "#ifdef DEBUG",
      "int a;",
      "#else",
      "int b;",
      "#endif",
      "function f() {",
      "  int c;",
      "}"
    ].join("\n")
  })
  await vscode.window.showTextDocument(document)

  // Guards against the provider re-invoking itself (shipped in 1.0.0-alpha.1),
  // which made this command never return.
  const ranges = await withTimeout(
    vscode.commands.executeCommand<vscode.FoldingRange[]>(
      "vscode.executeFoldingRangeProvider",
      document.uri
    ),
    "vscode.executeFoldingRangeProvider"
  )

  const actual = ranges
    .map((r) => [r.start, r.end])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1])
  assert.deepStrictEqual(actual, [
    [0, 1],
    [2, 4],
    [5, 6]
  ])
  console.log("Integration tests passed")
}
