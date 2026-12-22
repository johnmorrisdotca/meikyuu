<p align="center"><a href="https://johnmorrisdotca.github.io/meikyuu/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/thumbnail.png" alt="Meikyuu: a circular, a heart-shaped, a hexagon and a triangle maze, each drawn part of the way through." width="1200"></picture></a></p>

<h1 align="center">Meikyuu <sub>迷宮</sub> — Maze generator and maze game</h1>

<p align="center"><strong>A maze game for JavaScript and TypeScript.</strong><br>
Draw a line through over a thousand mazes, and as many tall ones for a phone held upright, with a finger or the mouse: squares, hexagons, triangles, circles and shapes cut out of them (a heart, a leaf, a star), from a few cells to thousands, and mazes over the whole surface of dice and shapes (a cube, a d12, a globe, a torus, a star, a heart) that you turn to follow your line round, each level a short recipe that rebuilds the same maze in every browser. Seven algorithms, a difficulty measure, a score for how hard each is to play, lists that never get easier, zoom and pan, and arrow puzzles too. The maze drawn as SVG and played in any page with one call or one tag. No dependencies.</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/meikyuu/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/meikyuu/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/meikyuu"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/meikyuu?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/meikyuu/docs/api/main/index.html"><img alt="12.7 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-12.7%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/meikyuu#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/meikyuu/"><strong>Play a level →</strong></a> · <a href="https://johnmorrisdotca.github.io/meikyuu/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/meikyuu/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/meikyuu/api.html">API reference</a> · <a href="docs/LEVELS.md">The levels</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/hero-desk-light.webp" alt="A heart-shaped maze of 602 cells on a desk, under the demo's header with its language chooser, Docs link and cloth swatches and its choosers by shape, size and way to play: the maze on green felt with a green line drawn from its entrance a good part of the way, and the Undo, Restart and Hint buttons under it." width="720">
</picture>
<br><em>Level 397, a heart-shaped maze, part of the way drawn, on a desk.</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/hero-phone-light.webp" alt="A huge square maze on a phone, in Japanese: zoomed in to a few dozen cells across, with a green line drawn out from the middle of it, and under the board the Undo, Restart and Hint buttons and the zoom pad." width="220">
</picture>
<br><em>A huge maze on a phone, zoomed in, in Japanese, in the device's light or dark.</em>
</td>
</tr>
</table>

Meikyuu is a maze you draw through. Press the start and drag: the line follows the corridors, snaps to cells,
cannot pass a wall, and drawing back shortens it. The levels run from a three-by-three that takes a moment to
mazes of thousands of cells that take a good while, zoomed with a pinch or the wheel and moved with two fingers.
It is a package for making, drawing and playing mazes of any shape, and the game built from it, which is in
[the demo](https://johnmorrisdotca.github.io/meikyuu/) with nothing to install.

## In 30 seconds

```sh
npm install @johnmorrisdotca/meikyuu
```

```ts
import { buildMaze, measureMaze, newMazeGame, playSolution, solutionOf } from "@johnmorrisdotca/meikyuu";
import { MEIKYUU_MAZE_LEVELS } from "@johnmorrisdotca/meikyuu/levels";

const level = MEIKYUU_MAZE_LEVELS[11];        // level 12: a recipe, "square:4x4:…", never a drawing
const maze = buildMaze(level.recipe);          // the same maze in every browser and every Node
measureMaze(maze).effort;                      // about how many cells a person draws to solve it
solutionOf(maze);                              // the one way from the start to the goal, cell by cell
playSolution(newMazeGame(maze)).solved;        // true: the game's own rules, a cell at a time
```

And in a page, a level to play, by touch and mouse, with nothing else to set up:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/meikyuu@3/dist/element-define.js"></script>
<meikyuu-board level="40" board="wood" tap></meikyuu-board>
```

## Who it is for

- **Game and puzzle sites** that want a maze game with the rules already right: levels everybody plays alike,
  in order of difficulty, a line a finger can draw, zoom for the big ones, and its words in English, Japanese and French.
- **Anyone making mazes**, who wants one generator that runs over any cell graph, seven algorithms to choose a texture from,
  shapes cut out of a grid, and a measure of how hard what came out is.
- **Pages that just want a picture**: a maze, with its line and its solution, drawn as SVG text with no page needed.

## Features

- **A thousand mazes, then arrow puzzles and mixed ones.** 1,024 maze levels, 300 arrow levels and 100 mixed levels: four sizes of 256 mazes, each size in the order of its score, 0 to 100, for how hard it is to play, which counts how much of the map the answer covers.
- **Tall mazes for a phone held upright.** 1,536 portrait levels, in six sizes of 256 (6×9 to 20×30 cells), that lie down by themselves on a wide screen (`orientation`) without changing the maze or its line.
- **Colossal mazes.** Two more lists, in an entry of their own (`/levels/colossal`): 128 square mazes of about ten thousand cells (a hundred across or so, every shape) and 128 tall ones 64 across and 96 down, each a recipe that builds in about twenty milliseconds, drawn and played with the same zoom, gutters and panning as any other.
- **Mazes over a solid.** A perfect maze over the whole surface of a die (a d3 to a d30: the cube, the dodecahedron, the ten-sided trapezohedron, the icosahedron and more) or a shape (a globe, a box, a cross of cubes, a ring, a torus, a star, a heart): 18 solids, 5,760 levels in five sizes to a solid, up to four thousand cells (`/3d`, `/3d/play`, `/3d/levels`), drawn in 3D on a canvas, turned by dragging, by arrows and by two fingers, with the line crossing from face to face over the edges and the solid turning by itself to keep the end of the line in view. The answer is a list of cells, the same however the solid is turned.
- **Stones.** A marble (`stones` option) laid beside the line on a passage the player has given up on, which the line cannot enter: a helper for the big mazes, never a pen. Laid within `reach` cells of the line (2 by default), as many as `limit` allows, by the Stone button, by pressing and holding, or by Shift and an arrow key. Part of Undo, Restart and a saved run, never of the maze or its answer.
- **Made for a thumb.** Always some page beside the board to scroll by, touches kept only by the board, a pinch to zoom, two fingers to move a zoomed maze, and the view following a line drawn to the edge.
- **Every shape.** Squares, hexagons, triangles and circles, and shapes cut out of them (a heart, a leaf, a star, a ring, a diamond, a cross, a moon), from a few cells to thousands.
- **Four ways to play**: in and out through the wall, find the goal, out from the centre, and collect the keys on the way.
- **Seven algorithms** with a texture each, one generator over any cell graph, and a measure of how hard what came out is.
- **A level is a recipe**, a short string that rebuilds the same maze in every browser and every Node, for ever. Never a drawing.
- **Drawn as SVG text**, in an entry of its own: six boards and five line colours, with the maze, the line, a hint and the solution.
- **Played by drawing a line** with a finger or the mouse: it follows the corridors, cannot pass a wall, and drawing back shortens it. Zoom and pan for the big ones, a hint, undo, and keys on the keyboard, as one function call (`mountMeikyuu`) or one tag (`<meikyuu-board>`).
- **Optional sounds**, made in the browser by the Web Audio API: no recordings, so nothing to fetch and nothing to credit.
- **Reduced motion respected**, and nothing the player touches can be selected.
- **English, Japanese and French** in the board's words and the shapes' names; English and Japanese in the demo.
- **No dependencies**, no network requests, and nothing stored outside the page it is in.

### What's in it

Each picture is a board the package draws, taken from [the demo](https://johnmorrisdotca.github.io/meikyuu/) with `pnpm screenshots:readme`, in light and dark. The levels are named by what they are and their lines are drawn along their own way, so the same pictures come again. Squares, circles, the other cut-out shapes, the colossal mazes and the stones are in [the pages for them](docs/MORE-MAZES.md).

<table>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/hexagons-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/hexagons-desk-light.webp" alt="A maze of hexagonal cells, six neighbours each, drawn in black walls on pale paper with a green line part way through it." width="300">
</picture>
<br><em><strong>Hexagons</strong>: six ways out of every cell.</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/triangles-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/triangles-desk-light.webp" alt="A maze of triangular cells pointing up and down in turn, three neighbours each, with a green line part way through." width="300">
</picture>
<br><em><strong>Triangles</strong>: three ways out of every cell.</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/circle-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/circle-desk-light.webp" alt="A circular maze of rings round a middle cell, each ring with more cells than the one inside it, and a green line drawn part way." width="300">
</picture>
<br><em><strong>Circles</strong>: rings round a middle cell.</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/leaf-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/leaf-desk-light.webp" alt="A maze cut out in the outline of a leaf, square cells inside it, with a green line drawn part way." width="300">
</picture>
<br><em><strong>Shapes cut out</strong>: a heart, a leaf, a star, a ring, a diamond, a cross, a moon.</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/keys-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/keys-desk-light.webp" alt="A maze in which the player must pick up a key on the way to the door: a rectangular maze with a small gold key in a side branch and the green line part way." width="300">
</picture>
<br><em><strong>Keys</strong>: every key costs a detour.</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/arrows-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/arrows-desk-light.webp" alt="An arrow puzzle: a picture made of arrow paths on a pale board, each arrow ready to be tapped and to slide off the way its head points." width="300">
</picture>
<br><em><strong>Arrow puzzles</strong>: tap an arrow; clear them all.</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/mixed-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/mixed-desk-light.webp" alt="A mixed puzzle: an arrow puzzle with some arrows locked, and a small labyrinth beside it with the unlock button hidden deep inside." width="300">
</picture>
<br><em><strong>Mixed</strong>: an arrow puzzle, and a labyrinth that frees its locked arrows.</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/tall-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/tall-phone-light.webp" alt="A tall maze on a phone, taller than wide, with a line drawn part way down it, the board a little narrower than the page so that the page can be scrolled beside it." width="220">
</picture>
<br><em><strong>Tall mazes</strong>, for a phone held upright.</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/dodecahedron-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/dodecahedron-desk-light.webp" alt="A maze over a dodecahedron, the twelve-sided die: walls drawn on each pentagonal face cut into five squares, and the start marked by a green disc." width="300">
</picture>
<br><em><strong>A d12</strong>: a maze over the surface of a die, turned by dragging.</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/torus-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/torus-desk-light.webp" alt="A maze over a torus, a doughnut: walls drawn round the ring and through its hole, and the start marked by a green disc." width="300">
</picture>
<br><em><strong>A torus</strong>: a doughnut, whose far side shows through.</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/heart-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/heart-desk-light.webp" alt="A maze over a heart, a rounded solid with a cleft at the top, with walls drawn over its surface and the start marked by a green disc." width="300">
</picture>
<br><em><strong>A heart</strong>, a star, a cross, a ring and a box too.</em>
</td>
</tr>
</table>

[Build a fixed or daily puzzle embed](https://johnmorrisdotca.github.io/meikyuu/builder.html). `size`, `width`, `theme` and `label` control display; `daily` selects a UTC level. The [embed guide](docs/embeds.md) explains properties and event messages.

## Use it in your project

### Install under another name

```sh
npm install maze@npm:@johnmorrisdotca/meikyuu
```

```ts no-check
import { buildMaze } from "maze";
console.log(buildMaze({shape:"square",w:5,h:5,algorithm:"backtracker",mode:"to-goal",seed:42}).grid.cells);
```

### Install

```sh
npm install @johnmorrisdotca/meikyuu
```

```sh
pnpm add @johnmorrisdotca/meikyuu
```

```sh
yarn add @johnmorrisdotca/meikyuu
```

A page with no bundler loads the board as a tag from a CDN, naming the major version so that a release that changes what you use is one you choose:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/meikyuu@3/dist/element-define.js"></script>
```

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

### The game as functions

A line drawn through a maze is a game, and every move is a pure function that returns a new game, so a server, a page and a test play by the same rules (`newMazeGame`, `pressMaze`, `dragMaze`, `liftMaze`, `hintMaze`; for arrows `newArrowGame` and `tapArrow`; for mixed puzzles `buildMixed`). The calls, with an example, are in [docs/PLAYING.md](docs/PLAYING.md#the-game-as-functions).

### On a server, in a page and in a framework

A server that wants to trust a level takes a recipe and rebuilds the maze, with no page at all:

```ts no-check
import { buildMaze, parseRecipe, solutionOf } from "@johnmorrisdotca/meikyuu";

const recipe = parseRecipe(codeFromTheBrowser);        // null when it is not a recipe
if (recipe === null) throw new Error("not a maze this site makes");   // also null for a maze past MEIKYUU_MOST_CELLS
const solution = solutionOf(buildMaze(recipe));        // the one way through, cell by cell
```

(A recipe names its own size, so `parseRecipe` refuses one that would lay out more than `MEIKYUU_MOST_CELLS` cells, or ask for more than `MEIKYUU_MOST_KEYS` keys, before anything is built. A server that wants a lower ceiling checks `layoutCells(recipe.shape, recipe.w, recipe.h)` itself.)

One tag, no bundler:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/meikyuu@3/dist/element-define.js"></script>
<meikyuu-board level="40" board="wood"></meikyuu-board>
<script>
  document.querySelector("meikyuu-board").addEventListener("meikyuu-solve", (event) => console.log(event.detail.moves));
</script>
```

With a bundler, `import "@johnmorrisdotca/meikyuu/element/define"` once, in code that runs in the browser, and `<meikyuu-board>` is a tag like any other. The tag draws itself in the page's own DOM, so the page's CSS reaches it. Its attributes are read again when they change, and it speaks through DOM events (`meikyuu-move`, `meikyuu-solve`, `meikyuu-key`, `meikyuu-unlock`, `meikyuu-bump`, `meikyuu-lose`) that carry a `detail`.

```jsx
// React 19
import { useEffect, useRef } from "react";
import "@johnmorrisdotca/meikyuu/element/define";

export function Maze({ level, onSolved }) {
  const board = useRef(null);
  useEffect(() => {
    const listen = (event) => onSolved(event.detail.moves);
    board.current?.addEventListener("meikyuu-solve", listen);
    return () => board.current?.removeEventListener("meikyuu-solve", listen);
  }, [onSolved]);
  return <meikyuu-board ref={board} level={String(level)} board="wood" />;
}
```

```vue
<!-- Vue 3: tell the compiler the tag is not a Vue component -->
<script setup>
import "@johnmorrisdotca/meikyuu/element/define";
defineProps({ level: Number });
</script>
<template>
  <meikyuu-board :level="level" board="wood" @meikyuu-solve="(event) => console.log(event.detail.moves)" />
</template>
<!-- in vite.config: vue({ template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith("meikyuu-") } } }) -->
```

```svelte
<!-- Svelte 5 -->
<script>
  import "@johnmorrisdotca/meikyuu/element/define";
  let { level } = $props();
  let board;
  $effect(() => {
    const listen = (event) => console.log(event.detail.moves);
    board.addEventListener("meikyuu-solve", listen);
    return () => board.removeEventListener("meikyuu-solve", listen);
  });
</script>
<meikyuu-board bind:this={board} level={level} board="wood"></meikyuu-board>
```

Each way of using it is a file in [`examples/`](./examples), built, type-checked or run against the package as npm packs it (`pnpm test:usage`), and its guide holds the same text word for word: [script tag](./docs/guides/html-and-cdn.md), [iframe](./docs/guides/embed-in-an-iframe.md), [Vite and webpack](./docs/guides/bundlers.md), [React, Vue, Svelte and Angular](./docs/guides/frameworks.md), [TypeScript and Node](./docs/guides/typescript-and-node.md).

Angular (a standalone component with `CUSTOM_ELEMENTS_SCHEMA`), Next.js and other server-rendering frameworks (import the define entry from a client component, or call `mountMeikyuu` in an effect) are in [docs/FRAMEWORKS.md](docs/FRAMEWORKS.md).

The cookbook, with the output of each example, is under [Examples](#examples).

## Examples

Every TypeScript and JavaScript block that can run is type-checked against the built package and run by `pnpm test:readme`, so the output after `// →` is what the code prints. The mazes are made and checked without a page, so most of these run under Node.

### A page with nothing else

Save this as a file and open it: one script and one tag, and level 40, to draw through by touch or mouse:

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>A maze</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/meikyuu@3/dist/element-define.js"></script>
<meikyuu-board level="40" board="wood" tap></meikyuu-board>
```

### A level is a recipe

A level is a short string that rebuilds the same maze in every browser and every Node, for ever: never a drawing. `measureMaze` counts the passages and `solutionOf` finds the one way through:

```ts
import { buildMaze, measureMaze, solutionOf } from "@johnmorrisdotca/meikyuu";
import { MEIKYUU_MAZE_LEVELS } from "@johnmorrisdotca/meikyuu/levels";

const level = MEIKYUU_MAZE_LEVELS[11];                       // level 12
console.log(level.number, level.cells, level.recipe.shape);  // → 12 20 square
const maze = buildMaze(level.recipe);
console.log(maze.grid.cells, solutionOf(maze).length);       // → 20 12
console.log(measureMaze(maze).effort);                       // → 24
```

### Make a maze of your own

The same generator runs over any cell graph. A hexagon of hexagons, made by Kruskal's algorithm, played from the middle out through a door in the outer wall:

```ts
import { buildMaze, isPerfect } from "@johnmorrisdotca/meikyuu";

const maze = buildMaze({ shape: "hexagon", w: 6, h: 6, algorithm: "kruskal", mode: "centre-out", seed: 3 });
console.log(maze.grid.cells, isPerfect(maze.grid, maze.links));   // → 127 true
console.log(maze.exit);                                          // → { cell: 93, side: 3 }
```

### Find a level

Levels are found by what they are. The heart levels where keys are collected on the way, and the level that is 40th of the medium size:

```ts
import { findMazeLevels, levelOf, mazeLevelOfSize } from "@johnmorrisdotca/meikyuu/levels";

console.log(findMazeLevels({ shape: "heart", mode: "keys" }).length);   // → 25
console.log(levelOf("maze", 40)?.code);                                   // → triangle:6x4:wilson:centre-out:103486663
console.log(mazeLevelOfSize("medium", 40)?.number);                       // → 296
```

### Find levels by kind / 種類で問題を探す

`@johnmorrisdotca/meikyuu/catalogue` tags every numbered level (not the 1.0.0 ones) by shape, way to play, size and difficulty, and searches them in English, Japanese or French. It loads all the level lists.

`@johnmorrisdotca/meikyuu/catalogue` は、番号付きのすべての問題（1.0.0の問題を除く）に形、遊び方、大きさ、難しさのタグを付け、日本語、英語、フランス語で探せるようにします。すべての問題の一覧を読み込みます。

```ts
import { findLevels } from "@johnmorrisdotca/meikyuu/catalogue";

console.log(findLevels("circular maze").length, findLevels("縦長迷路").length);
```

### Play it as functions

A line drawn through a maze is a game, and every move is a pure function that returns a new game, so a server, a page and a test play by the same rules. Draw the way from the start to the goal, cell by cell, and the game says it is solved:

```ts
import { buildMaze, dragMaze, liftMaze, newMazeGame, pressMaze, solutionOf } from "@johnmorrisdotca/meikyuu";
import { MEIKYUU_MAZE_LEVELS } from "@johnmorrisdotca/meikyuu/levels";

const maze = buildMaze(MEIKYUU_MAZE_LEVELS[11].recipe);
const way = solutionOf(maze);
let game = pressMaze(newMazeGame(maze), way[0]);          // a finger down on the start begins a stroke
for (const cell of way.slice(1)) game = dragMaze(game, cell);
game = liftMaze(game);                                    // the stroke is over
console.log(game.solved, game.path.length);               // → true 12
```

### Ask for a hint

`hintMaze` says the next stretch of the right way, and, if the line has gone into a wrong branch, how far to draw back first:

```ts
import { buildMaze, dragMaze, hintMaze, newMazeGame, pressMaze, solutionOf } from "@johnmorrisdotca/meikyuu";
import { MEIKYUU_MAZE_LEVELS } from "@johnmorrisdotca/meikyuu/levels";

const maze = buildMaze(MEIKYUU_MAZE_LEVELS[11].recipe);
const way = solutionOf(maze);
const game = dragMaze(pressMaze(newMazeGame(maze), way[0]), way[1]);
console.log(hintMaze(game).cells.length > 0);              // → true
```

### Draw a maze as an image

`drawMaze` returns SVG text, with one unit to a cell: put it in a page, a file or an image. The line, a hint and the solution are options:

```ts
import { buildMaze, solutionOf } from "@johnmorrisdotca/meikyuu";
import { drawMaze } from "@johnmorrisdotca/meikyuu/draw";
import { MEIKYUU_MAZE_LEVELS } from "@johnmorrisdotca/meikyuu/levels";

const maze = buildMaze(MEIKYUU_MAZE_LEVELS[11].recipe);
const svg = drawMaze(maze, { path: solutionOf(maze).slice(0, 5), board: "wood", standalone: true });
console.log(svg.startsWith("<svg"), svg.includes("mk-trail"));   // → true true
```

### An arrow puzzle

Tap an arrow and it slides off the board the way its head points, if nothing is in its way; if another arrow is, it bumps and costs a heart. There are 300 of them, each built backwards so that every one can be cleared:

```ts
import { MEIKYUU_ARROW_LEVELS } from "@johnmorrisdotca/meikyuu/levels";

console.log(MEIKYUU_ARROW_LEVELS.length);                  // → 300
console.log(MEIKYUU_ARROW_LEVELS[0].recipe.shape);         // → square
```

### Mount a board, and listen

`mountMeikyuu` is the tag as a function call; it keeps the line, Undo, Restart, Hint and the zoom for you, and says what happens as events:

```ts no-run
import { mountMeikyuu } from "@johnmorrisdotca/meikyuu/play";

const element = document.getElementById("here")!;
const board = mountMeikyuu(element, { kind: "maze", level: 40, tap: true, sound: false });
element.addEventListener("meikyuu-solve", (event) => console.log((event as CustomEvent).detail));
board?.load({ kind: "arrows", level: 5 });        // another puzzle in the same box
board?.hint();
```

### A maze over a cube

A perfect maze over the whole surface of a cube, a globe or a solid of triangles, turned by dragging (see [Mazes over a solid](#mazes-over-a-solid)):

```ts no-run
import { mountSolid } from "@johnmorrisdotca/meikyuu/3d/play";

mountSolid(document.getElementById("here")!, { recipe: "cube:6:prim:48213", tap: true });
```

### A look of your own

Every colour is a CSS variable on `.meikyuu`, and a board, a line colour and a wall width are options (the table is under [Theming](#theming)):

```css
.meikyuu { --mk-paper: #fbf8f1; --mk-trail: #2f7a4f; }
```

## The ways to play

A way to play is a declared field of a level, never inferred from the shape: `enter-leave`, `to-goal`, `centre-out` or `keys` (`mode`). Beside the mazes there are two more kinds, each with its own list of levels (`MeikyuuKind`: `maze`, `arrows`, `mixed`): arrow puzzles, where you tap an arrow and it slides off the board, and mixed puzzles, where some arrows are locked until a labyrinth is solved. The four ways and the two kinds are described in [The ways to play](docs/WAYS_TO_PLAY.md).

## The shapes

A maze is made on a cell graph, so it can be made on anything: squares (`square`), hexagons (`hex`), triangles (`triangle`) and circles (`circle`) are graphs of their own, and `heart`, `leaf`, `star`, `ring`, `diamond`, `cross`, `moon`, `hexagon` and `pyramid` are one of those with a shape cut out. The seven algorithms (`MeikyuuAlgorithm`: `backtracker`, `hunt`, `growing`, `prim`, `kruskal`, `wilson` and `eller`) each make a perfect maze with a texture of its own. Both tables are in [The shapes and the algorithms](docs/SHAPES.md), and `docs/MAZES.md` has the research.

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

The options, the numbers and every example are in [docs/MORE-MAZES.md](docs/MORE-MAZES.md#colossal-mazes).

## Stones

A marble (the `stones` option) laid beside the line on a passage the player has given up on, which the line cannot enter: a helper for the big mazes, never a pen, laid only within `reach` cells of the line.

The options, the numbers and every example are in [docs/MORE-MAZES.md](docs/MORE-MAZES.md#stones).

## Mazes over a solid

A perfect maze over the whole surface of 18 solids (`/3d`, `/3d/play`, `/3d/levels`): the dice (d3, d4, d6, d8, d10, two d12, d16, d20, d24, d30) and the shapes (a globe, a box, a cross of cubes, a ring, a torus, a star and a heart), 5,760 levels, drawn on a canvas, turned by dragging away from the line, with the solid turning by itself to keep the end of the line in view.

The options, the numbers and every example are in [docs/SOLID-MAZES.md](docs/SOLID-MAZES.md#mazes-over-a-solid).

## Tall mazes, turning and touch

1,536 portrait levels, two columns to three rows, that lie down by themselves on a wide screen without changing the maze or a line already drawn: a phone held upright leaves a box about two thirds as wide as it is tall, so the tall levels are 2:3, with some page always left beside the board to scroll by.

The options, the numbers and every example are in [docs/MORE-MAZES.md](docs/MORE-MAZES.md#tall-mazes-turning-and-touch).

## Drawing

The full reference and examples are in the linked guide. See [Drawing](./docs/drawing.md).

## Playing it in a page

```ts no-run
import { mountMeikyuu } from "@johnmorrisdotca/meikyuu/play";

const board = mountMeikyuu(document.getElementById("here")!, { kind: "maze", level: 40, tap: true, sound: false });
board?.host.addEventListener("meikyuu-solve", (event) => console.log((event as CustomEvent).detail));
board?.load({ kind: "arrows", level: 5 });   // another puzzle in the same box
```

A board is drawn with a finger or the mouse (a wall stops the line and drawing back shortens it), zoomed with a pinch or the wheel, helped with Hint, taken back with Undo, its solved message put away with a tap, its close button or Escape, and it says what happens with the events `meikyuu-move`, `meikyuu-solve`, `meikyuu-key`, `meikyuu-unlock`, `meikyuu-bump`, `meikyuu-lose` and `meikyuu-stones`. The tag is `<meikyuu-board>`, with the options as attributes (`kind` and `level`, or `recipe`; `board`, `trail`, `tap`, `hints`, `sound`, `controls`, `zoom`, `lang`, `ratio`, `orientation`, `gutter`). The behaviour of each, every option, the handle's methods and the element's attributes are in [docs/PLAYING.md](docs/PLAYING.md#playing-it-in-a-page).

## API

The [documentation](https://johnmorrisdotca.github.io/meikyuu/docs/) provides paired guides, local search and checked examples. The [API index](https://johnmorrisdotca.github.io/meikyuu/api.html) retains export anchors.

Every export of every entry point, with its signature and its doc comment, is in the
[API reference](https://johnmorrisdotca.github.io/meikyuu/api.html), made from the source when the site is built so it cannot fall behind the code.

### The calls to learn first

| Call | What it does |
| --- | --- |
| `buildMaze(recipe)` | The same maze in every browser and every Node, from a recipe |
| `solutionOf(maze)`, `measureMaze(maze)`, `isPerfect(maze)` | The one way through, how hard the maze is, whether it is perfect |
| `newMazeGame(maze)`, `pressMaze`, `dragMaze`, `liftMaze`, `undoMaze`, `hintMaze` | A line drawn through a maze, as pure functions |
| `levelOf(kind, number)`, `findMazeLevels(query)` | The numbered lists of levels, and finding one |
| `drawMaze(maze, options?)`, `drawArrows(board, options?)` | A maze or an arrow board as SVG text |
| `mountMeikyuu(element, options?)` and `<meikyuu-board>` | A board played in an element, or in one tag |

## Making levels

`pnpm levels` runs `scripts/meikyuu-levels.ts`, which writes `src/levels/mazes.data.ts` (about a minute and a half); `node scripts/meikyuu-tall.ts` writes `tall.data.ts` (about a minute); `node --experimental-strip-types scripts/meikyuu-colossal.ts` writes `colossal.data.ts` (about six minutes); `node scripts/meikyuu-arrows.ts` writes `arrows.data.ts` and `mixed.data.ts` (about a minute).
All are seeded, so the same run writes the same files. `pnpm levels:rescore` (`scripts/meikyuu-rescore.ts`) runs last: it scores every level again and puts each list in the order of its score. A size kept the places of the 1.0.0 list until 3.0.0 (`scripts/meikyuu-levels.ts`); the tall sizes are ramps of 256 steps (`scripts/levels-list.ts`). `node scripts/levels-facts.ts [--capacity]`, `levels-trees.ts`, `phone-fit.mjs` and `levels-charts.mjs` print and draw the tables and pictures of `docs/LEVELS.md`.
A level once published keeps its number: a published list is only ever added to at the end, never rewritten, **except by a release that says so**: 2.0.0 gave 117 places a new maze and cut 40 off the end, and 3.0.0 put every list in the order of its new score (CHANGELOG.md); `@johnmorrisdotca/meikyuu/levels/legacy` says where each 1.0.0 level is now.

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

The demo's own page is the worked example: its green felt and its cloth patches are the family's stylesheet, [`demo/family.css`](./demo/family.css), which is the same file byte for byte in every sibling's demo, and a test holds it to its hash. With reduced motion asked for, nothing in the board moves.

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

## Accessibility

A keyboard plays it (the arrow keys step the line, Enter or Space begins it), the board and its messages are spoken to a screen reader, buttons are at least 44 pixels, nothing depends on colour alone, and nothing moves under a request for reduced motion. Drawing a line is a pointing task, so a screen reader hears that a maze is there and how far the line has got, and not its shape. Each point, and what is known to fall short, is in [Accessibility](docs/ACCESSIBILITY.md).


## Browser support

Any browser with ES2020 modules, custom elements, Pointer Events, `ResizeObserver` and CSS `aspect-ratio`: Chrome and Edge 88, Safari 15, Firefox 89, all from 2021 on. The sounds need the Web Audio API and are off unless asked for. The element draws in the page's own DOM, with no shadow DOM. The demo is played in a real Chromium at a phone's width (with touch) and a desk's, and in WebKit, Safari's engine, at a phone's width, including pinch, wheel and drag; Firefox is not in that run. The package itself (the rules, the making and the levels) needs no DOM: it runs in Node 22 or later (CI tests 22 and 24). Deno and Bun are not tested.

## Languages

English, Japanese and French, chosen by the `language` option, the host's `lang` or the page's, and followed when the page's `lang` changes. The demo has a chooser of its own for English and Japanese and takes the browser's language on a first visit; its builder and embed page also offer French. The board's words and the names of the shapes, solids and ways to play (`MEIKYUU_STRINGS`) are in all three. **Japanese and French: included; not yet reviewed by a native reader. Corrections welcome.** Every string is listed beside its English in [docs/strings-ja.md](./docs/strings-ja.md) and [docs/strings-fr.md](./docs/strings-fr.md), with an [issue template](https://github.com/johnmorrisdotca/meikyuu/issues/new?template=fix-a-translation.md) for fixing one. Any other language is a table of your own.

## Roadmap

1.0.0 is complete for all three kinds, as far as it goes. What is **done**: the mazes (every shape and way to play, the seven algorithms, the measure, the 1,024 levels in four sizes and the 1,536 tall ones, drawing,
playing, zoom, pan, the element); the **arrow puzzles** (eight pictures, 300 levels, drawing, playing with hearts, hint, undo and an animation); and the **mixed puzzles** (100 levels, locked arrows, a labyrinth with its button, two tabs).
What is **not**, and could come next:

- The arrow and mixed lists are smaller than the maze list (300 and 100 levels, against 1,024), and the arrows' top levels are about as hard as each other.
- A mixed puzzle has one unlock button that frees every locked arrow; a puzzle with several buttons for several groups of locks is not made.
- No sound recordings: the sounds are tones made in the browser.
- Mazes with loops (braids) and weaves are not made, and neither is a maze whose layers turn like a Rubik's cube: the solids' mazes are over a surface that stays as it is.

## Architecture

The cell graph, recipes, immutable game state, views and measured difficulty are explained in the [architecture guide](docs/guides/architecture.md), which preserves this overview. The [complete source tree](docs/ARCHITECTURE.md) remains checked against the files.

## The name

*Meikyuu* (迷宮, 「めいきゅう」) is Japanese for a labyrinth. It is written with 迷, which
[Wiktionary](https://en.wiktionary.org/wiki/%E8%BF%B7) glosses as to get lost, to be bewildered, and 宮, a
[palace or a shrine](https://en.wiktionary.org/wiki/%E5%AE%AE): a bewildering palace. Wiktionary's entry for
[迷宮](https://en.wiktionary.org/wiki/%E8%BF%B7%E5%AE%AE) gives "maze, labyrinth", and notes the figurative
sense, as in 迷宮入り, a case that goes unsolved. It is also the word Japanese games use for the place the player
goes down into: the Japanese Wikipedia's article on [ダンジョン](https://ja.wikipedia.org/wiki/%E3%83%80%E3%83%B3%E3%82%B8%E3%83%A7%E3%83%B3) (the dungeon of a game) says that in
Japanese it is often called 地下迷宮, an underground labyrinth, or simply 迷宮. The everyday word for a maze to draw a line through, on paper, is 迷路 (*meiro*); 迷宮 is the one for a labyrinth you can be lost in. (The sources were read on 2026-10-01.)

## Where it comes from, and where it is used

Meikyuu is a package of the family that [itsutsu.com](https://itsutsu.com)'s games are built from. The maze algorithms are the standard ones in the literature, written here from their descriptions: Jamis Buck's
[recap of maze algorithms](https://weblog.jamisbuck.org/2011/2/7/maze-generation-algorithm-recap) and his book [*Mazes for Programmers*](https://pragprog.com/titles/jbmaze/mazes-for-programmers/), and Walter Pullen's
[Think Labyrinth](https://www.astrolog.org/labyrnth/algrithm.htm) for the vocabulary of textures. Only prose was read, never anyone's code, and `docs/MAZES.md` links all of it. The arrow puzzles are a genre of
tapping puzzle; this package's rules and its way of making them backwards are its own.

### Used by

Nobody is listed yet. Using Meikyuu in something? Open an *Add my project* issue and we will add you.

### The family

<!-- family:start (made by scripts/family-readme.mjs from scripts/family-template.mjs; change those, not this) -->
Meikyuu is one of forty-one packages, each made for the same site, each at
[github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). The code of every one is MIT.

**Games — board**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ): dominoes and Mexican Train. [Demo](https://johnmorrisdotca.github.io/domino/).
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人): five hidden-rank strategy games with pass-the-device play. [Demo](https://johnmorrisdotca.github.io/gunjin/).
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ): one rules engine for abstract board games, from gomoku and Reversi to Go and checkers. [Demo](https://johnmorrisdotca.github.io/narabe/).
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六): backgammon and its variants, with the doubling cube and match play. [Demo](https://johnmorrisdotca.github.io/sugoroku/).
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下): world conquest for two to six, on a map of the real world. [Demo](https://johnmorrisdotca.github.io/tenka/).

**Games — cards & tiles**

- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札): collectible card frames with a true thickness, foil, stacks, wear and a binder, as two web components. [Demo](https://johnmorrisdotca.github.io/fuda-cards/).
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ): a colour-card shedding game for two to eight, with the house rules people play. [Demo](https://johnmorrisdotca.github.io/hitotsu/).
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ): mahjong tiles drawn as SVG, stacked layouts, and the matching solitaire Awase. [Demo](https://johnmorrisdotca.github.io/jarajara/).
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字): a crossword tile race, in English and Japanese kana. [Demo](https://johnmorrisdotca.github.io/kumimoji/).
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ): a deck of playing cards, card games with computer players, and solitaires. [Demo](https://johnmorrisdotca.github.io/toranpu/).

**Games — puzzles**

- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石): gem and stone matching puzzles: falling triplets, stone collapse, colour chains and gem swap. [Demo](https://johnmorrisdotca.github.io/houseki/).
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷): minesweeper on shaped grids with verified no-guess boards. [Demo](https://johnmorrisdotca.github.io/jirai/).
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり): eight hyper-casual puzzle games, some of them physics: draw a shield, pull pins, cut ropes, slide blocks, pour tubes. [Demo](https://johnmorrisdotca.github.io/karakuri/).
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数): grid number puzzles: Sudoku and its variants, Futoshiki and Skyscrapers. [Demo](https://johnmorrisdotca.github.io/kazu/).
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ): a turning cube for the browser, 2×2 to 7×7, with record solves to replay. [Demo](https://johnmorrisdotca.github.io/kyuubu/).
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮): mazes on squares, hexagons, triangles and circles, made from a seed and drawn through with a finger or the mouse. [Demo](https://johnmorrisdotca.github.io/meikyuu/).
- [Suido](https://github.com/johnmorrisdotca/suido) (水道): a pipe puzzle: turn the pieces until the water reaches every drain. [Demo](https://johnmorrisdotca.github.io/suido/).
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石): peg solitaire with nine boards and seeded solvable challenges. [Demo](https://johnmorrisdotca.github.io/tobiishi/).
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ): a line-joining logic puzzle whose every level has exactly one answer. [Demo](https://johnmorrisdotca.github.io/tsunagi/).

**Games — dice & random**

- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ): dice, with notation, exact odds, real sounds and the dice of many games. [Demo](https://johnmorrisdotca.github.io/korokoro/).
- [Tane](https://github.com/johnmorrisdotca/tane) (種): seeded random numbers and daily seeds, the same in every browser and on every server. [Demo](https://johnmorrisdotca.github.io/tane/).

**Language**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首): find a kanji by the parts it is made of. [Demo](https://johnmorrisdotca.github.io/bushu/).
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し): a drawer of small Japanese text tools: era dates, kanji numerals, readings and sentence difficulty. [Demo](https://johnmorrisdotca.github.io/hikidashi/).
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書): words of Japanese looked up by reading or written form, and the grades, JLPT levels, readings and look-alike pairs of 2,999 kanji. [Demo](https://johnmorrisdotca.github.io/jisho/).
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉): word lists and word-game rules in English, French, German and Japanese. [Demo](https://johnmorrisdotca.github.io/kotoba/).

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球): a line-drawn globe that turns at the Earth's own rate, with an optional realistic Earth from space and markers for any place. [Demo](https://johnmorrisdotca.github.io/chikyu-earth/).
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星): the stars you can see without a telescope, with names, colours and distances, the constellations with their lines and boundaries, and the Messier objects, drawn on any of seven sky maps. [Demo](https://johnmorrisdotca.github.io/hoshi-stars/).
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船): rockets drawn from sourced sizes, as line drawings and 3D views you can take apart and turn, with a check that a rocket really goes together. [Demo](https://johnmorrisdotca.github.io/uchusen-rockets/).
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星): the Sun, the planets and their moons, as line drawings, shaded drawings and painted surface maps, with their real sizes, tilt and rotation. [Demo](https://johnmorrisdotca.github.io/wakusei-planets/).

**Geography & data**

- [address-plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス): parse and format addresses in the United States, Canada, Japan, Australia, France, Germany and the United Kingdom. [Demo](https://johnmorrisdotca.github.io/address-plus/).
- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図): maps of the world and of countries' regions, in English and Japanese, with a quiz and callouts. [Demo](https://johnmorrisdotca.github.io/chizu/).
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱): line drawings and 3D views of computers, phones, consoles and NAS boxes, from published sizes. [Demo](https://johnmorrisdotca.github.io/hako-devices/).
- [Hata](https://github.com/johnmorrisdotca/hata) (旗): country and regional flags as SVG, at their true proportions and keyed by ISO code. [Demo](https://johnmorrisdotca.github.io/hata/).
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦): calendar-page icons and whole months as SVG, in light and dark, with page-turning from one day to the next. [Demo](https://johnmorrisdotca.github.io/koyomi-calendars/).
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国): countries and their regions, with ISO codes and names in English and Japanese. [Demo](https://johnmorrisdotca.github.io/kuni/).

**Sports**

- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具): sports emblems as SVG: trophies, medals, crests, and the ball and gear of every sport, with optional 3D turning. [Demo](https://johnmorrisdotca.github.io/dougu-sports/).
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場): sports fields, rinks, courts and ballparks drawn to scale as SVG, with each team and the score on them. [Demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/).
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言): sports quotations and on-this-day history. [Demo](https://johnmorrisdotca.github.io/meigen-sports/).
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手): sports jerseys, sweaters, kits, caps, helmets and retired-number banners as SVG, front and back, with optional 2.5D turning. [Demo](https://johnmorrisdotca.github.io/senshu-jerseys/).
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦): a sport-agnostic tournament bracket, drawn as SVG, from a list of ties. [Demo](https://johnmorrisdotca.github.io/taisen-brackets/).

**Developer tools**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ): seeded test data and REST APIs for frontend development, with latency and error drills. [Demo](https://spxis.github.io/rest-in-pieces/).


**This package is Meikyuu.** The demos of all forty-one share one header and footer, so each links the rest.
<!-- family:end -->

## Development

```sh
pnpm install --frozen-lockfile
pnpm lint           # check lint and formatting with the shared Biome configuration
pnpm test:coverage  # run Vitest with V8 and enforce the coverage floors
pnpm check          # lint, types, coverage, build, tarball and source-size checks
pnpm test:package   # build, pack, install and import the package as a user would
MEIKYUU_TEST_PORT=8776 pnpm test:demo  # Playwright demo tests, screenshots and axe
pnpm site           # build the demo into site/, as the Pages workflow publishes it
pnpm levels         # remake the maze list (about a minute and a half)
```

The coverage floors in `vitest.config.ts` may only rise. Install the browsers locally with `pnpm exec playwright install chromium webkit`. The screenshot baselines use desktop Chromium in `mcr.microsoft.com/playwright:v1.63.0-noble` on Linux ARM64, the same image CI uses. To refresh the baselines in that image, run `MEIKYUU_TEST_PORT=8776 pnpm test:demo e2e/main-pages.demo.mjs --project=chromium-desk --grep screenshot --update-snapshots`.

`pnpm check` は Biome、型チェック、Vitest のカバレッジ下限、ビルド、配布用パッケージ、ソースのサイズを確認します。カバレッジ下限は引き上げる場合だけ変更します。`pnpm test:demo` では Playwright の画像比較と axe によるアクセシビリティ検査を実行します。比較画像を更新するときは、CI と同じ Linux ARM64 の Playwright イメージを使います。

Two more commands belong to the pictures: `pnpm test:readme` type-checks and runs every TypeScript and JavaScript example in this README, and `pnpm screenshots:readme` retakes the README's pictures into `docs/images` (it builds the demo first); `pnpm pictures:levels` retakes the tall mazes' pictures that `docs/LEVELS.md` shows. The pictures are taken on the maintainer's Mac and are retaken only when the look changes; the README's are in `docs/images` and are not in the package that npm installs.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). The commands are under [Development](#development).

Please follow the [code of conduct](./CODE_OF_CONDUCT.md). A recipe that makes the builder run for long or use a great deal of memory, or markup that gets out of the drawing, is for the [security policy](./SECURITY.md), not a public issue.

## Changes

See [CHANGELOG.md](./CHANGELOG.md).

The latest release, 3.4.0, adds French to the board's words; 3.3.0 made the wheel zoom and added an embed panel and tested usage examples.

## Licence

MIT, © John Morris. The levels are part of the package and under the same licence.
