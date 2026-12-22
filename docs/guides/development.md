---
title: "Developing the package"
section: how-to
order: 13
description: "The gate, the other commands and the screenshot baselines."
---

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

Two more commands belong to the pictures: `pnpm test:readme` type-checks and runs every TypeScript and JavaScript example in this README, and `pnpm screenshots:readme` retakes the README's pictures into `docs/images` (it builds the demo first); `pnpm pictures:levels` retakes the tall mazes' pictures that `docs/LEVELS.md` shows. The pictures are taken on the maintainer's Mac and are retaken only when the look changes; the README's are in `docs/images` and are not in the package that npm installs.
