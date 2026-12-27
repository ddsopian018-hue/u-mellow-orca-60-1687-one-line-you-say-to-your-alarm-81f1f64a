import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Changed hinge for v2: not a polished contract, a half-asleep mutter —
   he bribes the clock with the warm spot in the bed for nine minutes,
   and the bribe collapses: it is still beeping, and he cannot believe it. */
const line =
  "no no wait, take the warm spot, it's yours, just nine minutes, i'll get up like a person, i swear on this— you're still beeping. i offered you the warm spot.";

if (line.length > 160 || line.includes("\n")) {
  throw new Error(
    `entry must be a single line of at most 160 characters (got ${line.length})`
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
