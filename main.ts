// One Pack, One Seriously Upgraded Bowl — recipe entry.
// Writes one complete upgraded instant-noodle recipe to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// No network, no inputs, deterministic: two runs are byte-identical.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Golden soto-coconut bowl: turmeric bloomed in oil for savoury depth,
// coconut milk stirred in off the heat for richness, lime added last
// for acid, chilli in two layers for warmth. The noodles stay the
// lead flavour; everything else coats rather than drowns them.
const ENTRY = [
  "Golden Soto-Coconut, 14 min: one 85g instant noodle pack, 400ml water.",
  "Broth boost: 80ml coconut milk, 1 tsp turmeric, 1 tsp garlic paste, 1/2 tsp chilli flakes, 1 tsp fish sauce, 1 tsp sugar, 3 tsp lime juice.",
  "Protein: 80g cooked chicken shreds. Veg: 60g cabbage (5mm), 40g carrot, 3mm sticks. Egg: 1 jammy egg, halved. Toppings: 1 tbsp crispy shallots, 1 tbsp fresh coriander, 1 tsp chilli oil.",
  "1. Egg: boiling water 6.5min; cold water 1min; peel+halve. Medium heat: bloom turmeric+garlic+chilli in 1 tsp oil 30 sec, fragrant not brown. Add water; boil.",
  "2. Noodles+seasoning, medium-high, 1 min; chicken+carrot 1 min; cabbage 30 sec.",
  "3. Off heat: stir in coconut+lime+fish sauce+sugar. Top egg+toppings; eat now.",
  "Savoury, bright, warm, rich; noodles lead.",
  "Variations: 1) 80g raw prawns for chicken, 90sec till pink. 2) 60g bean sprouts for cabbage (30sec).",
  "Tips: Rich: coconut off heat, silky. Balanced: lime last; +1 tsp lime if flat. Not soggy: 2.5min total; shallots on top, unstirred.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate: entry.txt must be UTF-8 text of 1-1000 characters, not only
// whitespace. Write the recipe exactly, with no trailing newline, so
// the file content is the entry itself and nothing else.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${chars} is outside the 1-1000 gate`);
}
// Self-check the judge's first criterion: every required element must
// be labelled and present, or the entry loses pairwise before flavour
// is even weighed.
const required = [
  "one 85g instant noodle pack",
  "Broth boost:",
  "Protein:",
  "Veg:",
  "Egg:",
  "Toppings:",
  "Variations:",
  "Tips:",
  "Rich:",
  "Balanced:",
  "Not soggy:",
];
for (const label of required) {
  if (!ENTRY.includes(label)) {
    throw new Error(`entry is missing required element: ${label}`);
  }
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
