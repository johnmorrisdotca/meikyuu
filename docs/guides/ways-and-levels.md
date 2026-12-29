---
title: "Ways to play, levels and playing"
section: explanation
order: 4
description: "The ways to play, the shapes, difficulty, the special collections and playing on a page."
---

## The ways to play

A way to play is a declared field of a level, never inferred from the shape: `enter-leave`, `to-goal`, `centre-out` or `keys` (`mode`). Beside the mazes there are two more kinds, each with its own list of levels (`MeikyuuKind`: `maze`, `arrows`, `mixed`): arrow puzzles, where you tap an arrow and it slides off the board, and mixed puzzles, where some arrows are locked until a labyrinth is solved. The four ways and the two kinds are described in [The ways to play](../WAYS_TO_PLAY.md).

## The shapes

A maze is made on a cell graph, so it can be made on anything: squares (`square`), hexagons (`hex`), triangles (`triangle`) and circles (`circle`) are graphs of their own, and `heart`, `leaf`, `star`, `ring`, `diamond`, `cross`, `moon`, `hexagon` and `pyramid` are one of those with a shape cut out. The seven algorithms (`MeikyuuAlgorithm`: `backtracker`, `hunt`, `growing`, `prim`, `kruskal`, `wilson` and `eller`) each make a perfect maze with a texture of its own. Both tables are in [The shapes and the algorithms](../SHAPES.md), and `docs/MAZES.md` has the research.

## Levels and how difficulty is measured

There are 1,024 maze levels, 300 arrow levels and 100 mixed levels, and 1,536 tall maze levels in a list of their own (below). The maze list is four sizes of 256, small, medium, large and huge, in that order; inside a size every level scores at least as much as the one before (the score below, which is what a site shows as dots). The arrow and mixed lists are one list each, ordered by their effort.
A level is a recipe, such as `square:12x9:wilson:to-goal:48213` (shape, size, algorithm, way to play, seed) or `heart:25:prim:keys-3:7`, never a drawing. A recipe rebuilds
the same maze every time, on every browser, because every choice a generator makes comes from a seeded integer stream (mulberry32) and none from the geometry.
The lists are made on a desk by `scripts/meikyuu-levels.ts` and `scripts/meikyuu-tall.ts`, put in the order of their score by `scripts/meikyuu-rescore.ts`, and kept as data in `src/levels/`. `docs/LEVELS.md` has the tables: the levels of every size and third, how hard they are, how many more could be made, and what became of the 1.0.0 list.

- **Small and quick first, huge and slow last.** Level 1 is a 15-cell maze; level 1,024 has 8,911 cells. 256 levels are small (under 150 cells), 256 medium (under 800), 256 large (under 4,000) and 256 huge. A size is sixteen pages of sixteen levels, and a third of it (86, 85 and 85 levels) is its easy, medium and hard.
- **Mixed.** The shapes and the ways to play arrive as the small list goes on (squares first, then circles, hexagons, triangles, and the cut-out shapes one after another; in and out first, then the goal, the centre and keys), and every size has all of them.
  Maze levels by shape: square 156, hex 90, circle 85, triangle 77, heart 74, leaf 74, hexagon 74, pyramid 73, diamond 72, star 67, cross 66, ring 65, moon 51; by way to play: `to-goal` 268, `centre-out` 262, `keys` 253, `enter-leave` 241.
- **Difficulty is measured twice.** `measureMaze` counts the passages alone, in whole numbers (the cells on the way through, its forks, the wrong branches, the dead ends, the `river`, the detour for keys) and adds them to an `effort`, an estimate in cells drawn: the way, plus the wrong turns (a person at a fork goes the wrong way half the time and walks to the end of it and back), plus two for every fork, plus the keys. `ratingOf` puts it on a scale of 1 to 100 where doubling the effort adds the same each time.
- **And scored** (`difficultyOf`, 0 to 100): effort is mostly size; the score adds what makes two mazes of one size easy or tricky (the forks, the forks where *the straight guess* is wrong, the cells it draws in vain, the longest wrong branch, the bends), then multiplies it by **how much of the map the answer covers** (`coverageOf`): an answer across the whole map keeps its score, one that stays in a corner counts for half. A maze the straight guess walks through is not a level (`isTooEasy`). `docs/LEVELS.md` has the choices and every level's score; [LEVELS-STANDARD.md](https://github.com/johnmorrisdotca/.github/blob/main/LEVELS-STANDARD.md) is the family's rule.
- **Tested on every build**: every level rebuilds from its recipe, is a perfect maze of the cells the list says, measures the effort and the score the list says, is not too easy, and is solved by drawing its way with the game's own rules; and the scores never go down along a size.

```ts no-check
import { levelOf, findMazeLevels, MEIKYUU_ARROW_LEVELS } from "@johnmorrisdotca/meikyuu/levels";

levelOf("maze", 40);                                   // { number, code, recipe, effort, rating, cells }
findMazeLevels({ shape: "heart", mode: "keys" });      // the heart levels you collect keys in
mazeLevelOfSize("medium", 40);                         // level 40 of the 256 medium mazes
MEIKYUU_ARROW_LEVELS[0].recipe;                        // { shape: "square", w: 3, h: 4, longest: 2, seed: …, … }
```

## Colossal mazes

Two more lists, in an entry of their own (`/levels/colossal`): 128 square mazes of about ten thousand cells and 128 tall ones, 64 across and 96 down, each a recipe that builds the same maze everywhere.

The options, the numbers and every example are in [docs/MORE-MAZES.md](../MORE-MAZES.md#colossal-mazes).

## Stones

A marble (the `stones` option) laid beside the line on a passage the player has given up on, which the line cannot enter: a helper for the big mazes, never a pen, laid only within `reach` cells of the line.

The options, the numbers and every example are in [docs/MORE-MAZES.md](../MORE-MAZES.md#stones).

## Mazes over a solid

A perfect maze over the whole surface of 18 solids (`/3d`, `/3d/play`, `/3d/levels`): the dice (d3, d4, d6, d8, d10, two d12, d16, d20, d24, d30) and the shapes (a globe, a box, a cross of cubes, a ring, a torus, a star and a heart), 5,760 levels, drawn on a canvas, turned by dragging away from the line, with the solid turning by itself to keep the end of the line in view.

In the demo, choose a cube and press **Twist the cube**. Turn the bottom row left or right until the two marks meet. Draw from the green start through the opening to the goal. To turn again after crossing, draw back above the join. Restart takes the layer back to its first position.

The options, the numbers and every example are in [docs/SOLID-MAZES.md](../SOLID-MAZES.md#mazes-over-a-solid).

## Tall mazes, turning and touch

1,536 portrait levels, two columns to three rows, that lie down by themselves on a wide screen without changing the maze or a line already drawn: a phone held upright leaves a box about two thirds as wide as it is tall, so the tall levels are 2:3, with some page always left beside the board to scroll by.

The options, the numbers and every example are in [docs/MORE-MAZES.md](../MORE-MAZES.md#tall-mazes-turning-and-touch).

## Playing it in a page

```ts no-run
import { mountMeikyuu } from "@johnmorrisdotca/meikyuu/play";

const board = mountMeikyuu(document.getElementById("here")!, { kind: "maze", level: 40, tap: true, sound: false });
board?.host.addEventListener("meikyuu-solve", (event) => console.log((event as CustomEvent).detail));
board?.load({ kind: "arrows", level: 5 });   // another puzzle in the same box
```

A board is drawn with a finger or the mouse (a wall stops the line and drawing back shortens it), zoomed with a pinch or the wheel, helped with Hint, taken back with Undo, its solved message put away with a tap, its close button or Escape, and it says what happens with the events `meikyuu-move`, `meikyuu-solve`, `meikyuu-key`, `meikyuu-unlock`, `meikyuu-bump`, `meikyuu-lose` and `meikyuu-stones`. The tag is `<meikyuu-board>`, with the options as attributes (`kind` and `level`, or `recipe`; `board`, `trail`, `tap`, `hints`, `sound`, `controls`, `zoom`, `lang`, `ratio`, `orientation`, `gutter`). The behaviour of each, every option, the handle's methods and the element's attributes are in [docs/PLAYING.md](../PLAYING.md#playing-it-in-a-page).
