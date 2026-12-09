import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "refactor: renamed one variable (214 files changed; the other 213 are in witness protection)";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
