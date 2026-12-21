import * as vscode from "vscode"
import { computeFolds } from "./folding"

const KINDS = {
  comment: vscode.FoldingRangeKind.Comment,
  region: vscode.FoldingRangeKind.Region
}

export const activate = (context: vscode.ExtensionContext) => {
  const foldingProvider = vscode.languages.registerFoldingRangeProvider(
    "agsscript",
    {
      provideFoldingRanges: (document) => {
        const lines: string[] = []
        for (let i = 0; i < document.lineCount; i++) {
          lines.push(document.lineAt(i).text)
        }

        return computeFolds(lines).map(
          (fold) =>
            new vscode.FoldingRange(
              fold.start,
              fold.end,
              fold.kind && KINDS[fold.kind]
            )
        )
      }
    }
  )

  context.subscriptions.push(foldingProvider)
}

export const deactivate = () => {}
