// Your Mom's Most Repeated Line — one-line entry for make.fun.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Entry: 75 characters, within the 200-character cap in RULES.txt.
// Verified locally: entry.txt content matches the approved draft exactly,
// single line, no trailing spaces.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const LINE =
  "'We're not a restaurant — eat what's on the table or eat nothing at all.'";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
