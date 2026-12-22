<p align="center"><a href="https://johnmorrisdotca.github.io/meikyuu/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/thumbnail.png" alt="Meikyuu: a circular, a heart-shaped, a hexagon and a triangle maze, each drawn part of the way through." width="1200"></picture></a></p>

<h1 align="center">Meikyuu <sub>迷宮</sub> — Maze generator and maze game</h1>

<p align="center"><strong>A maze game for JavaScript and TypeScript.</strong><br>
Draw a line through over a thousand mazes, and as many tall ones for a phone held upright, with a finger or the mouse: squares, hexagons, triangles, circles and shapes cut out of them (a heart, a leaf, a star), from a few cells to thousands, and mazes over the whole surface of dice and shapes (a cube, a d12, a globe, a torus, a star, a heart) that you turn to follow your line round, each level a short recipe that rebuilds the same maze in every browser. Seven algorithms, a difficulty measure, a score for how hard each is to play, lists that never get easier, zoom and pan, and arrow puzzles too. The maze drawn as SVG and played in any page with one call or one tag. No dependencies.</p>

<p align="center"><strong>JavaScript と TypeScript 向けの迷路ゲームです。</strong><br>
指かマウスで線を引いて、1,000を超える迷路と、スマートフォンを縦に持って遊ぶ同じくらいの数の縦長の迷路を解きます。四角、六角、三角、円、そこから切り抜いた形（ハート、葉、星）が、数マスから何千マスまであり、回して線を追うサイコロや形（立方体、d12、地球儀、トーラス、星、ハート）の表面全体の迷路もあります。どの問題も、どのブラウザでも同じ迷路を作り直す短いレシピです。7つの生成方法、難しさの測定、遊ぶ難しさの点、やさしくなることのない一覧、拡大と移動、矢印パズルもあります。迷路は SVG で描き、呼び出し1つかタグ1つでどのページでも遊べます。依存パッケージはありません。</p>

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
<br><em>Level 397, a heart-shaped maze, part of the way drawn, on a desk.<br>パソコン画面の問題397。ハート形の迷路を途中まで描いたところです。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/hero-phone-light.webp" alt="A huge square maze on a phone, in Japanese: zoomed in to a few dozen cells across, with a green line drawn out from the middle of it, and under the board the Undo, Restart and Hint buttons and the zoom pad." width="220">
</picture>
<br><em>A huge maze on a phone, zoomed in, in Japanese, in the device's light or dark.<br>スマートフォンの大きな迷路。拡大した日本語表示で、端末のライトとダークに合わせます。</em>
</td>
</tr>
</table>

Meikyuu is a maze you draw through. Press the start and drag: the line follows the corridors, snaps to cells,
cannot pass a wall, and drawing back shortens it. The levels run from a three-by-three that takes a moment to
mazes of thousands of cells that take a good while, zoomed with a pinch or the wheel and moved with two fingers.
It is a package for making, drawing and playing mazes of any shape, and the game built from it, which is in
[the demo](https://johnmorrisdotca.github.io/meikyuu/) with nothing to install.

Meikyuu は、線を引いて抜ける迷路です。スタートを押してドラッグすると、線は通路に沿ってマスに吸い付き、壁は通り抜けず、戻るように引くと短くなります。問題は、すぐ解ける3×3から、解くのに時間がかかる何千マスの迷路まであり、ピンチやホイールで拡大し、2本指で移動します。どんな形の迷路も作り、描き、遊べるパッケージと、それで作ったゲームで、[デモ](https://johnmorrisdotca.github.io/meikyuu/)は何もインストールせずに遊べます。

## In 30 seconds / 30秒で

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

ページに、ほかの準備なしで、タッチとマウスで遊べる問題を置くこともできます。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/meikyuu@3/dist/element-define.js"></script>
<meikyuu-board level="40" board="wood" tap></meikyuu-board>
```

## Who it is for / こんな人向け

- **Game and puzzle sites** that want a maze game with the rules already right: levels everybody plays alike,
  in order of difficulty, a line a finger can draw, zoom for the big ones, and its words in English, Japanese and French.
  **ゲームやパズルのサイト**：ルールが最初から正しく作られた迷路ゲームがほしい場合に向いています。誰もが同じ問題をやさしい順に遊べ、指で線を引け、大きな問題は拡大でき、言葉は英語、日本語、フランス語です。
- **Anyone making mazes**, who wants one generator that runs over any cell graph, seven algorithms to choose a texture from,
  shapes cut out of a grid, and a measure of how hard what came out is.
  **迷路を作る人**：どんなマスのつながりにも使える1つの生成器、質感を選べる7つの生成方法、格子から切り抜いた形、できた迷路の難しさを測る仕組みがほしい場合に向いています。
- **Pages that just want a picture**: a maze, with its line and its solution, drawn as SVG text with no page needed.
  **絵がほしいだけのページ**：迷路と、その線や解答を、ページがなくても SVG の文字列として描けます。

## Features / 機能

Maze, tall, colossal and solid levels, stones, the ways to play, the shapes, drawing and playing are described one by one in [features.md](docs/guides/features.md).

迷路、縦長、超巨大、立体の問題、石、遊び方、形、描画、遊ぶ機能は、次のガイドで1つずつ説明しています：[日本語版](docs/guides/ja/features.md)。

### What's in it / 内容

Each picture is a board the package draws, taken from [the demo](https://johnmorrisdotca.github.io/meikyuu/) with `pnpm screenshots:readme`, in light and dark. The levels are named by what they are and their lines are drawn along their own way, so the same pictures come again. Squares, circles, the other cut-out shapes, the colossal mazes and the stones are in [the pages for them](docs/MORE-MAZES.md).

どの画像もパッケージが描く盤で、`pnpm screenshots:readme` を使って[デモ](https://johnmorrisdotca.github.io/meikyuu/)からライトとダークで撮っています。問題は中身で名前を付けて、線は正しい道に沿って引くので、何度撮っても同じ画像になります。四角、円、そのほかの切り抜いた形、超巨大な迷路、石は、[それぞれの説明ページ](docs/MORE-MAZES.md)にあります。

<table>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/hexagons-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/hexagons-desk-light.webp" alt="A maze of hexagonal cells, six neighbours each, drawn in black walls on pale paper with a green line part way through it." width="300">
</picture>
<br><em><strong>Hexagons</strong>: six ways out of every cell.<br><strong>六角</strong>：どのマスからも6方向に進めます。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/triangles-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/triangles-desk-light.webp" alt="A maze of triangular cells pointing up and down in turn, three neighbours each, with a green line part way through." width="300">
</picture>
<br><em><strong>Triangles</strong>: three ways out of every cell.<br><strong>三角</strong>：どのマスからも3方向に進めます。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/circle-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/circle-desk-light.webp" alt="A circular maze of rings round a middle cell, each ring with more cells than the one inside it, and a green line drawn part way." width="300">
</picture>
<br><em><strong>Circles</strong>: rings round a middle cell.<br><strong>円</strong>：中央のマスを囲む輪です。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/leaf-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/leaf-desk-light.webp" alt="A maze cut out in the outline of a leaf, square cells inside it, with a green line drawn part way." width="300">
</picture>
<br><em><strong>Shapes cut out</strong>: a heart, a leaf, a star, a ring, a diamond, a cross, a moon.<br><strong>切り抜いた形</strong>：ハート、葉、星、輪、ひし形、十字、月。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/keys-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/keys-desk-light.webp" alt="A maze in which the player must pick up a key on the way to the door: a rectangular maze with a small gold key in a side branch and the green line part way." width="300">
</picture>
<br><em><strong>Keys</strong>: every key costs a detour.<br><strong>鍵</strong>：鍵を取るたびに回り道になります。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/arrows-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/arrows-desk-light.webp" alt="An arrow puzzle: a picture made of arrow paths on a pale board, each arrow ready to be tapped and to slide off the way its head points." width="300">
</picture>
<br><em><strong>Arrow puzzles</strong>: tap an arrow; clear them all.<br><strong>矢印パズル</strong>：矢をタップして、すべて出します。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/mixed-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/mixed-desk-light.webp" alt="A mixed puzzle: an arrow puzzle with some arrows locked, and a small labyrinth beside it with the unlock button hidden deep inside." width="300">
</picture>
<br><em><strong>Mixed</strong>: an arrow puzzle, and a labyrinth that frees its locked arrows.<br><strong>ミックス</strong>：矢印パズルと、鍵のかかった矢を解除する迷宮です。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/tall-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/tall-phone-light.webp" alt="A tall maze on a phone, taller than wide, with a line drawn part way down it, the board a little narrower than the page so that the page can be scrolled beside it." width="220">
</picture>
<br><em><strong>Tall mazes</strong>, for a phone held upright.<br><strong>縦長の迷路</strong>。スマートフォンを縦に持って遊びます。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/dodecahedron-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/dodecahedron-desk-light.webp" alt="A maze over a dodecahedron, the twelve-sided die: walls drawn on each pentagonal face cut into five squares, and the start marked by a green disc." width="300">
</picture>
<br><em><strong>A d12</strong>: a maze over the surface of a die, turned by dragging.<br><strong>d12</strong>：サイコロの表面の迷路で、ドラッグして回します。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/torus-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/torus-desk-light.webp" alt="A maze over a torus, a doughnut: walls drawn round the ring and through its hole, and the start marked by a green disc." width="300">
</picture>
<br><em><strong>A torus</strong>: a doughnut, whose far side shows through.<br><strong>トーラス</strong>：ドーナツ形で、向こう側が透けて見えます。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/heart-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/meikyuu/main/docs/images/heart-desk-light.webp" alt="A maze over a heart, a rounded solid with a cleft at the top, with walls drawn over its surface and the start marked by a green disc." width="300">
</picture>
<br><em><strong>A heart</strong>, a star, a cross, a ring and a box too.<br><strong>ハート</strong>、星、十字、輪、箱もあります。</em>
</td>
</tr>
</table>

[Build a fixed or daily puzzle embed](https://johnmorrisdotca.github.io/meikyuu/builder.html). `size`, `width`, `theme` and `label` control display; `daily` selects a UTC level. The [embed guide](docs/embeds.md) explains properties and event messages.

[固定パズルや日替わりパズルの埋め込みを作る](https://johnmorrisdotca.github.io/meikyuu/builder.html)ページもあります。表示は `size`、`width`、`theme`、`label` で指定し、`daily` は UTC の日付の問題を選びます。プロパティとイベントのメッセージは[埋め込みガイド](docs/embeds.md)で説明しています。

## Use it in your project / プロジェクトで使う

### Install under another name / 別の名前でインストールする

```sh
npm install maze@npm:@johnmorrisdotca/meikyuu
```

```ts no-check
import { buildMaze } from "maze";
console.log(buildMaze({shape:"square",w:5,h:5,algorithm:"backtracker",mode:"to-goal",seed:42}).grid.cells);
```

### Install / インストール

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

バンドラーを使わないページでは、CDN から盤をタグとして読み込みます。メジャーバージョンを指定するので、使い方が変わるリリースは自分で選んで取り入れられます。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/meikyuu@3/dist/element-define.js"></script>
```

Every entry point, the maze grid, the game as pure functions and rebuilding a level on a server are in [functions.md](docs/guides/functions.md).

すべてのエントリーポイント、マスの格子、関数で扱うゲーム、サーバーで問題を作り直す方法は次のガイドにあります：[日本語版](docs/guides/ja/functions.md)。

### On a server, in a page and in a framework / サーバー、ページ、フレームワークで使う

One tag, no bundler:

タグ1つだけで、バンドラーはいりません。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/meikyuu@3/dist/element-define.js"></script>
<meikyuu-board level="40" board="wood"></meikyuu-board>
<script>
  document.querySelector("meikyuu-board").addEventListener("meikyuu-solve", (event) => console.log(event.detail.moves));
</script>
```

With a bundler, `import "@johnmorrisdotca/meikyuu/element/define"` once, in code that runs in the browser, and `<meikyuu-board>` is a tag like any other. The tag draws itself in the page's own DOM, so the page's CSS reaches it. Its attributes are read again when they change, and it speaks through DOM events (`meikyuu-move`, `meikyuu-solve`, `meikyuu-key`, `meikyuu-unlock`, `meikyuu-bump`, `meikyuu-lose`) that carry a `detail`.

バンドラーを使う場合は、ブラウザで実行するコードで `import "@johnmorrisdotca/meikyuu/element/define"` を一度読み込みます。すると `<meikyuu-board>` はほかのタグと同じように使えます。このタグはページ自体の DOM に描くので、ページの CSS が適用されます。属性は変わるたびに読み直され、`detail` を持つ DOM イベント（`meikyuu-move`、`meikyuu-solve`、`meikyuu-key`、`meikyuu-unlock`、`meikyuu-bump`、`meikyuu-lose`）で知らせます。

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

The example files, Angular and server rendering are in [more-examples.md](docs/guides/more-examples.md).

例のファイル、Angular、サーバーレンダリングは次のガイドにあります：[日本語版](docs/guides/ja/more-examples.md)。

## Examples / 使用例

Every TypeScript and JavaScript block that can run is type-checked against the built package and run by `pnpm test:readme`, so the output after `// →` is what the code prints. The mazes are made and checked without a page, so most of these run under Node.

実行できる TypeScript と JavaScript のコードはすべて、ビルドしたパッケージに対して型を確認し、`pnpm test:readme` で実行します。そのため `// →` の後ろは、コードが実際に出力する内容です。迷路はページなしで作って確認するので、ほとんどの例は Node で動きます。

### A level is a recipe / 問題はレシピです

A level is a short string that rebuilds the same maze in every browser and every Node, for ever: never a drawing. `measureMaze` counts the passages and `solutionOf` finds the one way through:

問題は、どのブラウザでも、どの Node でも、いつでも同じ迷路を作り直す短い文字列です。絵ではありません。`measureMaze` は通路を数え、`solutionOf` はただ1つの道を見つけます。

```ts
import { buildMaze, measureMaze, solutionOf } from "@johnmorrisdotca/meikyuu";
import { MEIKYUU_MAZE_LEVELS } from "@johnmorrisdotca/meikyuu/levels";

const level = MEIKYUU_MAZE_LEVELS[11];                       // level 12
console.log(level.number, level.cells, level.recipe.shape);  // → 12 20 square
const maze = buildMaze(level.recipe);
console.log(maze.grid.cells, solutionOf(maze).length);       // → 20 12
console.log(measureMaze(maze).effort);                       // → 24
```

### Make a maze of your own / 自分で迷路を作る

The same generator runs over any cell graph. A hexagon of hexagons, made by Kruskal's algorithm, played from the middle out through a door in the outer wall:

同じ生成器は、どんなマスのつながりにも使えます。これは六角マスでできた大きな六角形を、クラスカル法で作り、中心から外壁の出口まで遊ぶ例です。

```ts
import { buildMaze, isPerfect } from "@johnmorrisdotca/meikyuu";

const maze = buildMaze({ shape: "hexagon", w: 6, h: 6, algorithm: "kruskal", mode: "centre-out", seed: 3 });
console.log(maze.grid.cells, isPerfect(maze.grid, maze.links));   // → 127 true
console.log(maze.exit);                                          // → { cell: 93, side: 3 }
```

### Find a level / 問題を探す

Levels are found by what they are. The heart levels where keys are collected on the way, and the level that is 40th of the medium size:

問題は、中身で探せます。途中で鍵を集めるハート形の問題や、中くらいの大きさの40番目の問題などです。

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

### Draw a maze as an image / 迷路を画像にする

`drawMaze` returns SVG text, with one unit to a cell: put it in a page, a file or an image. The line, a hint and the solution are options:

`drawMaze` は、1マスを1単位とする SVG の文字列を返します。ページ、ファイル、画像に使えます。線、ヒント、解答はオプションです。

```ts
import { buildMaze, solutionOf } from "@johnmorrisdotca/meikyuu";
import { drawMaze } from "@johnmorrisdotca/meikyuu/draw";
import { MEIKYUU_MAZE_LEVELS } from "@johnmorrisdotca/meikyuu/levels";

const maze = buildMaze(MEIKYUU_MAZE_LEVELS[11].recipe);
const svg = drawMaze(maze, { path: solutionOf(maze).slice(0, 5), board: "wood", standalone: true });
console.log(svg.startsWith("<svg"), svg.includes("mk-trail"));   // → true true
```

### Mount a board, and listen / 盤を設置してイベントを受け取る

`mountMeikyuu` is the tag as a function call; it keeps the line, Undo, Restart, Hint and the zoom for you, and says what happens as events:

`mountMeikyuu` はタグと同じことを関数の呼び出しで行います。線、もどす、やり直す、ヒント、拡大を管理し、起きたことをイベントで知らせます。

```ts no-run
import { mountMeikyuu } from "@johnmorrisdotca/meikyuu/play";

const element = document.getElementById("here")!;
const board = mountMeikyuu(element, { kind: "maze", level: 40, tap: true, sound: false });
element.addEventListener("meikyuu-solve", (event) => console.log((event as CustomEvent).detail));
board?.load({ kind: "arrows", level: 5 });        // another puzzle in the same box
board?.hint();
```

A page with nothing else, playing as functions, a hint, an arrow puzzle, a maze over a cube and your own colours are in [more-examples.md](docs/guides/more-examples.md).

何もないページ、関数で遊ぶ、ヒント、矢印パズル、立方体の迷路、自分の色の例は次のガイドにあります：[日本語版](docs/guides/ja/more-examples.md)。

## Levels and how difficulty is measured / 問題と難しさの測り方

There are 1,024 maze levels and more. The ways to play, the shapes, how difficulty is measured, colossal, tall and solid mazes, stones and playing on a page are in [ways-and-levels.md](docs/guides/ways-and-levels.md).

迷路の問題は1,024問以上あります。遊び方、形、難しさの測り方、超巨大、縦長、立体の迷路、石、ページで遊ぶ方法は次のガイドにあります：[日本語版](docs/guides/ja/ways-and-levels.md)。

## Drawing / 描画

The full reference and examples are in the linked guide. See [Drawing](./docs/drawing.md).

詳しい説明と例は、リンク先のガイドにあります。[描画](./docs/drawing.md)をご覧ください。

## Guides / ガイド

| Guide / ガイド | What it covers / 内容 |
| --- | --- |
| [getting-started](docs/guides/getting-started.md) · [日本語](docs/guides/ja/getting-started.md) | Make and play a maze<br>迷路を作って遊ぶ |
| [features](docs/guides/features.md) · [日本語](docs/guides/ja/features.md) | Each feature, one by one<br>機能を1つずつ説明 |
| [functions](docs/guides/functions.md) · [日本語](docs/guides/ja/functions.md) | Entry points, the game as functions and the calls to learn first<br>エントリーポイント、関数で扱うゲーム、最初の呼び出し |
| [more-examples](docs/guides/more-examples.md) · [日本語](docs/guides/ja/more-examples.md) | More examples: a hint, arrows, a solid and your own look<br>そのほかの例：ヒント、矢印、立体、見た目 |
| [ways-and-levels](docs/guides/ways-and-levels.md) · [日本語](docs/guides/ja/ways-and-levels.md) | Ways to play, shapes, levels, difficulty and playing on a page<br>遊び方、形、問題、難しさ、ページで遊ぶ |
| [making-levels](docs/guides/making-levels.md) · [日本語](docs/guides/ja/making-levels.md) | How the lists are made<br>問題の一覧の作り方 |
| [levels](docs/guides/levels.md) · [日本語](docs/guides/ja/levels.md) | Choose and load levels<br>問題を選んで読み込む |
| [recipes](docs/guides/recipes.md) · [日本語](docs/guides/ja/recipes.md) | Choose shapes, algorithms and modes<br>形、生成方法、遊び方を選ぶ |
| [arrows-mixed](docs/guides/arrows-mixed.md) · [日本語](docs/guides/ja/arrows-mixed.md) | Arrow and mixed puzzles<br>矢印パズルとミックスパズル |
| [geometry](docs/guides/geometry.md) · [日本語](docs/guides/ja/geometry.md) | Geometry<br>図形の仕組み |
| [progress](docs/guides/progress.md) · [日本語](docs/guides/ja/progress.md) | Save progress<br>進み具合の保存 |
| [html-and-cdn](docs/guides/html-and-cdn.md) · [日本語](docs/guides/ja/html-and-cdn.md) | A script tag from a CDN<br>CDN のスクリプトタグ |
| [embed-in-an-iframe](docs/guides/embed-in-an-iframe.md) · [日本語](docs/guides/ja/embed-in-an-iframe.md) | The embed page in an iframe<br>iframe の埋め込みページ |
| [embeds](docs/guides/embeds.md) · [日本語](docs/guides/ja/embeds.md) | The board element in a page<br>ページの盤の要素 |
| [bundlers](docs/guides/bundlers.md) · [日本語](docs/guides/ja/bundlers.md) | Vite and webpack<br>Vite と webpack |
| [frameworks](docs/guides/frameworks.md) · [日本語](docs/guides/ja/frameworks.md) | React, Vue, Svelte and Angular<br>React、Vue、Svelte、Angular |
| [typescript-and-node](docs/guides/typescript-and-node.md) · [日本語](docs/guides/ja/typescript-and-node.md) | TypeScript and Node<br>TypeScript と Node |
| [reference](docs/guides/reference.md) · [日本語](docs/guides/ja/reference.md) | Colour properties and limits<br>色のプロパティと制限 |
| [support](docs/guides/support.md) · [日本語](docs/guides/ja/support.md) | Accessibility, browsers, languages and the roadmap<br>アクセシビリティ、ブラウザ、言語、予定 |
| [development](docs/guides/development.md) · [日本語](docs/guides/ja/development.md) | Build, test and pictures<br>ビルド、テスト、画像 |
| [architecture](docs/guides/architecture.md) · [日本語](docs/guides/ja/architecture.md) | Architecture<br>構成 |
| [troubleshooting](docs/guides/troubleshooting.md) · [日本語](docs/guides/ja/troubleshooting.md) | Troubleshooting<br>困ったとき |
| [upgrading](docs/guides/upgrading.md) · [日本語](docs/guides/ja/upgrading.md) | Upgrading<br>バージョンの移行 |

## API / API リファレンス

The [documentation](https://johnmorrisdotca.github.io/meikyuu/docs/) provides paired guides, local search and checked examples. The [API index](https://johnmorrisdotca.github.io/meikyuu/api.html) retains export anchors.

[ドキュメント](https://johnmorrisdotca.github.io/meikyuu/docs/)には、英語と日本語が対になったガイド、サイト内検索、確認済みの例があります。[API の索引](https://johnmorrisdotca.github.io/meikyuu/api.html)は、エクスポートのアンカーを残しています。

Every export of every entry point, with its signature and its doc comment, is in the
[API reference](https://johnmorrisdotca.github.io/meikyuu/api.html), made from the source when the site is built so it cannot fall behind the code.

すべてのエントリーポイントの全エクスポートは、シグネチャとドキュメントコメント付きで [API リファレンス](https://johnmorrisdotca.github.io/meikyuu/api.html)にあります。サイトをビルドするときにソースから作るので、コードより古くなることはありません。

The calls to learn first are in [functions.md](docs/guides/functions.md#the-calls-to-learn-first).

最初に覚える呼び出しは次のガイドにあります：[日本語版](docs/guides/ja/functions.md#最初に覚える呼び出し)。

## Theming / 見た目の変更

Every colour property, with its light and dark values, is in [reference.md](docs/guides/reference.md#theming).

色のプロパティと、ライトとダークの値の一覧は次のガイドにあります：[日本語版](docs/guides/ja/reference.md#見た目の変更)。

## Limits / 制限

Sizes, recipes, keys, stones and zoom each have a limit, listed in [reference.md](docs/guides/reference.md#limits).

大きさ、レシピ、鍵、石、拡大の制限は次のガイドにあります：[日本語版](docs/guides/ja/reference.md#制限)。

## Accessibility / アクセシビリティ

The keyboard plays it and a screen reader hears it. The details, and what falls short, are in [support.md](docs/guides/support.md#accessibility).

キーボードで遊べ、スクリーンリーダーにも伝わります。詳しい内容と足りないところは次のガイドにあります：[日本語版](docs/guides/ja/support.md#アクセシビリティ)。

## Browser support / 対応ブラウザ

The board needs a browser with custom elements and Pointer Events, and the rules run in Node 22 or later. The browsers tested are in [support.md](docs/guides/support.md#browser-support).

盤はカスタム要素と Pointer Events に対応したブラウザで動き、ルールは Node 22 以降で動きます。確認しているブラウザは次のガイドにあります：[日本語版](docs/guides/ja/support.md#対応ブラウザ)。

## Languages / 言語

The board speaks English, Japanese and French. To fix a word, use the [translation issue template](https://github.com/johnmorrisdotca/meikyuu/issues/new?template=fix-a-translation.md). How the language is chosen is in [support.md](docs/guides/support.md#languages).

盤は英語、日本語、フランス語に対応しています。言葉を直すには[翻訳の issue テンプレート](https://github.com/johnmorrisdotca/meikyuu/issues/new?template=fix-a-translation.md)を使ってください。言語の選び方は次のガイドにあります：[日本語版](docs/guides/ja/support.md#言語)。

## Roadmap / 今後の予定

What is done and what could come next is in [support.md](docs/guides/support.md#roadmap).

できていることと、次に作るかもしれないものは次のガイドにあります：[日本語版](docs/guides/ja/support.md#今後の予定)。

## Architecture / 構成

The [architecture guide](docs/guides/architecture.md) explains the cell graph, recipes, immutable game state, views and measured difficulty. The [complete source tree](docs/ARCHITECTURE.md) remains checked against the files.

マスのつながり、レシピ、変更しないゲームの状態、表示、測った難しさについては、[構成ガイド](docs/guides/ja/architecture.md)で説明しています。[ソースの全体の一覧](docs/ARCHITECTURE.md)は、引き続きファイルと照らし合わせて確認しています。

## The name / 名前

*Meikyuu* (迷宮, 「めいきゅう」) is Japanese for a labyrinth. It is written with 迷, which
[Wiktionary](https://en.wiktionary.org/wiki/%E8%BF%B7) glosses as to get lost, to be bewildered, and 宮, a
[palace or a shrine](https://en.wiktionary.org/wiki/%E5%AE%AE): a bewildering palace. Wiktionary's entry for
[迷宮](https://en.wiktionary.org/wiki/%E8%BF%B7%E5%AE%AE) gives "maze, labyrinth", and notes the figurative
sense, as in 迷宮入り, a case that goes unsolved. It is also the word Japanese games use for the place the player
goes down into: the Japanese Wikipedia's article on [ダンジョン](https://ja.wikipedia.org/wiki/%E3%83%80%E3%83%B3%E3%82%B8%E3%83%A7%E3%83%B3) (the dungeon of a game) says that in
Japanese it is often called 地下迷宮, an underground labyrinth, or simply 迷宮. The everyday word for a maze to draw a line through, on paper, is 迷路 (*meiro*); 迷宮 is the one for a labyrinth you can be lost in. (The sources were read on 2026-10-01.)

*迷宮*（Meikyuu、「めいきゅう」）は日本語でラビリンスのことです。「迷」の字は、[Wiktionary](https://en.wiktionary.org/wiki/%E8%BF%B7) では道に迷う、戸惑うという意味で、「宮」は[宮殿や神社](https://en.wiktionary.org/wiki/%E5%AE%AE)です。つまり、人を迷わせる宮殿です。Wiktionary の[迷宮](https://en.wiktionary.org/wiki/%E8%BF%B7%E5%AE%AE)の項は「maze, labyrinth」とし、「迷宮入り」（事件が解決しないこと）のようなたとえの意味にも触れています。日本のゲームでは、プレイヤーが下りていく場所を指す言葉でもあります。日本語版 Wikipedia の[ダンジョン](https://ja.wikipedia.org/wiki/%E3%83%80%E3%83%B3%E3%82%B8%E3%83%A7%E3%83%B3)の記事は、日本語では地下迷宮、または単に迷宮とよく呼ぶと書いています。紙に線を引いて解く迷路を指す日常の言葉は*迷路*（meiro）で、迷宮は中で迷い込むようなラビリンスを指す言葉です。（出典は2026年10月1日に読みました。）

## Where it comes from, and where it is used / 由来と使用先

Meikyuu is a package of the family that [itsutsu.com](https://itsutsu.com)'s games are built from. The maze algorithms are the standard ones in the literature, written here from their descriptions: Jamis Buck's
[recap of maze algorithms](https://weblog.jamisbuck.org/2011/2/7/maze-generation-algorithm-recap) and his book [*Mazes for Programmers*](https://pragprog.com/titles/jbmaze/mazes-for-programmers/), and Walter Pullen's
[Think Labyrinth](https://www.astrolog.org/labyrnth/algrithm.htm) for the vocabulary of textures. Only prose was read, never anyone's code, and `docs/MAZES.md` links all of it. The arrow puzzles are a genre of
tapping puzzle; this package's rules and its way of making them backwards are its own.

Meikyuu は、[itsutsu.com](https://itsutsu.com) のゲームの土台になっているパッケージファミリーの1つです。迷路の生成方法は文献にある標準的なもので、説明を読んで、このパッケージ用に書いたものです。Jamis Buck の[迷路アルゴリズムのまとめ](https://weblog.jamisbuck.org/2011/2/7/maze-generation-algorithm-recap)と著書 [*Mazes for Programmers*](https://pragprog.com/titles/jbmaze/mazes-for-programmers/)、質感の用語は Walter Pullen の [Think Labyrinth](https://www.astrolog.org/labyrnth/algrithm.htm) です。読んだのは文章だけで、他人のコードは読んでいません。`docs/MAZES.md` にすべてのリンクがあります。矢印パズルはタップするパズルの一種で、このパッケージのルールと後ろ向きに作る方法は独自のものです。

### Used by / 使っているサイト

Nobody is listed yet. Using Meikyuu in something? Open an *Add my project* issue and we will add you.

まだ載っているサイトはありません。Meikyuu を何かに使っていますか？ *Add my project* の issue を開いていただければ、ここに追加します。

### The family / ファミリー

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

## Development / 開発

`pnpm check` is the gate. It, the other commands and the screenshot baselines are in [development.md](docs/guides/development.md).

確認には `pnpm check` を使います。このコマンドと、そのほかのコマンド、基準画像については次のガイドにあります：[日本語版](docs/guides/ja/development.md)。

## Contributing / 開発への参加

See [CONTRIBUTING.md](./CONTRIBUTING.md). The commands are under [Development](#development--開発).

[CONTRIBUTING.md](./CONTRIBUTING.md) をご覧ください。コマンドは[開発](#development--開発)にあります。

Please follow the [code of conduct](./CODE_OF_CONDUCT.md). A recipe that makes the builder run for long or use a great deal of memory, or markup that gets out of the drawing, is for the [security policy](./SECURITY.md), not a public issue.

[行動規範](./CODE_OF_CONDUCT.md)に従ってください。作成に長い時間や大量のメモリを使わせるレシピや、描画の外に出るマークアップは、公開の issue ではなく[セキュリティポリシー](./SECURITY.md)に従って報告してください。

## Changes / 変更

See [CHANGELOG.md](./CHANGELOG.md).

[CHANGELOG.md](./CHANGELOG.md) をご覧ください。

The latest release, 3.5.0, adds tags to the levels, searched through the new `catalogue` entry, and puts this README in two languages; 3.4.0 added French to the board's words.

最新のリリース 3.5.0 では、問題にタグを付けて新しい `catalogue` エントリーで探せるようにし、この README を英語と日本語にしました。3.4.0 では盤の言葉にフランス語が加わりました。

## Licence / ライセンス

MIT, © John Morris. The levels are part of the package and under the same licence.

MIT ライセンスです。© John Morris。問題はパッケージの一部で、同じライセンスです。
