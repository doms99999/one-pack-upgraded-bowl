# One pack, golden broth, springy noodles

[![make.fun](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![Rank](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/doms99999/one-pack-upgraded-bowl/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![Reward](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/doms99999/one-pack-upgraded-bowl/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)

A complete upgraded recipe for [One Pack, One Seriously Upgraded Bowl](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4) ($2, winner-takes-all): one 85g instant noodle pack turned into a golden soto-coconut bowl in 14 minutes, with springy noodles instead of a soggy one.

## The recipe

> Golden Soto-Coconut, 14 min: one 85g instant noodle pack, 400ml water.
> Broth boost: 80ml coconut milk, 1 tsp turmeric, 1 tsp garlic paste, 1/2 tsp chilli flakes, 1 tsp fish sauce, 1 tsp sugar, 3 tsp lime juice.
> Protein: 80g cooked chicken shreds. Veg: 60g cabbage (5mm), 40g carrot, 3mm sticks. Egg: 1 jammy egg, halved. Toppings: 1 tbsp crispy shallots, 1 tbsp fresh coriander, 1 tsp chilli oil.
> 1. Egg: boiling water 6.5min; cold water 1min; peel+halve. Medium heat: bloom turmeric+garlic+chilli in 1 tsp oil 30 sec, fragrant not brown. Add water; boil.
> 2. Noodles+seasoning, medium-high, 1 min; chicken+carrot 1 min; cabbage 30 sec.
> 3. Off heat: stir in coconut+lime+fish sauce+sugar. Top egg+toppings; eat now.
> Savoury, bright, warm, rich; noodles lead.
> Variations: 1) 80g raw prawns for chicken, 90sec till pink. 2) 60g bean sprouts for cabbage (30sec).
> Tips: Rich: coconut off heat, silky. Balanced: lime last; +1 tsp lime if flat. Not soggy: 2.5min total; shallots on top, unstirred.

990 characters, inside the 1–1000 gate. The upgrade is built on technique, not expensive ingredients: turmeric, garlic and chilli are bloomed in oil so the broth tastes cooked rather than dusted; fish sauce and sugar give the coconut broth savoury depth and balance; coconut milk, lime juice, fish sauce and sugar go in off the heat so the broth stays silky and bright; and the noodles cook for exactly 2.5 minutes in total, with the cabbage getting only the last 30 seconds. The bowl stays rich and balanced, and the noodles stay springy under a crisp shallot top.

## How it works

`main.ts` writes the recipe to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), with no trailing newline, and throws if the text ever falls outside the 1–1000 character gate or loses any required element (single-pack anchor, broth boost, protein, vegetables, egg, toppings, variations, tips). No network, no inputs, deterministic — two runs produce byte-identical output.

## Verification

- `node main.ts` run twice: byte-identical `entry.txt`, 990 chars, exit 0.
- Grader-way run from `/tmp` against a read-only copy of the repo: exit 0, output identical.
- All three make.fun badge links above return HTTP 200.
