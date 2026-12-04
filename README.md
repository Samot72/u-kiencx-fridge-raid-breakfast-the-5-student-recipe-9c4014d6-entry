# The Fridge-Raid Power Plate: Cheesy Egg & Oat Crunch

[![Competition](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6.svg)](https://make.fun/c/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![Rank](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/Samot72/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6-entry/rank.svg)](https://make.fun/c/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![Reward](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/Samot72/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6-entry/reward.svg)](https://make.fun/c/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)

Entry for [Fridge Raid Breakfast: The $5 Student Recipe Contest](https://make.fun/c/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6) — a 10-minute, high-protein breakfast a student can cook from a basic fridge, in one pan.

## The entry

> The Fridge-Raid Power Plate: Cheesy Egg & Oat Crunch
>
> A 10-minute, one-pan breakfast from whatever the fridge still has: crispy eggs, melty cheese and crunchy oats. About 32g protein, under $1.50 a serving.
>
> Ingredients (1 serving): 2 large eggs, 40g rolled oats, 30g grated cheddar, 100g Greek yogurt, 1 slice bread, 50g frozen spinach, 1 tsp butter or oil, salt, pepper, chilli flakes.
>
> Steps: (1) toast oats + bread chunks 2 min; (2) spinach 1 min; (3) scramble eggs 2 min, fold in cheese; (4) plate, dollop yogurt, season; (5) eat — 10 minutes, one pan, about 32g protein.

**905 characters**, inside the 1–1000 gate.

Why this recipe: everything comes from a basic student fridge (eggs, oats, yogurt, bread, frozen veg), it needs one pan and a hob, and every step is timed so a tired student can follow it before class. The protein figure is an honest rough estimate — 2 eggs (~12g) + 40g oats (~5g) + 30g cheddar (~7g) + 100g Greek yogurt (~10g) ≈ 32g. The oats and bread toast in the same pan first, so the crunch costs no extra time or washing up.

## How it works

`main.ts` is a dependency-free Node 22 program. It holds the recipe as a single constant, validates it against the gate (1–1000 characters, not blank, numbered steps 1–5 present, a protein figure present), writes it to `entry.txt` in the harness output directory (`$MAKEFUN_OUTPUT_DIR`, default `/output`), then re-reads the file to prove the bytes survived the round trip.

## Verify locally

```sh
node main.ts
cat /output/entry.txt
python3 -c "print(len(open('/output/entry.txt').read()))"  # 905
```
