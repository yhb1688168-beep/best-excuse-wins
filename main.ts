import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Best Excuse Wins (max 140 chars).
const entry =
  "I missed the deadline because I spent all week writing the perfect excuse for missing it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
