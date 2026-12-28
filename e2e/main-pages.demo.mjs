import process from "node:process";

import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { serve } from "./demo.mjs";

const views = [
  {
    name: "maze",
    path: "/?kind=maze&level=12&lang=en&help=off",
    ready: '#board[data-ready="true"] svg[viewBox]',
    viewport: { width: 1280, height: 1440 },
  },
  { name: "builder", path: "/builder.html?lang=en", ready: "#bld-stage meikyuu-board svg[viewBox]" },
  {
    name: "embed",
    path: "/embed/?kind=arrows&level=6&size=small&theme=light&lang=en",
    ready: "meikyuu-board svg[viewBox]",
    viewport: { width: 390, height: 700 },
  },
  { name: "docs", path: "/docs/index.html", ready: "main h1" },
];

test.use({ colorScheme: "light" });

async function openView(page, view) {
  await serve(page);
  await page.goto(view.path);
  await expect(page.locator(view.ready).first()).toBeVisible();
  await page.evaluate(async () => {
    await document.fonts.ready;
    // Axe samples the current colours, including those in a transition.
    const running = document
      .getAnimations()
      .filter(
        (animation) =>
          animation.playState === "running" && Number.isFinite(animation.effect?.getComputedTiming().endTime),
      );
    await Promise.allSettled(running.map((animation) => animation.finished));
  });
}

const tabs = [
  { name: "how to play", path: "/?lang=en&help=off#how", ready: "#how .fam-facts dd" },
  { name: "shapes", path: "/?lang=en&help=off#forms", ready: "#solid-board canvas" },
  { name: "use it", path: "/?lang=en&help=off#embed", ready: "#embed-panel" },
];

for (const view of [...views, ...tabs]) {
  test(`${view.name} has no axe violations`, async ({ page }) => {
    await openView(page, view);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(
      violations.flatMap(({ id, nodes }) =>
        nodes.map(({ target, failureSummary }) => ({ id, target, failureSummary })),
      ),
    ).toEqual([]);
  });
}

for (const view of views) {
  test(`${view.name} matches the screenshot`, async ({ page }, testInfo) => {
    test.skip(
      testInfo.project.name !== "chromium-desk" || process.platform !== "linux" || process.arch !== "arm64",
      "Baselines use desktop Chromium on the Linux ARM64 CI image",
    );
    if (view.viewport !== undefined) await page.setViewportSize(view.viewport);
    await openView(page, view);
    await expect(page).toHaveScreenshot(`${view.name}.png`, { animations: "disabled" });
  });
}
