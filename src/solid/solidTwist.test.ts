// @vitest-environment happy-dom

import { describe, expect, it } from "vitest";
import { dragMaze, liftMaze, newMazeGame, playSolution, pressMaze, tapMaze } from "../game.ts";
import { isPerfect, solutionOf, walk } from "../maze.ts";
import { checkSolidAnswer, SOLID_ALGORITHMS, type SolidRecipe } from "./solidMaze.ts";
import { mountSolidSession } from "./solidMount.ts";
import { canTwist, turnLayer, twistOf } from "./solidTwist.ts";

const recipe: SolidRecipe = { kind: "cube", n: 4, algorithm: "prim", seed: 42 };

describe("the cube with a turning bottom layer", () => {
  for (const algorithm of SOLID_ALGORITHMS) {
    it(`${algorithm} gives exactly one way through in exactly one position`, () => {
      const { positions, lower, quarter } = twistOf({ ...recipe, algorithm });
      expect(positions).toHaveLength(4);
      expect(new Set(lower).size).toBe(4);
      expect(new Set(positions.map((maze) => maze.goal)).size).toBe(4);
      const joined = positions.filter((maze) => walk(maze.links, maze.start).dist[maze.goal] !== -1);
      expect(joined).toHaveLength(1);
      expect(joined[0]).not.toBe(positions[0]);
      expect(isPerfect(joined[0]!.grid, joined[0]!.links)).toBe(true);
      expect(checkSolidAnswer(joined[0]!, solutionOf(joined[0]!))).toBe(true);
      expect(playSolution(newMazeGame(joined[0]!)).solved).toBe(true);
      for (const [at, maze] of positions.entries()) {
        const next = positions[(at + 1) % 4]!;
        expect(maze.start).toBe(next.start);
        expect(quarter[maze.goal]).toBe(next.goal);
        expect(quarter[lower[at]!]).toBe(lower[(at + 1) % 4]);
        for (const [cell, row] of maze.links.entries()) {
          const inside = row.filter((to) => (quarter[cell] === cell) === (quarter[to] === to));
          const moved = next.links[quarter[cell]!]!.filter((to) => (quarter[cell] === cell) === (quarter[to] === to));
          expect(moved).toEqual(inside.map((to) => quarter[to]));
          for (const to of row) {
            expect(maze.grid.neighbours[cell]).toContain(to);
            expect(maze.links[to]).toContain(cell);
          }
        }
      }
    });
  }

  it("turns the bottom face and four rows, leaving the rest of the cube in place", () => {
    for (const n of [2, 4, 7]) {
      const { positions, quarter } = twistOf({ ...recipe, n });
      const { centres } = positions[0]!.grid;
      for (const [cell, [x, y, z]] of centres.entries()) {
        const target = quarter[cell]!;
        if (y <= 1 - 2 / n) expect(target).toBe(cell);
        else {
          const [a, b, c] = centres[target]!;
          expect(a).toBeCloseTo(z);
          expect(b).toBeCloseTo(y);
          expect(c).toBeCloseTo(-x);
        }
      }
    }
  });

  it("keeps the line to the opening, carries stones with the row and restarts in the first position", () => {
    const host = document.createElement("div");
    document.body.append(host);
    const s = mountSolidSession(host, { recipe, stones: true }, () => undefined)!;
    try {
      const { twist, api } = s;
      const { upper, positions, quarter } = twist!;
      const first = s.maze;
      const path = solutionOf({ ...first, goal: upper });
      const line = path.reduce((game, cell) => dragMaze(game, cell), pressMaze(s.game, first.start));
      expect(canTwist(twist!, line)).toBe(false);
      s.game = liftMaze(line);
      api.hint();
      expect(s.hinted).toEqual({ back: 0, cells: [] });
      turnLayer(s, -1);
      expect(s.maze).toBe(positions[3]);
      turnLayer(s, 1);
      expect(s.maze).toBe(first);
      expect(s.game.path).toEqual(path);
      expect(s.hinted).toBeNull();
      const aligned = positions.findIndex((maze) => isPerfect(maze.grid, maze.links));
      for (let i = 0; i < aligned; i += 1) turnLayer(s, 1);
      const foot = twist!.lower[aligned]!;
      expect(api.stone(foot)).toBe("ok");
      turnLayer(s, 1);
      expect(api.stones()).toEqual([quarter[foot]]);
      api.undo();
      expect(api.stones()).toEqual([]);
      turnLayer(s, -1);
      expect(api.stone(foot)).toBe("ok");
      expect(api.stone(foot)).toBe("ok");
      turnLayer(s, 1);
      api.undo();
      expect(api.stones()).toEqual([quarter[foot]]);
      api.undo();
      expect(api.stones()).toEqual([]);
      turnLayer(s, -1);
      s.game = liftMaze(dragMaze(pressMaze(s.game, upper), foot));
      expect(canTwist(twist!, s.game)).toBe(false);
      turnLayer(s, 1);
      expect(s.maze).toBe(positions[aligned]);
      api.undo();
      expect(s.game.path).toEqual(path);
      expect(canTwist(twist!, s.game)).toBe(true);
      s.game = tapMaze(s.game, foot);
      s.game = tapMaze(s.game, upper);
      turnLayer(s, 1);
      api.undo();
      expect(s.game.path).toEqual(path);
      api.undo();
      expect(s.game.path).toEqual([]);
      api.restart();
      expect(s.maze).toBe(first);
      expect(s.game.path).toEqual([]);
      expect(s.game.maze).toBe(first);
    } finally {
      s.api.destroy();
      host.remove();
    }
  });
});
