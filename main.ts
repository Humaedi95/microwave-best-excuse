import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The microwave's best excuse: one original line, single line, max 280 chars.
const LINE =
  "I spun your plate for three minutes straight — your soup just stood there, cold, ghosting the heat like a bad date.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
