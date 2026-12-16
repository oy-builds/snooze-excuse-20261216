// One-line excuse for hitting snooze, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "My pillow filed for custody this morning, and honestly it presented a stronger case than my alarm.";

if (excuse.length > 120 || excuse.includes("\n")) {
  throw new Error(`entry must be one line of at most 120 characters, got ${excuse.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
console.log(`characters: ${excuse.length}`);
