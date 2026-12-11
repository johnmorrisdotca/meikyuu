// @vitest-environment happy-dom

import { afterEach, expect, it, vi } from "vitest";

import { solutionOf } from "../maze.ts";
import { mountSolid, type SolidMount, type SolidMountOptions } from "../solid-play-entry.ts";
import { lineToSteps } from "../steps.ts";
import { MEIKYUU_STRINGS } from "../strings.ts";

const players: SolidMount[] = [];

function mount(options: SolidMountOptions): SolidMount {
  const host = document.createElement("div");
  document.body.append(host);
  const player = mountSolid(host, options);
  if (player === null) throw new Error("Expected the solid to load");
  players.push(player);
  return player;
}

afterEach(() => {
  for (const player of players.splice(0)) player.destroy();
  document.body.replaceChildren();
});

it("starts and undoes a line from the keyboard and prevents play in a still picture", () => {
  const onMove = vi.fn();
  const player = mount({ recipe: "cube:6:prim:48213", onMove });
  const box = player.host.querySelector(".mk-box")!;
  box.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
  expect(player.mazeGame().path).toEqual([player.maze().start]);
  expect(onMove).toHaveBeenCalledWith(expect.objectContaining({ kind: "solid", solid: "cube", cells: 1 }));
  box.dispatchEvent(new KeyboardEvent("keydown", { key: "Backspace", bubbles: true }));
  expect(player.mazeGame().path).toEqual([]);

  const picture = mount({ recipe: "cube:6:prim:48213", still: true, onMove });
  const image = picture.host.querySelector('[role="img"]')!;
  image.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
  expect(picture.mazeGame().path).toEqual([]);
  expect(onMove).toHaveBeenCalledTimes(1);
});

it("keeps a saved line through view changes and discards it only when a new puzzle loads", () => {
  const player = mount({ recipe: "cube:6:prim:48213" });
  const maze = player.maze();
  const path = solutionOf(maze).slice(0, 4);
  const saved = lineToSteps(maze, path)!;
  expect(player.restore(saved)).toBe(true);
  player.view({ q: [0, 0, 0, 1], zoom: 2 });
  expect(player.view()).toEqual({ q: [0, 0, 0, 1], zoom: 2 });
  expect(player.mazeGame().path).toEqual(path);
  expect(player.run()).toBe(saved);

  expect(player.load("cube:0:prim:48213")).toBe(false);
  expect(player.maze()).toBe(maze);
  expect(player.run()).toBe(saved);
  expect(player.load("cube:6:prim:42")).toBe(true);
  expect(player.recipe().seed).toBe(42);
  expect(player.run()).toBe("");
  expect(player.view().zoom).toBe(1);
});

it("uses the visible Japanese control names and retains the longer spoken descriptions", () => {
  const player = mount({ recipe: "cube:6:prim:48213" });
  player.set({ language: "ja" });
  const face = player.host.querySelector('[data-action="face-me"]')!;
  const turn = player.host.querySelector<HTMLButtonElement>('[data-action="turn-only"]')!;
  expect(face.textContent).toBe(MEIKYUU_STRINGS.ja.faceMe);
  expect(face.getAttribute("aria-description")).toBe(MEIKYUU_STRINGS.ja.faceMeLabel);
  expect(turn.textContent).toBe(MEIKYUU_STRINGS.ja.solidTurnMode);
  expect(turn.getAttribute("aria-description")).toBe(MEIKYUU_STRINGS.ja.solidTurnModeLabel);
  turn.click();
  expect(turn.getAttribute("aria-pressed")).toBe("true");
  expect(player.turnMode()).toBe(true);
});
