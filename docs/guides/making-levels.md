---
title: "Making levels"
section: how-to
order: 10
description: "How the numbered lists are generated, scored and kept."
---

## Making levels

`pnpm levels` runs `scripts/meikyuu-levels.ts`, which writes `src/levels/mazes.data.ts` (about a minute and a half); `node scripts/meikyuu-tall.ts` writes `tall.data.ts` (about a minute); `node --experimental-strip-types scripts/meikyuu-colossal.ts` writes `colossal.data.ts` (about six minutes); `node scripts/meikyuu-arrows.ts` writes `arrows.data.ts` and `mixed.data.ts` (about a minute).
All are seeded, so the same run writes the same files. `pnpm levels:rescore` (`scripts/meikyuu-rescore.ts`) runs last: it scores every level again and puts each list in the order of its score. A size kept the places of the 1.0.0 list until 3.0.0 (`scripts/meikyuu-levels.ts`); the tall sizes are ramps of 256 steps (`scripts/levels-list.ts`). `node scripts/levels-facts.ts [--capacity]`, `levels-trees.ts`, `phone-fit.mjs` and `levels-charts.mjs` print and draw the tables and pictures of `docs/LEVELS.md`.
A level once published keeps its number: a published list is only ever added to at the end, never rewritten, **except by a release that says so**: 2.0.0 gave 117 places a new maze and cut 40 off the end, and 3.0.0 put every list in the order of its new score (CHANGELOG.md); `@johnmorrisdotca/meikyuu/levels/legacy` says where each 1.0.0 level is now.
