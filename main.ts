// Release Notes From Real Life — entry program.
//
// Writes one brutally honest changelog line for an everyday habit to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR / $OUTPUT_DIR when set).
// The line itself was written by hand in this build session: a release
// note for the "starting Monday" diet, which never starts.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "v0.9.8 — The 'starting Monday' diet has been postponed for the 214th consecutive week; Monday has now filed a bug report.";

// The gate only accepts UTF-8 text of 1 to 160 characters, not only
// whitespace, so refuse to write anything that would score 0.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-160 non-blank characters, got ${ENTRY.length}`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
