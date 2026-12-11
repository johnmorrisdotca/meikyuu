// @vitest-environment happy-dom

import { afterEach, describe, expect, it, vi } from "vitest";

import { levelOf } from "./levels.ts";
import { solutionOf } from "./maze.ts";
import { type MeikyuuMount, type MeikyuuMountOptions, mountMeikyuu, puzzleOf } from "./play-entry.ts";
import { lineToSteps } from "./steps.ts";

const players: MeikyuuMount[] = [];

function mount(options: MeikyuuMountOptions): MeikyuuMount {
  const host = document.createElement("div");
  document.body.append(host);
  const player = mountMeikyuu(host, options);
  if (player === null) throw new Error("Expected the player to load");
  players.push(player);
  return player;
}

afterEach(() => {
  for (const player of players.splice(0)) player.destroy();
  document.body.replaceChildren();
});

describe("mounting a Meikyuu puzzle", () => {
  it.each(["maze", "arrows", "mixed"] as const)("loads a %s recipe from code or from an object", (kind) => {
    const level = levelOf(kind, 12)!;
    expect(puzzleOf({ kind, level: 12 })).toEqual({ kind, recipe: level.recipe, level: 12 });
    expect(puzzleOf({ level: 0, recipe: level.code })).toEqual({ kind, recipe: level.recipe });
    expect(puzzleOf({ level: 0, recipe: level.recipe })).toEqual({ kind, recipe: level.recipe });
  });

  it("leaves the host and current puzzle alone when a recipe or level is invalid", () => {
    const host = document.createElement("div");
    host.textContent = "Choose a puzzle";
    expect(mountMeikyuu(host, { recipe: "broken|recipe" })).toBeNull();
    expect(host.textContent).toBe("Choose a puzzle");

    const player = mount({ kind: "arrows", level: 6 });
    const original = player.puzzle();
    const drawing = player.host.querySelector("svg");
    expect(player.load({ kind: "arrows", level: 0 })).toBe(false);
    expect(player.puzzle()).toBe(original);
    expect(player.host.querySelector("svg")).toBe(drawing);

    expect(player.load({ kind: "mixed", level: 1 })).toBe(true);
    expect(player.kind()).toBe("mixed");
    expect(player.host.dataset.view).toBe("arrows");
    expect(player.arrowGame()?.unlocked).toBe(false);
    player.show("maze");
    expect(player.host.dataset.view).toBe("maze");
    expect(player.host.querySelector('[role="tab"][aria-selected="true"]')?.textContent).toBe("Labyrinth");
    player.show("arrows");
    expect(player.host.dataset.view).toBe("arrows");
  });

  it("keeps a line and its stones across mounts and leaves both intact after a failed restore", () => {
    const onStones = vi.fn();
    const player = mount({ level: 12, stones: { limit: 1 }, onStones });
    const maze = player.mazeGame()!.maze;
    const way = solutionOf(maze);
    const path = way.slice(0, 3);
    const steps = lineToSteps(maze, path)!;
    const stone = way[3]!;

    expect(player.restore(steps)).toBe(true);
    expect(player.stone(stone)).toBe("ok");
    expect(player.stonesLeft()).toBe(0);
    expect(onStones).toHaveBeenLastCalledWith(expect.objectContaining({ stones: 1, stonesLeft: 0 }));
    const saved = player.run();
    expect(saved).toBe(`${steps}~${stone.toString(36)}`);

    const restored = mount({ level: 12, stones: { limit: 1 } });
    expect(restored.restore(saved)).toBe(true);
    expect(restored.mazeGame()?.path).toEqual(path);
    expect(restored.stones()).toEqual([stone]);
    const before = restored.mazeGame();
    expect(restored.restore(`${saved}.${stone.toString(36)}`)).toBe(false);
    expect(restored.mazeGame()).toBe(before);

    restored.clearStones();
    expect(restored.run()).toBe(steps);
    restored.undo();
    expect(restored.run()).toBe(saved);
    restored.restart();
    expect(restored.run()).toBe("");
    expect(restored.stonesLeft()).toBe(1);
  });
});
