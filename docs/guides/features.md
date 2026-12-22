---
title: "Features"
section: explanation
order: 2
description: "What Meikyuu does, one feature at a time."
---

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
