import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Houseplant's Long Memory — one line, spoken by the plant.
const entry =
  "Take your time — my leaves have only been drooping since Tuesday, and the dust on my pot is thriving under your care.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry must be 1-200 chars, got ${entry.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
