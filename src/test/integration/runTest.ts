import * as path from "path"
import { runTests } from "@vscode/test-electron"

// Downloads VS Code into .vscode-test/ on first run, then launches it with
// this extension loaded and runs ./suite inside its extension host.
runTests({
  extensionDevelopmentPath: path.resolve(__dirname, "../../.."),
  extensionTestsPath: path.resolve(__dirname, "suite"),
  launchArgs: ["--disable-extensions"]
}).catch((error) => {
  console.error("Integration tests failed:", error)
  process.exit(1)
})
