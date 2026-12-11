// @vitest-environment happy-dom

import { afterEach, beforeAll, expect, it, vi } from "vitest";

import { defineBoard, type MeikyuuBoard } from "./element.ts";
import { levelOf } from "./levels.ts";
import { MEIKYUU_STRINGS } from "./strings.ts";

beforeAll(() => defineBoard());
afterEach(() => document.body.replaceChildren());

function board(): MeikyuuBoard {
  return document.createElement("meikyuu-board") as MeikyuuBoard;
}

it("updates language and controls without losing play or keeping an old host callback", async () => {
  const element = board();
  const firstMove = vi.fn();
  const secondMove = vi.fn();
  const load = vi.fn();
  element.level = 12;
  element.lang = "en";
  element.options = { onMove: firstMove };
  element.addEventListener("meikyuu-load", load);
  document.body.append(element);
  const player = element.mount!;
  const start = player.mazeGame()!.maze.start;
  const drawing = element.querySelector(".mk-box")!;
  const enter = () => drawing.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));

  enter();
  expect(player.mazeGame()?.path).toEqual([start]);
  expect(firstMove).toHaveBeenCalledTimes(1);

  element.options = { onMove: secondMove };
  element.lang = "ja";
  element.hints = false;
  await Promise.resolve();
  expect(element.mount).toBe(player);
  expect(player.mazeGame()?.path).toEqual([start]);
  expect(element.querySelector("[data-action=undo]")?.textContent).toBe(MEIKYUU_STRINGS.ja.undo);
  expect(element.querySelector<HTMLButtonElement>("[data-action=hint]")?.hidden).toBe(true);

  element.undo();
  expect(player.mazeGame()?.path).toEqual([]);
  enter();
  expect(firstMove).toHaveBeenCalledTimes(1);
  expect(secondMove).toHaveBeenCalledWith(expect.objectContaining({ kind: "maze", level: 12, cells: 1 }));
  expect(load).toHaveBeenCalledTimes(1);
});

it("shows an invalid daily date and recovers when an explicit recipe is supplied", async () => {
  const element = board();
  const errors = vi.fn();
  element.addEventListener("meikyuu-error", errors);
  element.daily = "2026-02-30";
  document.body.append(element);

  expect(element.mount).toBeNull();
  expect(element.querySelector('[role="status"]')?.textContent).toMatch(/UTC date/);
  expect(errors).toHaveBeenCalledTimes(1);

  const level = levelOf("arrows", 6)!;
  element.recipe = level.code;
  await Promise.resolve();
  expect(element.mount?.puzzle()).toEqual({ kind: "arrows", recipe: level.recipe });
  expect(element.querySelector('[role="status"]')).toBeNull();
  expect(element.hasAttribute("data-day")).toBe(false);
});

it("preserves the host's width and accessible name when temporary attributes are removed", async () => {
  const element = board();
  element.style.width = "80%";
  element.setAttribute("aria-label", "Puzzle of the week");
  element.setAttribute("role", "region");
  element.level = 1;
  element.size = "small";
  element.width = 400;
  element.label = "Today's maze";
  document.body.append(element);

  expect(element.style.width).toBe("400px");
  expect(element.getAttribute("aria-label")).toBe("Today's maze");
  expect(element.getAttribute("role")).toBe("group");

  element.width = null;
  await Promise.resolve();
  expect(element.style.width).toBe("320px");
  element.size = null;
  element.label = null;
  await Promise.resolve();
  expect(element.style.width).toBe("80%");
  expect(element.getAttribute("aria-label")).toBe("Puzzle of the week");
  expect(element.getAttribute("role")).toBe("region");

  element.remove();
  expect(element.mount).toBeNull();
  expect(element.querySelector("svg")).toBeNull();
});
