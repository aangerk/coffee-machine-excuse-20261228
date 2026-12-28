import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Monday, 6:47: my nine bars voted 5-4 to drip; the losing four filed their minority report in steam, so this shot drips at dissent speed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
