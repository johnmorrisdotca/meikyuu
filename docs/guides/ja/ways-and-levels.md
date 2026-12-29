---
title: "遊び方、問題、ページで遊ぶ"
section: explanation
order: 4
description: "遊び方、形、難しさ、特別な問題、ページで遊ぶ方法です。"
---

## 遊び方

遊び方は問題ごとに決めて持つ項目で、形から推測しません。`enter-leave`、`to-goal`、`centre-out`、`keys` です（`mode`）。迷路のほかに2種類あり、それぞれ別の問題の一覧があります（`MeikyuuKind`：`maze`、`arrows`、`mixed`）。矢印パズルは矢をタップすると盤の外へ出ていくもので、ミックスパズルは、迷宮を解くまで一部の矢に鍵がかかっているものです。4つの遊び方と2種類は [The ways to play](../../WAYS_TO_PLAY.md) で説明しています。

## 形

迷路はマスのつながりの上に作るので、どんなものにも作れます。四角（`square`）、六角（`hex`）、三角（`triangle`）、円（`circle`）はそれぞれ独自のつながりで、`heart`、`leaf`、`star`、`ring`、`diamond`、`cross`、`moon`、`hexagon`、`pyramid` は、そのどれかから形を切り抜いたものです。7つの生成方法（`MeikyuuAlgorithm`：`backtracker`、`hunt`、`growing`、`prim`、`kruskal`、`wilson`、`eller`）は、それぞれ独自の質感の完全迷路を作ります。2つの表は [The shapes and the algorithms](../../SHAPES.md) にあり、`docs/MAZES.md` には調べた内容があります。

## 問題と難しさの測り方

迷路の問題は1,024、矢印の問題は300、ミックスの問題は100あり、縦長の迷路の問題1,536は別の一覧です（下で説明します）。迷路の一覧は、小、中、大、特大の順の4つの大きさで、それぞれ256問です。同じ大きさの中では、どの問題も前の問題以上の点になります（点は下で説明し、サイトでは丸の数として表示します）。矢印とミックスはそれぞれ1つの一覧で、解くのに必要な手間の順です。
問題は `square:12x9:wilson:to-goal:48213`（形、大きさ、生成方法、遊び方、シード）や `heart:25:prim:keys-3:7` のようなレシピで、絵ではありません。生成器の選択はすべてシード付きの整数の乱数列（mulberry32）から来て、図形の計算からは来ないので、レシピはどのブラウザでも毎回同じ迷路を作ります。一覧は手元で `scripts/meikyuu-levels.ts` と `scripts/meikyuu-tall.ts` で作り、`scripts/meikyuu-rescore.ts` で点の順に並べ、`src/levels/` にデータとして置きます。`docs/LEVELS.md` に、大きさと3分の1ごとの問題、難しさ、あとどれだけ作れるか、1.0.0の一覧がどうなったかの表があります。

- **小さくてすぐ解けるものが最初、大きくて時間がかかるものが最後**：問題1は15マスの迷路で、問題1,024は8,911マスです。256問が小（150マス未満）、256問が中（800未満）、256問が大（4,000未満）、256問が特大です。1つの大きさは16問ずつの16ページで、その3分の1ずつ（86、85、85問）がやさしい、ふつう、難しいです。
- **混ざって出てきます**：形と遊び方は、小の一覧が進むにつれて順に登場します（最初は四角、次に円、六角、三角、そして切り抜いた形が1つずつ。最初は入口から出口、次にゴール、中心、鍵）。どの大きさにもすべてが含まれます。
  形ごとの迷路の問題数：四角 156、六角 90、円 85、三角 77、ハート 74、葉 74、大六角形 74、ピラミッド 73、ひし形 72、星 67、十字 66、輪 65、月 51。遊び方ごと：`to-goal` 268、`centre-out` 262、`keys` 253、`enter-leave` 241。
- **難しさは2回測ります**：`measureMaze` は通路だけを整数で数え（正しい道のマス、その分かれ道、間違った枝、行き止まり、`river`、鍵のための回り道）、描くマス数の見積もりである `effort` にまとめます。道そのものに、間違った曲がり（分かれ道で人は半分の確率で間違え、行き止まりまで行って戻ります）、分かれ道ごとに2、鍵を足します。`ratingOf` は、手間が2倍になるたびに同じ量だけ増える1から100の尺度に直します。
- **点も付けます**（`difficultyOf`、0から100）：手間はほとんど大きさです。点には、同じ大きさの2つの迷路がやさしいか難しいかを決める要素（分かれ道、*まっすぐな勘*が外れる分かれ道、むだに描くマス、一番長い間違った枝、曲がり）を加え、そこに**解答が地図のどれだけを通るか**（`coverageOf`）を掛けます。地図全体を横切る解答はその点のまま、すみにとどまる解答は半分になります。まっすぐな勘で抜けられる迷路は問題にしません（`isTooEasy`）。選び方と全問題の点は `docs/LEVELS.md` にあります。ファミリー共通の決まりは [LEVELS-STANDARD.md](https://github.com/johnmorrisdotca/.github/blob/main/LEVELS-STANDARD.md) です。
- **ビルドのたびに確認します**：どの問題もレシピから作り直し、一覧のとおりのマス数の完全迷路であること、手間と点が一覧のとおりであること、やさしすぎないこと、ゲーム自体のルールで道を引くと解けることを確かめます。また、同じ大きさの中で点が下がることはありません。

```ts no-check
import { levelOf, findMazeLevels, MEIKYUU_ARROW_LEVELS } from "@johnmorrisdotca/meikyuu/levels";

levelOf("maze", 40);                                   // { number, code, recipe, effort, rating, cells }
findMazeLevels({ shape: "heart", mode: "keys" });      // the heart levels you collect keys in
mazeLevelOfSize("medium", 40);                         // level 40 of the 256 medium mazes
MEIKYUU_ARROW_LEVELS[0].recipe;                        // { shape: "square", w: 3, h: 4, longest: 2, seed: …, … }
```

## 超巨大な迷路

別の一覧が2つ、専用のエントリー（`/levels/colossal`）にあります。約1万マスの正方形の迷路128問と、横64、縦96の縦長128問で、どれもレシピからどこでも同じ迷路を作ります。

オプション、数値、すべての例は [docs/MORE-MAZES.md](../../MORE-MAZES.md#colossal-mazes) にあります。

## 石

あきらめた通路の、線の隣に置くビー玉（`stones` オプション）です。線はそこに入れません。大きな迷路の手助けで、ペンにはならず、線から `reach` マス以内にしか置けません。

オプション、数値、すべての例は [docs/MORE-MAZES.md](../../MORE-MAZES.md#stones) にあります。

## 立体の迷路

18種類の立体の表面全体に作る完全迷路です（`/3d`、`/3d/play`、`/3d/levels`）。サイコロ（d3、d4、d6、d8、d10、2種類のd12、d16、d20、d24、d30）と形（地球儀、箱、立方体の十字、輪、トーラス、星、ハート）で、問題は5,760あります。キャンバスに描き、線から離れたところをドラッグして回します。線の先が見え続けるように、立体はひとりでにも回ります。

デモで立方体を選び、**立方体の下の段を回す**を押します。下の段を左右に回して、2つの印を合わせます。緑のスタートから、つながった道を通ってゴールまで線を引きます。下の段に入った後でもう一度回すには、線を上の段まで戻します。やり直すと下の段も元の位置に戻ります。

オプション、数値、すべての例は [docs/SOLID-MAZES.md](../../SOLID-MAZES.md#mazes-over-a-solid) にあります。

## 縦長の迷路、回転、タッチ

横2列に対して縦3行の縦長の問題が1,536あります。横に広い画面ではひとりでに横向きになり、迷路も、引いた線も変わりません。スマートフォンを縦に持つと、幅が高さの約3分の2の場所が残るので、縦長の問題は2:3で、盤の横にはスクロールできるページの余白がいつも残ります。

オプション、数値、すべての例は [docs/MORE-MAZES.md](../../MORE-MAZES.md#tall-mazes-turning-and-touch) にあります。

## ページで遊ぶ

```ts no-run
import { mountMeikyuu } from "@johnmorrisdotca/meikyuu/play";

const board = mountMeikyuu(document.getElementById("here")!, { kind: "maze", level: 40, tap: true, sound: false });
board?.host.addEventListener("meikyuu-solve", (event) => console.log((event as CustomEvent).detail));
board?.load({ kind: "arrows", level: 5 });   // another puzzle in the same box
```

盤は指かマウスで線を引いて遊びます（壁で線は止まり、戻るように引くと短くなります）。ピンチやホイールで拡大し、ヒントの助けを借り、もどすで取り消せます。解けたときのメッセージは、タップ、閉じるボタン、Escape で消せます。起きたことは `meikyuu-move`、`meikyuu-solve`、`meikyuu-key`、`meikyuu-unlock`、`meikyuu-bump`、`meikyuu-lose`、`meikyuu-stones` のイベントで知らせます。タグは `<meikyuu-board>` で、オプションは属性です（`kind` と `level`、または `recipe`。`board`、`trail`、`tap`、`hints`、`sound`、`controls`、`zoom`、`lang`、`ratio`、`orientation`、`gutter`）。それぞれの動き、すべてのオプション、ハンドルのメソッド、要素の属性は [docs/PLAYING.md](../../PLAYING.md#playing-it-in-a-page) にあります。
