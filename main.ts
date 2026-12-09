import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "refactor: renamed one variable (214 files changed; the other 213 are in witness protection)";

// Guard the one-liner contract: a single non-empty line within a sane length.
if (!line.trim() || /[\r\n]/.test(line) || line.length > 200) {
  throw new Error(`entry must be one line of at most 200 chars, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
