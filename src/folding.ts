export type FoldKind = "comment" | "region"

export interface Fold {
  start: number
  end: number
  kind?: FoldKind
}

const IF_DIRECTIVE = /^#\s*if(n?def|n?ver)\b/
const ELSE_DIRECTIVE = /^#\s*else\b/
const ENDIF_DIRECTIVE = /^#\s*endif\b/
const REGION_START = /^#\s*region\b/
const REGION_END = /^#\s*endregion\b/

/**
 * Computes folding ranges for AGS Script source.
 *
 * Registering a FoldingRangeProvider turns off VS Code's built-in indentation
 * folding for the language, so this covers everything that should fold:
 * preprocessor conditionals, #region blocks, { } blocks and multi-line
 * block comments. It never asks VS Code for other providers' ranges, since
 * that would invoke this provider again.
 */
export const computeFolds = (lines: readonly string[]): Fold[] => {
  const folds: Fold[] = []
  const conditionals: { start: number; elseLine?: number }[] = []
  const regions: number[] = []
  const braces: number[] = []
  let commentStart = -1 // line where the open block comment began

  const add = (start: number, end: number, kind?: FoldKind) => {
    if (end > start) {
      folds.push(kind ? { start, end, kind } : { start, end })
    }
  }

  for (let i = 0; i < lines.length; i++) {
    const text = lines[i]
    const trimmed = text.trim()

    if (commentStart < 0 && trimmed.startsWith("#")) {
      if (IF_DIRECTIVE.test(trimmed)) {
        conditionals.push({ start: i })
      } else if (ELSE_DIRECTIVE.test(trimmed) && conditionals.length > 0) {
        const current = conditionals[conditionals.length - 1]
        if (current.elseLine === undefined) {
          add(current.start, i - 1)
          current.elseLine = i
        }
      } else if (ENDIF_DIRECTIVE.test(trimmed) && conditionals.length > 0) {
        const current = conditionals.pop()!
        add(current.elseLine ?? current.start, i)
      } else if (REGION_START.test(trimmed)) {
        regions.push(i)
      } else if (REGION_END.test(trimmed) && regions.length > 0) {
        add(regions.pop()!, i, "region")
      }
      continue
    }

    // Scan for braces, skipping strings, char literals and comments.
    for (let c = 0; c < text.length; c++) {
      const ch = text[c]
      const next = text[c + 1]

      if (commentStart >= 0) {
        if (ch === "*" && next === "/") {
          add(commentStart, i, "comment")
          commentStart = -1
          c++
        }
        continue
      }

      if (ch === "/" && next === "/") {
        break
      } else if (ch === "/" && next === "*") {
        commentStart = i
        c++
      } else if (ch === '"' || ch === "'") {
        // A quote right after a word character is a digit separator
        // (1'000, 0xFF'FF), not the start of a char literal.
        if (ch === "'" && c > 0 && /\w/.test(text[c - 1])) {
          continue
        }
        // Skip to the closing quote; strings end at the end of the line.
        for (c++; c < text.length && text[c] !== ch; c++) {
          if (text[c] === "\\") {
            c++
          }
        }
      } else if (ch === "{") {
        braces.push(i)
      } else if (ch === "}" && braces.length > 0) {
        // Keep the closing brace's line visible.
        add(braces.pop()!, i - 1)
      }
    }
  }

  return folds
}
