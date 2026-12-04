// Fridge Raid Breakfast: The $5 Student Recipe Contest
// Dependency-free Node 22 program. Holds the recipe as one constant,
// validates it against the gate (UTF-8, 1-1000 chars, not blank),
// writes it to entry.txt in the harness output directory, then
// re-reads the file to prove the bytes survived the round trip.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `The Fridge-Raid Power Plate: Cheesy Egg & Oat Crunch

A 10-minute, one-pan breakfast from whatever the fridge still has: crispy eggs, melty cheese and crunchy oats. About 32g protein, under $1.50 a serving.

Ingredients (1 serving):
- 2 large eggs
- 40g rolled oats
- 30g grated cheddar (or any hard cheese)
- 100g Greek yogurt
- 1 slice bread, torn into chunks
- 50g frozen spinach (or peas)
- 1 tsp butter or oil, salt, pepper, chilli flakes

Steps:
1. Heat the butter in a pan over medium heat; toast the oats and bread chunks for 2 minutes until golden, then push to one side.
2. Tip in the frozen spinach and cook 1 minute until thawed and steaming.
3. Crack in the eggs, scramble gently for 2 minutes, then fold in the cheese until melted.
4. Slide onto a plate, dollop the yogurt on top, and season with salt, pepper and chilli flakes.
5. Eat straight away - 10 minutes, one pan, about 32g protein.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate: 1-1000 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry is ${chars} characters, gate is 1-1000`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is blank");
}
// Recipe completeness: numbered steps and a protein figure per serving.
for (let i = 1; i <= 5; i++) {
  if (!ENTRY.includes(`${i}.`)) {
    throw new Error(`entry is missing numbered step ${i}`);
  }
}
if (!/protein/i.test(ENTRY)) {
  throw new Error("entry has no protein figure");
}

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Round-trip check: what was written is exactly what we hold.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("round-trip mismatch: entry.txt differs from ENTRY");
}

console.log(`wrote ${outPath} (${chars} characters)`);
