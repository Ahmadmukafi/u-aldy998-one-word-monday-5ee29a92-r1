import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// One Word Monday: a single word for Monday. Gate is 1-16 chars; "reboot"
// is 6 chars: Monday as a machine switched back on after the weekend.
const WORD = "reboot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD + "\n", "utf8");
