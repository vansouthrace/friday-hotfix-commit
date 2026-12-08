import { mkdirSync, writeFileSync } from "node:fs";

// A real commit subject: what broke (the deploy took down checkout)
// and the fix (revert), with the hour itself doing the wit.
const entry = "fix: revert the 4:59 PM deploy that took down checkout";

if (entry.trim().length < 1 || entry.length > 100) {
  throw new Error(`entry length ${entry.length} outside the 1-100 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
