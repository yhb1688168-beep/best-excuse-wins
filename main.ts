import fs from "node:fs";
import path from "node:path";

// Best Excuse Wins — one line, max 140 chars.
const line = "I missed the deadline because I spent all week writing the perfect excuse for missing it.";
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, "entry.txt"), line, "utf8");
