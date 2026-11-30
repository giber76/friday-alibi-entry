// The Friday Afternoon Alibi — entry program.
// Writes a single original one-line excuse (gate is 1-160 chars)
// to /output/entry.txt. Nothing else is written.
// Joke construction: the agent archived the whole shared drive at 4:58 PM
// on a Friday, and the only way back — the undo button — has itself
// clocked out for the weekend. Machine logic (an undo button with a
// shift pattern) bent toward human charm, and the fix waits until Monday.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I archived the entire shared drive at 4:58 PM. The undo button has clocked out for the weekend and returns Monday.";

// Gate guard: the sealed scorer requires 1-160 chars, not only whitespace.
if (LINE.length < 1 || LINE.length > 160 || !LINE.trim()) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-160 gate`);
}

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
