// What Your Smart Fridge Judges You For at 2 AM (<=180 chars, one sentence).
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });

// Premise first (2 AM, fourth opening) so no words are spent on setup,
// specific detail (staring into the cold glow at leftover noodles), and
// the punchline lands on the final word ("Grandma"). One sentence,
// well under the 180-character cap.
const entry =
  "2 AM, fourth opening: he's staring into my cold glow at leftover noodles he's now visited more often than Grandma.";

if (entry.length > 180) {
  throw new Error(`entry too long: ${entry.length} chars`);
}

writeFileSync(out + "/entry.txt", entry + "\n");
console.log(`entry chars (incl. trailing newline): ${entry.length + 1}`);
