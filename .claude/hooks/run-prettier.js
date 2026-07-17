#!/usr/bin/env node
const { spawnSync } = require("child_process");

let raw = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => {
  raw += chunk;
});
process.stdin.on("end", () => {
  try {
    const payload = JSON.parse(raw || "{}");
    const filePath =
      (payload.tool_input && payload.tool_input.file_path) ||
      (payload.tool_response && payload.tool_response.filePath) ||
      "";

    if (!filePath) {
      process.exit(0);
    }

    const result = spawnSync(
      "npx",
      ["--yes", "prettier", "--write", "--ignore-unknown", filePath],
      { stdio: "inherit", shell: true }
    );

    process.exit(result.status === null ? 0 : result.status);
  } catch {
    process.exit(0);
  }
});
