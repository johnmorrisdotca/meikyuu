---
title: "見た目の変更と制限"
section: explanation
order: 11
description: "色のプロパティとライト、ダークの値、そして制限の一覧です。"
---

## 見た目の変更

特定のブランドの色は使っていません。描画と遊べる盤の色はカスタムプロパティで決まり、ページは変えたいものだけを指定します。初期の盤 `paper` は、端末のライトとダークの設定に従います。`<html>` に `data-theme="light"` か `"dark"` を付けると固定できます。paper 以外の名前の付いた盤（`wood`、`green`、`blue`、`red`、`black`）は、紙、壁、枠、点の色を描画に直接指定するので、自分で指定する場合は盤を `paper` のままにしてください。線の色（`trail`）は、どの盤でも名前（`green`、`blue`、`red`、`violet`、`orange`）か CSS の色で選びます。

**描画**（`drawMaze`、`drawArrows`）の `.meikyuu` のカスタムプロパティです。ダークの値は `paper` の盤に使います。

| プロパティ | 色を付けるもの | ライト | ダーク |
| --- | --- | --- | --- |
| `--mk-paper` | 紙 | `#fbf8f1` | `#262a27` |
| `--mk-wall` | 壁（ゴールと鍵の縁取りも） | `#1f2320` | `#ece8dc` |
| `--mk-frame` | 形を囲む枠 | `#a98954` | `#6b5632` |
| `--mk-trail` | プレイヤーが引く線 | `#2e8b57` | `#6fcf97` |
| `--mk-start` | スタートと、入口の扉 | `#2f7a4f` | `#6fcf97` |
| `--mk-goal` | ゴール、出口の扉、表示した解答、解けた線 | `#e0b43b` | 同じ |
| `--mk-key` | 鍵 | `#e0b43b` | 同じ |
| `--mk-hint` | ヒントで光る区間 | `#f2a900` | 同じ |
| `--mk-bad` | 戻るように促すヒントと、ぶつかった矢 | `#b5452c` | 同じ |
| `--mk-stone` | 石（線の隣に置くビー玉） | `#4b5d8f` | `#b3c0ea` |
| `--mk-stone-edge` | 石の縁 | `#161c33` | `#0e1220` |
| `--mk-dot` | 矢印の盤の薄い点 | `rgba(0,0,0,.14)` | `rgba(255,255,255,.14)` |
| `--mk-ink` | 盤の上に自分の文字を描くページ向けの色。描画はまだ使っていません | `#1f2320` | `#ece8dc` |

**遊べる盤**（`mountMeikyuu` と `<meikyuu-board>`）は、描画のプロパティに加えて、`.meikyuu-play` の8つのプロパティを使います。

| プロパティ | 色を付けるもの | ライト | ダーク |
| --- | --- | --- | --- |
| `--mkp-ink` | 文字、フォーカスの輪、選んだタブ | `#1f2320` | `#ece8dc` |
| `--mkp-muted` | 盤の下の言葉 | `#666a63` | `#a09d93` |
| `--mkp-rule` | 枠線 | `#ddd6c6` | `#3a3d38` |
| `--mkp-surface` | ボタン | `#fbf8f1` | `#1d201e` |
| `--mkp-accent` | ハートと、盤の下の言葉の警告 | `#b5452c` | `#ff8a6b` |
| `--mkp-good` | 解けた後の進み具合の行 | `#2f7a4f` | `#6fcf97` |
| `--mkp-gutter` | 箱の両側に残るページの余白（`gutter` で指定） | `24px` | 同じ |
| `--mkp-reserve` | 箱以外に画面が持つもの（`reserve` で指定） | `200px` | 同じ |

```css
.meikyuu { --mk-goal: #d94f70; --mk-hint: #3b82f6; }
.meikyuu-play { --mkp-accent: #8a1c1c; }
```

デモのページが実際の例です。緑のフェルトと布の模様はファミリー共通のスタイルシート（[`@johnmorrisdotca/kazoku-ui`](https://github.com/johnmorrisdotca/kazoku-ui) の `family.css`）で、兄弟パッケージのどのデモでも同じものです。動きを減らす設定では、盤の何も動きません。

## 制限

これらはすべてテストで確かめていて、名前のあるものはエクスポートしています。

| 制限 | 値 | 指定する場所 |
| --- | --- | --- |
| 問題 | 迷路1,024、矢印300、ミックス100 | `MEIKYUU_MAZE_LEVELS`, `MEIKYUU_ARROW_LEVELS`, `MEIKYUU_MIXED_LEVELS` |
| 縦長の問題 | 1,536。256問ずつの6つの大きさ（横6から20マス、2:3） | `MEIKYUU_TALL_LEVELS`, `MEIKYUU_TALL_SIZES` |
| 超巨大な問題 | 256。128問ずつの2つの一覧：正方形（9,500から12,000マス）と縦長（横64、縦96、2:3） | `MEIKYUU_COLOSSAL_LEVELS`, `MEIKYUU_COLOSSAL_TALL_LEVELS` |
| 立体の問題 | 5,760。18種類の立体に、5つの大きさで64問ずつ（60から4,860マス）。レシピは最大10,000マス | `MEIKYUU_SOLID_LEVELS`, `MEIKYUU_MOST_SOLID_CELLS` |
| 石 | 線から1か2マス以内（初期値2）。初期の数は少なめ（3個と、横100マスごとに1個追加）か、無制限 | `stoneLimitFor`, `MEIKYUU_STONE_REACH_MOST` |
| 一覧で一番大きい迷路 | 8,923マス（問題943）。一番小さいのは15マス（問題1） | `levelOf("maze", n).cells` |
| 迷路の大きさの呼び方 | 小は150マス未満、中は800未満、大は4,000未満、特大はそれ以上 | `sizeOf`, `MEIKYUU_SIZES` |
| レシピの大きさ | 1辺2以上で、並べるのは最大40,000マス（正方形から切り抜いた形は正方形全体を数えます）。一番大きい問題の19,321の2倍強。`parseRecipe` はそれより多いものを拒否します | `MEIKYUU_MOST_CELLS`, `layoutCells` |
| レシピの鍵 | 10。1つの問題で使う鍵の最大数の2倍 | `MEIKYUU_MOST_KEYS` |
| 矢印の盤の大きさ | 最大4,000マス。一番大きい問題の1,849の2倍強 | `MEIKYUU_MOST_ARROW_CELLS`, `parseArrowRecipe` |
| 形、遊び方、生成方法 | 13の形、4つの遊び方、7つの生成方法（Eller は正方形の迷路だけ） | `MEIKYUU_SHAPES`, `MEIKYUU_MODES`, `MEIKYUU_ALGORITHMS` |
| 矢印の盤 | 8種類の絵 | `ARROW_SHAPES` |
| 矢印パズルのハート | 3 | `ARROW_HEARTS` |
| 難しさの尺度の手間 | 9から5,400。1から100の評価にします | `EFFORT_LEAST`, `EFFORT_MOST`, `ratingOf` |
| 点（迷路を遊ぶ難しさ） | 0から100。問題は少なくとも `MEIKYUU_LEAST` | `difficultyOf`, `isTooEasy` |
| 盤の横のページ | 両側に24px以上。縮小すると72pxまで広がります | `MEIKYUU_GUTTER`, `MEIKYUU_GUTTER_MAX` |
| 盤の拡大の範囲 | 1マスが72ピクセルになるまで拡大し、迷路全体が収まるまで縮小します | `MOST_CELL_PIXELS`, `scaleLimits` |

何千マスもの迷路は、ページ上でタイルに分け、画面に出ている壁だけを描きます。大きな迷路もスマートフォンでなめらかに動きます。
