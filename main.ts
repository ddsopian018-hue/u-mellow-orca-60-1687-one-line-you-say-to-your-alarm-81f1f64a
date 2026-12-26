import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* The bargain: nine counted minutes traded for sleeping fully dressed,
   so "dressed" can be passed off as "up" — half-asleep contract law. */
const line =
  "Deal: nine more minutes, I sleep in my shoes, coat on, and we both pretend being dressed counts as being up.";

if (line.length > 160 || line.includes("\n")) {
  throw new Error("entry must be a single line of at most 160 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
