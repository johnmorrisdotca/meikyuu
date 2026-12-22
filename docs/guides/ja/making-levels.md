---
title: "問題の作り方"
section: how-to
order: 10
description: "番号付きの一覧の生成、点付け、保存の方法です。"
---

## 問題の作り方

`pnpm levels` は `scripts/meikyuu-levels.ts` を実行し、`src/levels/mazes.data.ts` を書きます（約1分半）。`node scripts/meikyuu-tall.ts` は `tall.data.ts` を（約1分）、`node --experimental-strip-types scripts/meikyuu-colossal.ts` は `colossal.data.ts` を（約6分）、`node scripts/meikyuu-arrows.ts` は `arrows.data.ts` と `mixed.data.ts` を（約1分）書きます。すべてシードを使うので、同じ実行は同じファイルになります。最後に `pnpm levels:rescore`（`scripts/meikyuu-rescore.ts`）を実行すると、全問題の点を付け直し、各一覧を点の順に並べます。3.0.0までは、大きさごとの順番は1.0.0の一覧の位置のままでした（`scripts/meikyuu-levels.ts`）。縦長の各大きさは、256段で少しずつ難しくなります（`scripts/levels-list.ts`）。`node scripts/levels-facts.ts [--capacity]`、`levels-trees.ts`、`phone-fit.mjs`、`levels-charts.mjs` は、`docs/LEVELS.md` の表と図を出力します。
一度公開した問題の番号は変わりません。公開した一覧は末尾に追加するだけで、書き換えません。**ただし、そう明記するリリースは例外です**。2.0.0は117か所に新しい迷路を入れ、末尾の40問を削り、3.0.0はすべての一覧を新しい点の順にしました（CHANGELOG.md）。`@johnmorrisdotca/meikyuu/levels/legacy` で、1.0.0の各問題が今どこにあるかがわかります。
