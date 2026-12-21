import * as vscode from "vscode"

export const activate = (context: vscode.ExtensionContext) => {
  const agsScriptProvider = vscode.languages.registerFoldingRangeProvider(
    "agsscript",
    {
      provideFoldingRanges: async (document) => {
        const ranges: vscode.FoldingRange[] = []
        const stack: { start: number; elseLine?: number }[] = []

        for (let i = 0; i < document.lineCount; i++) {
          const line = document.lineAt(i).text.trim()
          if (/^#ifn?[a-z]+\b/.test(line)) {
            stack.push({ start: i })
          } else if (/^#else\b/.test(line) && stack.length > 0) {
            const current = stack[stack.length - 1]
            if (current.elseLine === undefined) {
              // Fold #if ... #else
              ranges.push(new vscode.FoldingRange(current.start, i - 1))
              current.elseLine = i
            }
          } else if (/^#endif\b/.test(line) && stack.length > 0) {
            const current = stack.pop()!
            if (current.elseLine !== undefined) {
              // Fold #else ... #endif
              ranges.push(new vscode.FoldingRange(current.elseLine, i))
            } else {
              // Fold #if ... #endif (no #else)
              ranges.push(new vscode.FoldingRange(current.start, i))
            }
          }

          // Support for folding markers from language-configuration.json
          // #region ... #endregion
          // if (/^#region\b/.test(line)) {
          //   stack.push({ start: i, elseLine: -2 }) // use elseLine as a marker for region
          // } else if (/^#endregion\b/.test(line)) {
          //   // Find the last #region in the stack
          //   for (let j = stack.length - 1; j >= 0; j--) {
          //     if (stack[j].elseLine === -2) {
          //       const region = stack.splice(j, 1)[0]
          //       ranges.push(new vscode.FoldingRange(region.start, i))
          //       break
          //     }
          //   }
          // }
        }

        // Get default folding ranges (e.g., from language-configuration.json)
        const defaultRanges = await vscode.commands.executeCommand<
          vscode.FoldingRange[]
        >("vscode.executeFoldingRangeProvider", document.uri)

        // Merge and deduplicate ranges
        const allRanges = [...ranges]

        if (defaultRanges) {
          for (const r of defaultRanges) {
            if (
              !allRanges.some((x) => x.start === r.start && x.end === r.end)
            ) {
              allRanges.push(r)
            }
          }
        }

        console.log("Folding ranges:", ranges)
        console.log("all Folding ranges:", allRanges)

        return allRanges
      }
    }
  )

  context.subscriptions.push(agsScriptProvider)
}

export const deactivate = () => {}
