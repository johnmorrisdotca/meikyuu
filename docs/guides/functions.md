---
title: "Entry points and the game as functions"
section: how-to
order: 3
description: "The entry points, the grid, the pure functions, a server and the calls to learn first."
---

Entry points, so a page loads only what it uses:

| Entry | What is in it |
| --- | --- |
| `@johnmorrisdotca/meikyuu` | The rules and the making, no page needed: grids, algorithms, mazes, the measure, the game, arrows, mixed puzzles, recipe codes |
| `@johnmorrisdotca/meikyuu/draw` | A maze or an arrow board as SVG text, the boards and line colours, the style, the words in English, Japanese and French |
| `@johnmorrisdotca/meikyuu/play` | `mountMeikyuu`, the style of a playable board, the sounds, the arithmetic of zoom and pan |
| `@johnmorrisdotca/meikyuu/element` | The `<meikyuu-board>` class |
| `@johnmorrisdotca/meikyuu/element/define` | Defines the tag on the page, for its effect |
| `@johnmorrisdotca/meikyuu/levels` | The three numbered lists of levels, and finding a level |
| `@johnmorrisdotca/meikyuu/levels/tall` | The 1,536 tall (portrait) maze levels, in six sizes |
| `@johnmorrisdotca/meikyuu/levels/colossal` | The 256 colossal maze levels (about ten thousand cells): 128 square and 128 tall |
| `@johnmorrisdotca/meikyuu/levels/legacy` | The 1,000 maze levels of 1.0.0, and where each went |
| `@johnmorrisdotca/meikyuu/3d` | Mazes over the surface of a solid, no page needed: the graph of a cube, a globe or a solid of triangles, the maze on it, how hard it is, where a turned solid lands on a picture and which cell a point is on, the checker, a still as SVG |
| `@johnmorrisdotca/meikyuu/3d/play` | `mountSolid`: a solid to turn and draw on in any element, with its buttons, words and events |
| `@johnmorrisdotca/meikyuu/3d/levels` | The levels of the first five solids (cube, globe, tetrahedron, octahedron, icosahedron): 64 for each of five sizes |
| `@johnmorrisdotca/meikyuu/3d/levels/dice` | The levels of the seven further dice: the prism (d3), d10, two d12, d16, d24 and d30 |
| `@johnmorrisdotca/meikyuu/3d/levels/shapes` | The levels of the six shapes: a box, a cross, a ring, a torus, a star and a heart |
| `@johnmorrisdotca/meikyuu/3d/levels/all` | Every solid's levels, 5,760 of them, in one file (a page showing one solid loads that solid's) |
| `@johnmorrisdotca/meikyuu/3d/levels/recipes` | The recipe of each of the 5,760 solid levels and nothing else, 50 KB, for a server to say which is which |

```ts
import { buildMaze, carveMaze, gridOf, MEIKYUU_SHAPES } from "@johnmorrisdotca/meikyuu";

const maze = buildMaze({ shape: "hexagon", w: 6, h: 6, algorithm: "kruskal", mode: "centre-out", seed: 3 });
maze.grid.cells;                 // 127
maze.links[maze.start];          // the cells the start is joined to
maze.exit;                       // { cell, side }: the door in the outer wall
```

`gridOf(shape, w, h)` is a cell graph (`Grid`): each cell's `neighbours`, its `sides` (the wall across each) and `at(x, y)` for the cell at a point. A shape of your own is a function that makes one;
`carveMaze(grid, algorithm, random)` then makes a perfect maze on it. `isPerfect` checks one.

## The game as functions

A line drawn through a maze is a game, and every move is a pure function that returns a new game, so a server, a page and a test play by the same rules (`newMazeGame`, `pressMaze`, `dragMaze`, `liftMaze`, `hintMaze`; for arrows `newArrowGame` and `tapArrow`; for mixed puzzles `buildMixed`). The calls, with an example, are in [docs/PLAYING.md](../PLAYING.md#the-game-as-functions).

A server that wants to trust a level takes a recipe and rebuilds the maze, with no page at all:

```ts no-check
import { buildMaze, parseRecipe, solutionOf } from "@johnmorrisdotca/meikyuu";

const recipe = parseRecipe(codeFromTheBrowser);        // null when it is not a recipe
if (recipe === null) throw new Error("not a maze this site makes");   // also null for a maze past MEIKYUU_MOST_CELLS
const solution = solutionOf(buildMaze(recipe));        // the one way through, cell by cell
```

(A recipe names its own size, so `parseRecipe` refuses one that would lay out more than `MEIKYUU_MOST_CELLS` cells, or ask for more than `MEIKYUU_MOST_KEYS` keys, before anything is built. A server that wants a lower ceiling checks `layoutCells(recipe.shape, recipe.w, recipe.h)` itself.)

## The calls to learn first

| Call | What it does |
| --- | --- |
| `buildMaze(recipe)` | The same maze in every browser and every Node, from a recipe |
| `solutionOf(maze)`, `measureMaze(maze)`, `isPerfect(maze)` | The one way through, how hard the maze is, whether it is perfect |
| `newMazeGame(maze)`, `pressMaze`, `dragMaze`, `liftMaze`, `undoMaze`, `hintMaze` | A line drawn through a maze, as pure functions |
| `levelOf(kind, number)`, `findMazeLevels(query)` | The numbered lists of levels, and finding one |
| `drawMaze(maze, options?)`, `drawArrows(board, options?)` | A maze or an arrow board as SVG text |
| `mountMeikyuu(element, options?)` and `<meikyuu-board>` | A board played in an element, or in one tag |
