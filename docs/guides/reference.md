---
title: "Theming and limits"
section: explanation
order: 11
description: "Every colour property with its light and dark values, and every limit."
---

## Theming

Nothing here is branded. The drawing and the playable board are coloured by custom properties, and a page sets only the ones it wants different. The default board, `paper`, follows the device's light or dark setting; `data-theme="light"` or `"dark"` on `<html>` forces one. A named board other than paper (`wood`, `green`, `blue`, `red`, `black`) writes its own paper, wall, frame and dots on the drawing, so to set those yourself keep the board `paper`; the line's colour (`trail`) is chosen by name (`green`, `blue`, `red`, `violet`, `orange`) or as any CSS colour, on any board.

**The drawing** (`drawMaze`, `drawArrows`), custom properties on `.meikyuu`. The dark values apply to the `paper` board:

| Property | What it colours | Light | Dark |
| --- | --- | --- | --- |
| `--mk-paper` | the paper | `#fbf8f1` | `#262a27` |
| `--mk-wall` | the walls (and the outline of the goal and the keys) | `#1f2320` | `#ece8dc` |
| `--mk-frame` | the frame round the shape | `#a98954` | `#6b5632` |
| `--mk-trail` | the line the player draws | `#2e8b57` | `#6fcf97` |
| `--mk-start` | the start, and an entrance door | `#2f7a4f` | `#6fcf97` |
| `--mk-goal` | the goal, an exit door, the solution when it is shown, and a solved line | `#e0b43b` | the same |
| `--mk-key` | a key | `#e0b43b` | the same |
| `--mk-hint` | the stretch a hint lights | `#f2a900` | the same |
| `--mk-bad` | a hint to draw back, and the arrows in a bump | `#b5452c` | the same |
| `--mk-stone` | a stone (a marble laid beside the line) | `#4b5d8f` | `#b3c0ea` |
| `--mk-stone-edge` | the rim of a stone | `#161c33` | `#0e1220` |
| `--mk-dot` | the faint dots of an arrow board | `rgba(0,0,0,.14)` | `rgba(255,255,255,.14)` |
| `--mk-ink` | set for a page that draws its own text over the board; no part of the drawing reads it yet | `#1f2320` | `#ece8dc` |

**The playable board** (`mountMeikyuu` and `<meikyuu-board>`) wears the drawing's properties, and eight of its own on `.meikyuu-play`:

| Property | What it colours | Light | Dark |
| --- | --- | --- | --- |
| `--mkp-ink` | text, the focus ring, and a selected tab | `#1f2320` | `#ece8dc` |
| `--mkp-muted` | the words under the board | `#666a63` | `#a09d93` |
| `--mkp-rule` | borders | `#ddd6c6` | `#3a3d38` |
| `--mkp-surface` | the buttons | `#fbf8f1` | `#1d201e` |
| `--mkp-accent` | the hearts, and a warning in the words under the board | `#b5452c` | `#ff8a6b` |
| `--mkp-good` | the progress line once solved | `#2f7a4f` | `#6fcf97` |
| `--mkp-gutter` | the page left beside the box, each side (`gutter` sets it) | `24px` | the same |
| `--mkp-reserve` | what the window holds besides the box (`reserve` sets it) | `200px` | the same |

```css
.meikyuu { --mk-goal: #d94f70; --mk-hint: #3b82f6; }
.meikyuu-play { --mkp-accent: #8a1c1c; }
```

The demo's own page is the worked example: its green felt and its cloth patches are the family's stylesheet, [`demo/family.css`](../../demo/family.css), which is the same file byte for byte in every sibling's demo, and a test holds it to its hash. With reduced motion asked for, nothing in the board moves.

## Limits

All of these are held by tests, and the ones with a name are exported.

| Limit | Value | Where |
| --- | --- | --- |
| Levels | 1,024 maze levels, 300 arrow levels, 100 mixed | `MEIKYUU_MAZE_LEVELS`, `MEIKYUU_ARROW_LEVELS`, `MEIKYUU_MIXED_LEVELS` |
| Tall levels | 1,536, six sizes of 256 (6 to 20 cells across, 2:3) | `MEIKYUU_TALL_LEVELS`, `MEIKYUU_TALL_SIZES` |
| Colossal levels | 256, two lists of 128: square (9,500 to 12,000 cells) and tall (64 across, 96 down, 2:3) | `MEIKYUU_COLOSSAL_LEVELS`, `MEIKYUU_COLOSSAL_TALL_LEVELS` |
| Solid levels | 5,760, 64 for each of five sizes of 18 solids (60 to 4,860 cells); a recipe at most 10,000 cells | `MEIKYUU_SOLID_LEVELS`, `MEIKYUU_MOST_SOLID_CELLS` |
| Stones | beside the line within 1 or 2 cells (default 2); a few by default (3 and one more for every hundred cells across), or no limit | `stoneLimitFor`, `MEIKYUU_STONE_REACH_MOST` |
| The biggest maze in the lists | 8,923 cells (level 943); the smallest is 15 (level 1) | `levelOf("maze", n).cells` |
| A maze's size words | small under 150 cells, medium under 800, large under 4,000, huge beyond | `sizeOf`, `MEIKYUU_SIZES` |
| A recipe's size | at least 2 a side, and at most 40,000 cells laid out (counting, for a shape cut out of a square, the whole square): a little over twice the biggest level's 19,321; `parseRecipe` refuses more | `MEIKYUU_MOST_CELLS`, `layoutCells` |
| Keys in a recipe | 10, twice the most any level uses | `MEIKYUU_MOST_KEYS` |
| An arrow board's size | at most 4,000 cells: a little over twice the biggest level's 1,849 | `MEIKYUU_MOST_ARROW_CELLS`, `parseArrowRecipe` |
| Shapes, ways to play, algorithms | 13 shapes, 4 ways to play, 7 algorithms (Eller's: square mazes only) | `MEIKYUU_SHAPES`, `MEIKYUU_MODES`, `MEIKYUU_ALGORITHMS` |
| Arrow boards | 8 pictures | `ARROW_SHAPES` |
| Hearts in an arrow puzzle | 3 | `ARROW_HEARTS` |
| Effort, the measure of difficulty | from 9 to 5,400, rated 1 to 100 | `EFFORT_LEAST`, `EFFORT_MOST`, `ratingOf` |
| Score, how hard a maze is to play | 0 to 100; a level is at least `MEIKYUU_LEAST` | `difficultyOf`, `isTooEasy` |
| The page beside the board | at least 24 px each side, widened to 72 px by Zoom out | `MEIKYUU_GUTTER`, `MEIKYUU_GUTTER_MAX` |
| How far a board zooms in | until a cell is 72 pixels wide, and out to the whole maze fitted | `MOST_CELL_PIXELS`, `scaleLimits` |

A maze of thousands of cells is cut into tiles on the page so that only the walls on screen are drawn: a big maze stays smooth on a phone.
