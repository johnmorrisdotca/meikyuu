import { carveMaze, type Links } from "../algorithms.ts";
import type { MazeGame } from "../game.ts";
import { walk } from "../maze.ts";
import { below, seededRandom } from "../random.ts";
import { cachedSolidGrid, type SolidMaze, type SolidRecipe } from "./solidMaze.ts";
import type { SolidSession } from "./solidSession.ts";

export type Twist = {
  readonly positions: readonly SolidMaze[];
  readonly upper: number;
  readonly lower: readonly number[];
  readonly quarter: readonly number[];
  at: number;
};

function farthest(links: Links, from: number): number {
  const { dist } = walk(links, from);
  return dist.reduce((best, d, cell) => (d > dist[best]! ? cell : best), from);
}

export function twistOf(recipe: SolidRecipe): Twist {
  const grid = cachedSolidGrid("cube", recipe.n);
  const { centres, neighbours, n } = grid;
  const random = seededRandom(recipe.seed);
  // Screen y grows downwards. The bottom face and the last row of each side move together.
  const moving = centres.map(([, y]) => y > 1 - 2 / n);
  const key = (x: number, y: number, z: number) => [x, y, z].map((v) => Math.round(v * n)).join(",");
  const cells = new Map(centres.map(([x, y, z], cell) => [key(x, y, z), cell]));
  const quarter = centres.map(([x, y, z], cell) => (moving[cell] ? cells.get(key(z, y, -x))! : cell));
  const rim = grid.edges.filter(({ left, right }) => moving[left] !== moving[right]);
  const { left, right } = rim[below(random, rim.length)]!;
  const [upper, foot] = moving[left] ? [right, left] : [left, right];

  // Carve with just one possible crossing. Removing that bridge leaves a tree on each side.
  const graph = {
    ...grid,
    neighbours: neighbours.map((row, cell) =>
      row.filter(
        (next) =>
          moving[cell] === moving[next] || (cell === upper && next === foot) || (cell === foot && next === upper),
      ),
    ),
  };
  const links = carveMaze(graph, recipe.algorithm, random);
  links[upper] = links[upper]!.filter((cell) => cell !== foot);
  links[foot] = links[foot]!.filter((cell) => cell !== upper);
  const start = farthest(links, upper);
  const goal = farthest(links, foot);
  const scramble = 1 + below(random, 3);
  const lower: number[] = [];
  const positions: SolidMaze[] = [];
  let place = centres.map((_, cell) => cell);
  for (let turn = 0; turn < 4; turn += 1) {
    const at = (turn + 4 - scramble) % 4;
    const passages: Links = [];
    links.forEach((row, cell) => {
      passages[place[cell]!] = row.map((next) => place[next]!);
    });
    lower[at] = place[foot]!;
    if (turn === 0) {
      passages[upper]!.push(foot);
      passages[foot]!.push(upper);
    }
    positions[at] = { recipe, grid, links: passages, start, goal: place[goal]!, keys: [] };
    place = place.map((cell) => quarter[cell]!);
  }
  return { positions, upper, lower, quarter, at: 0 };
}

export function canTwist(twist: Twist, game: MazeGame<SolidMaze>): boolean {
  return !game.drawing && !game.path.some((cell) => twist.quarter[cell] !== cell);
}

export function turnLayer(s: SolidSession, direction: 1 | -1): void {
  const { twist, game } = s;
  if (!twist || !canTwist(twist, game)) return;
  const { quarter } = twist;
  const move = (cell: number) => (direction === 1 ? quarter[cell]! : quarter[quarter[quarter[cell]!]!]!);
  twist.at = (twist.at + direction + 4) % 4;
  s.maze = twist.positions[twist.at]!;
  // A stroke can have crossed the join and come back. Undo must never restore a broken line.
  const undo = game.undo
    .filter((entry) => entry.path.every((cell) => quarter[cell] === cell))
    .map((entry) => ({ ...entry, stones: entry.stones.map(move) }));
  s.game = { ...game, maze: s.maze, stones: game.stones.map(move), undo };
  s.hinted = null;
  s.setMessage(null);
  s.refresh();
  s.stonesMoved(game);
}
