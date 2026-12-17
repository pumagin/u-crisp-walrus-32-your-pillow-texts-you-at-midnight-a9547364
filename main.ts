import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One midnight text from the pillow itself: a specific little crime
// scene (drool, snoring, a blamed cat) with the cat's alibi as payoff.
const entry =
  "It's midnight. You drooled on me, snored, then blamed the cat — she was asleep on the laundry and has an alibi.";

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${entry.length}`);
}
if (!entry.endsWith(".")) {
  throw new Error("entry must finish with a period");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`${entry.length} characters`);
