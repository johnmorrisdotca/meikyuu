---
title: "そのほかの使用例"
section: how-to
order: 9
description: "何もないページ、関数のゲーム、ヒント、矢印、立体、自分の色の例です。"
---

それぞれの使い方は [`examples/`](../../../examples) のファイルになっていて、npm でまとめた形のパッケージに対してビルド、型の確認、実行のいずれかをします（`pnpm test:usage`）。各ガイドには同じ内容がそのまま載っています：[スクリプトタグ](html-and-cdn.md)、[iframe](embed-in-an-iframe.md)、[Vite と webpack](bundlers.md)、[React、Vue、Svelte、Angular](frameworks.md)、[TypeScript と Node](typescript-and-node.md)。

Angular（`CUSTOM_ELEMENTS_SCHEMA` を使うスタンドアロンコンポーネント）、Next.js などのサーバーでレンダリングするフレームワーク（define エントリーはクライアントコンポーネントから読み込むか、エフェクトの中で `mountMeikyuu` を呼びます）は [docs/FRAMEWORKS.md](../../FRAMEWORKS.md) にあります。

例とその出力は、README の[使用例](../../../README.md#examples--使用例)にまとめています。

## 何もないページ

これをファイルに保存して開くだけです。スクリプト1つとタグ1つで、問題40を、タッチかマウスで線を引いて解けます。

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>A maze</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/meikyuu@3/dist/element-define.js"></script>
<meikyuu-board level="40" board="wood" tap></meikyuu-board>
```

## 関数で遊ぶ

迷路に引く線はゲームで、どの操作も新しいゲームを返すただの関数です。そのため、サーバー、ページ、テストが同じルールで動きます。スタートからゴールまでの道をマスごとに引くと、ゲームは解けたと答えます。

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

## ヒントをもらう

`hintMaze` は正しい道の次の区間を教え、線が間違った分かれ道に入っていた場合は、先にどこまで戻るかも教えます。

```ts
import { buildMaze, dragMaze, hintMaze, newMazeGame, pressMaze, solutionOf } from "@johnmorrisdotca/meikyuu";
import { MEIKYUU_MAZE_LEVELS } from "@johnmorrisdotca/meikyuu/levels";

const maze = buildMaze(MEIKYUU_MAZE_LEVELS[11].recipe);
const way = solutionOf(maze);
const game = dragMaze(pressMaze(newMazeGame(maze), way[0]), way[1]);
console.log(hintMaze(game).cells.length > 0);              // → true
```

## 矢印パズル

矢をタップすると、邪魔がなければ、矢は先の向く方向へ盤の外に出ていきます。ほかの矢が邪魔なら、ぶつかってハートが1つ減ります。問題は300あり、どれもすべての矢を出せるように後ろ向きに作っています。

```ts
import { MEIKYUU_ARROW_LEVELS } from "@johnmorrisdotca/meikyuu/levels";

console.log(MEIKYUU_ARROW_LEVELS.length);                  // → 300
console.log(MEIKYUU_ARROW_LEVELS[0].recipe.shape);         // → square
```

## 立方体の迷路

立方体、球、三角形でできた立体の表面全体に作る完全迷路で、ドラッグで回します（[立体の迷路](ways-and-levels.md#立体の迷路)をご覧ください）。

```ts no-run
import { mountSolid } from "@johnmorrisdotca/meikyuu/3d/play";

mountSolid(document.getElementById("here")!, { recipe: "cube:6:prim:48213", tap: true });
```

## 自分好みの見た目

色はすべて `.meikyuu` の CSS 変数で、盤、線の色、壁の太さはオプションです（一覧は[見た目の変更](reference.md#見た目の変更)にあります）。

```css
.meikyuu { --mk-paper: #fbf8f1; --mk-trail: #2f7a4f; }
```
