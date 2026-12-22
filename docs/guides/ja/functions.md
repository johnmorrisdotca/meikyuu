---
title: "エントリーポイントと関数"
section: how-to
order: 3
description: "エントリーポイント、格子、ただの関数、サーバー、最初に覚える呼び出しです。"
---

エントリーポイントがあるので、ページは使うものだけを読み込みます。

| エントリー | 内容 |
| --- | --- |
| `@johnmorrisdotca/meikyuu` | ルールと生成。ページは不要：格子、生成方法、迷路、難しさの測定、ゲーム、矢印、ミックスパズル、レシピのコード |
| `@johnmorrisdotca/meikyuu/draw` | 迷路や矢印の盤を SVG の文字列にする機能、盤と線の色、スタイル、英語、日本語、フランス語の言葉 |
| `@johnmorrisdotca/meikyuu/play` | `mountMeikyuu`、遊べる盤のスタイル、音、拡大と移動の計算 |
| `@johnmorrisdotca/meikyuu/element` | `<meikyuu-board>` のクラス |
| `@johnmorrisdotca/meikyuu/element/define` | ページにタグを登録します（読み込むだけで働きます） |
| `@johnmorrisdotca/meikyuu/levels` | 番号付きの3つの問題の一覧と、問題の検索 |
| `@johnmorrisdotca/meikyuu/levels/tall` | 6つの大きさの、縦長の迷路の問題1,536 |
| `@johnmorrisdotca/meikyuu/levels/colossal` | 超巨大な迷路の問題256（約1万マス）：正方形128と縦長128 |
| `@johnmorrisdotca/meikyuu/levels/legacy` | 1.0.0の迷路の問題1,000と、それぞれの移動先 |
| `@johnmorrisdotca/meikyuu/3d` | 立体の表面の迷路。ページは不要：立方体、球、三角形の立体のグラフ、その上の迷路、難しさ、回した立体が絵のどこに来るか、ある点がどのマスか、確認機能、静止画の SVG |
| `@johnmorrisdotca/meikyuu/3d/play` | `mountSolid`：どの要素でも、回して線を引ける立体。ボタン、言葉、イベント付き |
| `@johnmorrisdotca/meikyuu/3d/levels` | 最初の5つの立体（立方体、球、正四面体、正八面体、正二十面体）の問題：5つの大きさに64問ずつ |
| `@johnmorrisdotca/meikyuu/3d/levels/dice` | 残り7種類のサイコロの問題：三角柱（d3）、d10、2種類の d12、d16、d24、d30 |
| `@johnmorrisdotca/meikyuu/3d/levels/shapes` | 6つの形の問題：箱、十字、輪、トーラス、星、ハート |
| `@johnmorrisdotca/meikyuu/3d/levels/all` | すべての立体の問題5,760を1つのファイルにまとめたもの（1つの立体だけを出すページは、その立体だけを読みます） |
| `@johnmorrisdotca/meikyuu/3d/levels/recipes` | 5,760の立体の問題のレシピだけ（50 KB）。サーバーがどれがどれかを伝えるためのもの |

```ts
import { buildMaze, carveMaze, gridOf, MEIKYUU_SHAPES } from "@johnmorrisdotca/meikyuu";

const maze = buildMaze({ shape: "hexagon", w: 6, h: 6, algorithm: "kruskal", mode: "centre-out", seed: 3 });
maze.grid.cells;                 // 127
maze.links[maze.start];          // the cells the start is joined to
maze.exit;                       // { cell, side }: the door in the outer wall
```

`gridOf(shape, w, h)` はマスのつながり（`Grid`）です。各マスの `neighbours`（隣）、`sides`（それぞれの境の壁）、ある点のマスを返す `at(x, y)` があります。自分の形は、それを作る関数として用意します。次に `carveMaze(grid, algorithm, random)` がその上に完全迷路を作ります。`isPerfect` で確認できます。

## ゲームを関数で扱う

迷路に引く線はゲームで、どの操作も新しいゲームを返すただの関数です。そのため、サーバー、ページ、テストが同じルールで動きます（`newMazeGame`、`pressMaze`、`dragMaze`、`liftMaze`、`hintMaze`。矢印は `newArrowGame` と `tapArrow`、ミックスは `buildMixed`）。呼び出しと例は [docs/PLAYING.md](../../PLAYING.md#the-game-as-functions) にあります。

問題を信頼したいサーバーは、レシピを受け取り、ページなしで迷路を作り直します。

```ts no-check
import { buildMaze, parseRecipe, solutionOf } from "@johnmorrisdotca/meikyuu";

const recipe = parseRecipe(codeFromTheBrowser);        // null when it is not a recipe
if (recipe === null) throw new Error("not a maze this site makes");   // also null for a maze past MEIKYUU_MOST_CELLS
const solution = solutionOf(buildMaze(recipe));        // the one way through, cell by cell
```

（レシピは自分の大きさを含むので、`parseRecipe` は `MEIKYUU_MOST_CELLS` より多いマスを並べるものや、`MEIKYUU_MOST_KEYS` より多い鍵を求めるものを、何も作る前に拒否します。もっと低い上限にしたいサーバーは、`layoutCells(recipe.shape, recipe.w, recipe.h)` を自分で確認してください。）

## 最初に覚える呼び出し

| 呼び出し | 働き |
| --- | --- |
| `buildMaze(recipe)` | レシピから、どのブラウザでも Node でも同じ迷路を作る |
| `solutionOf(maze)`, `measureMaze(maze)`, `isPerfect(maze)` | ただ1つの道、迷路の難しさ、完全迷路かどうか |
| `newMazeGame(maze)`, `pressMaze`, `dragMaze`, `liftMaze`, `undoMaze`, `hintMaze` | 迷路に引く線を、ただの関数で扱う |
| `levelOf(kind, number)`, `findMazeLevels(query)` | 番号付きの問題の一覧と、問題の検索 |
| `drawMaze(maze, options?)`, `drawArrows(board, options?)` | 迷路や矢印の盤を SVG の文字列にする |
| `mountMeikyuu(element, options?)` and `<meikyuu-board>` | 要素の中で遊ぶ盤、またはタグ1つ |
