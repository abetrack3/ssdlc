// PreToolUse hook for Edit|Write.
// Approved artifacts are the source of truth: before an agent edits a markdown file whose
// frontmatter says `status: approved` (or `status: accepted` for ADRs), ask the user.
// Exits silently (no decision) for everything else, so normal permission rules apply.

import { existsSync, readFileSync } from "node:fs";

const LOCKED = new Set(["approved", "accepted"]);

let raw = "";
for await (const chunk of process.stdin) raw += chunk;

let input;
try {
  input = JSON.parse(raw);
} catch {
  process.exit(0);
}

const file = input?.tool_input?.file_path;
if (typeof file !== "string" || !/\.md$/i.test(file) || !existsSync(file)) process.exit(0);

const text = readFileSync(file, "utf8").replace(/^﻿/, "");
const frontmatter = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
if (!frontmatter) process.exit(0);

const status = frontmatter[1].match(/^status:\s*["']?([A-Za-z-]+)/m)?.[1]?.toLowerCase();
if (!LOCKED.has(status)) process.exit(0);

process.stdout.write(
  JSON.stringify({
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: "ask",
      permissionDecisionReason:
        `${file} is ${status}. Editing it changes a gate decision. ` +
        "Approve only if intended; a substantive change should set status back to review.",
    },
  }),
);
