---
title: "More examples"
section: how-to
order: 9
description: "A bare page, a game as functions, a hint, arrows, a solid and your own colours."
---

Each way of using it is a file in [`examples/`](../../examples), built, type-checked or run against the package as npm packs it (`pnpm test:usage`), and its guide holds the same text word for word: [script tag](html-and-cdn.md), [iframe](embed-in-an-iframe.md), [Vite and webpack](bundlers.md), [React, Vue, Svelte and Angular](frameworks.md), [TypeScript and Node](typescript-and-node.md).

Angular (a standalone component with `CUSTOM_ELEMENTS_SCHEMA`), Next.js and other server-rendering frameworks (import the define entry from a client component, or call `mountMeikyuu` in an effect) are in [docs/FRAMEWORKS.md](../FRAMEWORKS.md).

The cookbook, with the output of each example, is under [Examples](../../README.md#examples--使用例).

## A page with nothing else

Save this as a file and open it: one script and one tag, and level 40, to draw through by touch or mouse:

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>A maze</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/meikyuu@3/dist/element-define.js"></script>
<meikyuu-board level="40" board="wood" tap></meikyuu-board>
```

## Play it as functions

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

## Ask for a hint

`hintMaze` says the next stretch of the right way, and, if the line has gone into a wrong branch, how far to draw back first:

```ts
import { buildMaze, dragMaze, hintMaze, newMazeGame, pressMaze, solutionOf } from "@johnmorrisdotca/meikyuu";
import { MEIKYUU_MAZE_LEVELS } from "@johnmorrisdotca/meikyuu/levels";

const maze = buildMaze(MEIKYUU_MAZE_LEVELS[11].recipe);
const way = solutionOf(maze);
const game = dragMaze(pressMaze(newMazeGame(maze), way[0]), way[1]);
console.log(hintMaze(game).cells.length > 0);              // → true
```

## An arrow puzzle

Tap an arrow and it slides off the board the way its head points, if nothing is in its way; if another arrow is, it bumps and costs a heart. There are 300 of them, each built backwards so that every one can be cleared:

```ts
import { MEIKYUU_ARROW_LEVELS } from "@johnmorrisdotca/meikyuu/levels";

console.log(MEIKYUU_ARROW_LEVELS.length);                  // → 300
console.log(MEIKYUU_ARROW_LEVELS[0].recipe.shape);         // → square
```

## A maze over a cube

A perfect maze over the whole surface of a cube, a globe or a solid of triangles, turned by dragging (see [Mazes over a solid](ways-and-levels.md#mazes-over-a-solid)):

```ts no-run
import { mountSolid } from "@johnmorrisdotca/meikyuu/3d/play";

mountSolid(document.getElementById("here")!, { recipe: "cube:6:prim:48213", tap: true });
```

## A look of your own

Every colour is a CSS variable on `.meikyuu`, and a board, a line colour and a wall width are options (the table is under [Theming](reference.md#theming)):

```css
.meikyuu { --mk-paper: #fbf8f1; --mk-trail: #2f7a4f; }
```
