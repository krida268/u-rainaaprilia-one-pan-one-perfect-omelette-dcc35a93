// One Pan, One Perfect Omelette — make.fun entry.
// Writes one complete omelette recipe (1-1000 chars) to /output/entry.txt:
// a golden, fluffy mushroom and Gruyère omelette from one pan, with
// exact amounts, times and heat, two variations and three anti-rubber tips.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Golden Mushroom-Gruyère Omelette

3 large eggs, 1 tsp water, 1/4 tsp salt, pepper, 15g butter, 60g mushrooms sliced, 30g Gruyère grated, 1 tbsp chives

1. Whisk eggs, water, salt, pepper till no white streaks. Rest 10 min.
2. Medium-high, 20cm nonstick pan: melt 5g butter; cook mushrooms 4-5 min, stirring, till golden, dry. Plate; wipe pan.
3. Medium heat: melt 10g butter till foaming, not brown. Add eggs — gentle sizzle.
4. Stir, shaking pan, 60-90 sec, till soft curds form, top glossy, slightly wet.
5. Scatter mushrooms, Gruyère, chives on one half. Off heat, fold over. Rest 30 sec; slide onto plate.

Variations: (1) Smoked salmon: skip step 2; fold in 40g salmon, 2 tbsp cream cheese, 1 tsp dill. (2) Kimchi-cheddar: in step 2 fry 50g chopped kimchi 2 min; use 30g cheddar, spring onion.

Tips: salt eggs 10 min ahead (tender, never watery); medium heat — butter foams, never browns; fold while top looks wet — pan heat finishes it; rubbery is just overcooked.`;

// Gate guard: the sealed scorer accepts 1-1000 characters of UTF-8 text.
const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`recipe length ${chars} outside gate 1-1000`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
