import { test } from "node:test"
import * as assert from "node:assert/strict"
import { computeFolds, Fold } from "../folding"

// Lines are 1-based in the expectations below to match what an editor shows.
const folds = (source: string): [number, number, string?][] =>
  computeFolds(source.split("\n")).map((f: Fold) =>
    f.kind ? [f.start + 1, f.end + 1, f.kind] : [f.start + 1, f.end + 1]
  )

const sorted = <T extends [number, number, string?]>(list: T[]) =>
  [...list].sort((a, b) => a[0] - b[0] || a[1] - b[1])

test("folds #ifdef without #else up to #endif", () => {
  assert.deepEqual(folds("#ifdef DEBUG\nint a;\n#endif"), [[1, 3]])
})

test("folds both halves of #ifdef ... #else ... #endif", () => {
  assert.deepEqual(sorted(folds("#ifndef X\nint a;\n#else\nint b;\n#endif")), [
    [1, 2],
    [3, 5]
  ])
})

test("folds #ifver and #ifnver", () => {
  assert.deepEqual(
    sorted(folds("#ifver 3.6\nint a;\n#endif\n#ifnver 4.0\nint b;\n#endif")),
    [
      [1, 3],
      [4, 6]
    ]
  )
})

test("folds nested preprocessor conditionals", () => {
  assert.deepEqual(
    sorted(folds("#ifdef A\n#ifdef B\nint b;\n#endif\n#endif")),
    [
      [1, 5],
      [2, 4]
    ]
  )
})

test("folds #region ... #endregion as a region", () => {
  assert.deepEqual(folds("#region Setup\nint a;\n#endregion"), [
    [1, 3, "region"]
  ])
})

test("folds brace blocks, keeping the closing brace visible", () => {
  assert.deepEqual(folds("function f() {\n  int a;\n}"), [[1, 2]])
})

test("folds each half of } else {", () => {
  assert.deepEqual(sorted(folds("if (x) {\n  a();\n} else {\n  b();\n}")), [
    [1, 2],
    [3, 4]
  ])
})

test("does not fold a block that opens and closes on adjacent lines", () => {
  assert.deepEqual(folds("function f() {\n}"), [])
})

test("folds multi-line block comments as comments", () => {
  assert.deepEqual(folds("/* one\n   two\n   three */\nint a;"), [
    [1, 3, "comment"]
  ])
})

test("ignores braces in strings, char literals and comments", () => {
  const source = [
    "function f() {",
    '  String s = "{ not a brace";',
    '  String t = "escaped \\" { quote";',
    '  String u = "\\\\"; // { ends with a backslash',
    "  char c = '}';",
    "  char q = '\\'';",
    "  /* { */",
    "}"
  ].join("\n")
  assert.deepEqual(folds(source), [[1, 7]])
})

test("treats a quote after a digit as a digit separator", () => {
  assert.deepEqual(folds("function f() {\n  int n = 1'000;\n}"), [[1, 2]])
})

test("ignores preprocessor directives inside block comments", () => {
  assert.deepEqual(folds("/*\n#ifdef A\n*/\nint a;"), [[1, 3, "comment"]])
})

test("ignores unmatched closers", () => {
  assert.deepEqual(folds("}\n#endif\n#endregion\n#else"), [])
})
