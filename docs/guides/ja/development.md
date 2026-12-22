---
title: "パッケージの開発"
section: how-to
order: 13
description: "確認コマンド、そのほかのコマンド、基準画像です。"
---

## 開発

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

`vitest.config.ts` の網羅率の下限は、引き上げることしかできません。ブラウザは `pnpm exec playwright install chromium webkit` で手元にインストールします。スクリーンショットの基準画像は、CI と同じ Linux ARM64 の `mcr.microsoft.com/playwright:v1.63.0-noble` にあるパソコン用 Chromium で撮ります。そのイメージで基準画像を更新するには、`MEIKYUU_TEST_PORT=8776 pnpm test:demo e2e/main-pages.demo.mjs --project=chromium-desk --grep screenshot --update-snapshots` を実行します。

画像に関するコマンドがあと2つあります。`pnpm test:readme` はこの README の TypeScript と JavaScript の例をすべて型確認して実行し、`pnpm screenshots:readme` は README の画像を `docs/images` に撮り直します（先にデモをビルドします）。`pnpm pictures:levels` は `docs/LEVELS.md` に載せる縦長の迷路の画像を撮り直します。画像は管理者の Mac で撮り、見た目が変わったときだけ撮り直します。README の画像は `docs/images` にあり、npm でインストールするパッケージには含まれません。
