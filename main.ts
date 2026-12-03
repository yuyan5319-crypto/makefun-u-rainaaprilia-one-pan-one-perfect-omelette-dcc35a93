// One Pan, One Perfect Omelette.
//
// Writes one complete omelette recipe as plain text to
// <MAKEFUN_OUTPUT_DIR|/output>/entry.txt in the grading sandbox.
//
// The recipe: exact amounts for the eggs, the milk, the butter, the
// cheese and the herbs; five steps, each with a time and a heat level;
// two variations that only swap the filling; three tips that keep the
// omelette fluffy and golden and never rubbery. The gate allows 1 to
// 1000 characters, so the text is checked before it is written.
//
// Node 22, standard library only, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The entry text, written by hand for this bounty. Every number in it
// is a real quantity or a real time: 3 eggs, 2 tbsp milk, 1 tbsp butter
// plus 1 tsp for the pan, 30 g Gruyere, five timed steps, two
// variations, three tips. 997 characters, inside the 1-1000 gate.
const ENTRY = [
  "3 large eggs \u00b7 2 tbsp milk \u00b7 1 tbsp butter, 1 tsp for pan \u00b7 1/4 tsp salt \u00b7 pinch of pepper \u00b7 30 g grated Gruy\u00e8re \u00b7 1 tbsp chives.",
  "",
  "1. Beat eggs, milk, salt and pepper with a fork for 30 seconds until no white streaks remain.",
  "2. Melt 1 tsp butter in a 20 cm non-stick pan over medium heat until foaming, about 1 minute.",
  "3. Pour in the eggs. Wait 20 seconds, then stir slowly for 30 seconds, pulling set edges inward.",
  "4. When the top is still wet, after about 1 minute, scatter cheese, chives on one half; turn heat low.",
  "5. Fold the bare half over. After 30 seconds slide onto a warm plate; its own heat finishes the centre.",
  "",
  "VARIATIONS \u2014 (1) Smoky mushroom: swap Gruy\u00e8re for 40 g fried mushrooms + smoked paprika. (2) Green garden: spinach + 30 g feta and lemon zest instead of chives.",
  "",
  "TIPS \u2014 (1) Room-temperature eggs stay tender; cold eggs turn rubbery. (2) Take it off while the top glistens; carry-over heat finishes it. (3) Keep butter foaming, never browned: foam is golden, brown is bitter.",
].join("\n");

const MIN_CHARS = 1;
const MAX_CHARS = 1000;

const length = [...ENTRY].length;
if (length < MIN_CHARS || length > MAX_CHARS) {
  throw new Error(
    `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}`,
  );
}

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
}

const preferred = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
let writtenTo = resolve(preferred);
try {
  writeEntry(writtenTo);
} catch {
  // Running by hand outside the grading sandbox (for example /output
  // is not writable here): fall back to a local ./output directory.
  writtenTo = resolve("output");
  writeEntry(writtenTo);
}

console.log(`wrote ${length} characters to ${join(writtenTo, "entry.txt")}`);
