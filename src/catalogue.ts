/** Every published level as one list, tagged by kind and searchable in English, Japanese and French. */

import { bandOf, levelsOf, MEIKYUU_SIZES, type MeikyuuKind, sizeOf } from "./levels.ts";
import { MEIKYUU_COLOSSAL_LEVELS, MEIKYUU_COLOSSAL_TALL_LEVELS } from "./levels-colossal.ts";
import { MEIKYUU_SOLID_LEVELS, SOLID_SIZE_NAMES } from "./levels-solid-all.ts";
import { MEIKYUU_TALL_LEVELS } from "./levels-tall.ts";
import { layoutCells, type MazeRecipe } from "./maze.ts";
import { SOLID_DICE } from "./solid/solidKinds.ts";
import { MEIKYUU_TAGS, type MeikyuuTagId } from "./tags.data.ts";

export { MEIKYUU_TAGS, type MeikyuuTagDefinition, type MeikyuuTagId } from "./tags.data.ts";

/** The published list a level is numbered in.
 *
 * @example
 * ```ts
 * import type { MeikyuuCatalogueList } from "@johnmorrisdotca/meikyuu/catalogue";
 *
 * const list: MeikyuuCatalogueList = "tall";
 * console.log(list);
 * ```
 */
export type MeikyuuCatalogueList = MeikyuuKind | "tall" | "colossal" | "colossal-tall" | "solid";

/** One level as the catalogue lists it. `list` and `number` find it again with that list's own finder; a solid's number
 * is within its `solid` and `size`.
 *
 * @example
 * ```ts
 * import { MEIKYUU_CATALOGUE, type MeikyuuCatalogueLevel } from "@johnmorrisdotca/meikyuu/catalogue";
 *
 * const first: MeikyuuCatalogueLevel = MEIKYUU_CATALOGUE[0]!;
 * console.log(first.list, first.number, first.code, first.tags);
 * ```
 */
export type MeikyuuCatalogueLevel = {
  readonly list: MeikyuuCatalogueList;
  readonly number: number;
  readonly code: string;
  readonly solid?: string;
  readonly size?: string;
  readonly tags: readonly MeikyuuTagId[];
};

/** What to keep: a tag or a list of tags of which any one will do, and a list.
 *
 * @example
 * ```ts
 * import { findLevels, type MeikyuuCatalogueFilter } from "@johnmorrisdotca/meikyuu/catalogue";
 *
 * const filter: MeikyuuCatalogueFilter = { tag: ["heart", "star"], list: "maze" };
 * console.log(findLevels("", filter).length);
 * ```
 */
export type MeikyuuCatalogueFilter = {
  readonly tag?: MeikyuuTagId | readonly MeikyuuTagId[];
  readonly list?: MeikyuuCatalogueList;
};

const ALGORITHM_TAGS = {
  backtracker: "depth-first",
  hunt: "hunt-and-kill",
  growing: "growing-tree",
  prim: "prim",
  kruskal: "kruskal",
  wilson: "wilson",
  eller: "eller",
} as const;

const SIZE_TAGS: readonly MeikyuuTagId[] = ["small", "medium-size", "large", "huge"];

const made = new Map<string, readonly MeikyuuTagId[]>();

/** The tags with their parents, sorted; levels of one kind share one frozen list. */
function tagsOf(tags: readonly MeikyuuTagId[]): readonly MeikyuuTagId[] {
  const key = tags.join(" ");
  let kept = made.get(key);
  if (kept === undefined) {
    const all = new Set<MeikyuuTagId>(["one-player", ...tags]);
    for (const tag of all) {
      const { parent } = MEIKYUU_TAGS[tag];
      if (parent) all.add(parent);
    }
    kept = Object.freeze([...all].sort());
    made.set(key, kept);
  }
  return kept;
}

const sizeTag = (cells: number): MeikyuuTagId => SIZE_TAGS[MEIKYUU_SIZES.indexOf(sizeOf(cells))]!;

const mazeTags = (recipe: MazeRecipe, cells: number): MeikyuuTagId[] => [
  "maze",
  recipe.shape,
  recipe.mode,
  ALGORITHM_TAGS[recipe.algorithm],
  sizeTag(cells),
];

const flat: MeikyuuCatalogueLevel[] = [
  ...levelsOf("maze").map((level) => ({
    list: "maze" as const,
    number: level.number,
    code: level.code,
    tags: tagsOf([...mazeTags(level.recipe, level.cells), bandOf(level.inSize)]),
  })),
  ...levelsOf("arrows").map((level) => ({
    list: "arrows" as const,
    number: level.number,
    code: level.code,
    tags: tagsOf([
      "arrow-puzzle",
      level.recipe.shape,
      ...(level.recipe.locks ? (["locked-arrows"] as const) : []),
      bandOf(level.number, levelsOf("arrows").length),
    ]),
  })),
  ...levelsOf("mixed").map((level) => {
    const { arrows, maze } = level.recipe;
    return {
      list: "mixed" as const,
      number: level.number,
      code: level.code,
      tags: tagsOf([
        "mixed-puzzle",
        "arrow-puzzle",
        arrows.shape,
        ...(arrows.locks ? (["locked-arrows"] as const) : []),
        ...mazeTags(maze, layoutCells(maze.shape, maze.w, maze.h)),
        bandOf(level.number, levelsOf("mixed").length),
      ]),
    };
  }),
  ...MEIKYUU_TALL_LEVELS.map((level) => ({
    list: "tall" as const,
    number: level.number,
    code: level.code,
    tags: tagsOf([...mazeTags(level.recipe, level.cells), "tall", bandOf(level.inSize)]),
  })),
  ...MEIKYUU_COLOSSAL_LEVELS.map((level) => ({
    list: "colossal" as const,
    number: level.number,
    code: level.code,
    tags: tagsOf([
      ...mazeTags(level.recipe, level.cells),
      "colossal",
      bandOf(level.number, MEIKYUU_COLOSSAL_LEVELS.length),
    ]),
  })),
  ...MEIKYUU_COLOSSAL_TALL_LEVELS.map((level) => ({
    list: "colossal-tall" as const,
    number: level.number,
    code: level.code,
    tags: tagsOf([
      ...mazeTags(level.recipe, level.cells),
      "colossal",
      "tall",
      bandOf(level.number, MEIKYUU_COLOSSAL_TALL_LEVELS.length),
    ]),
  })),
];

const solids: MeikyuuCatalogueLevel[] = Object.values(MEIKYUU_SOLID_LEVELS).flatMap((sizes) =>
  SOLID_SIZE_NAMES.flatMap((size) =>
    sizes[size].map((level) => ({
      list: "solid" as const,
      number: level.number,
      code: level.code,
      solid: level.kind,
      size,
      tags: tagsOf([
        "solid-maze",
        level.kind,
        ...((SOLID_DICE as readonly string[]).includes(level.kind) ? (["dice"] as const) : []),
        ALGORITHM_TAGS[level.recipe.algorithm],
        sizeTag(level.cells),
        bandOf(level.number, sizes[size].length),
      ]),
    })),
  ),
);

/** Every level of the maze, arrow, mixed, tall, colossal and solid lists, each in its own order, with its tags and
 * their parents. The 1.0.0 levels of `/levels/legacy` are not listed.
 *
 * @example
 * ```ts
 * import { MEIKYUU_CATALOGUE } from "@johnmorrisdotca/meikyuu/catalogue";
 *
 * console.log(MEIKYUU_CATALOGUE.length);
 * ```
 */
export const MEIKYUU_CATALOGUE: readonly MeikyuuCatalogueLevel[] = Object.freeze(
  [...flat, ...solids].map((level) => Object.freeze(level)),
);

const plain = (text: string): string =>
  text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/œ/g, "oe")
    .replace(/[ァ-ヶ]/g, (kana) => String.fromCharCode(kana.charCodeAt(0) - 0x60))
    .replace(/[\s_'’-]+/g, " ")
    .trim();

const terms = (Object.keys(MEIKYUU_TAGS) as MeikyuuTagId[]).map((id) => {
  const { en, ja, reading, fr, search } = MEIKYUU_TAGS[id];
  return [id, [id, en, ja, reading, fr, ...search.en, ...search.ja, ...search.fr].map(plain)] as const;
});

const named = (text: string): MeikyuuTagId[] => terms.filter(([, words]) => words.includes(text)).map(([id]) => id);

/** Japanese is written without spaces: a run of tag names, with or without の between them, as each name's tags. */
function split(text: string): MeikyuuTagId[][] | undefined {
  for (let end = text.length; end > 0; end--) {
    const ids = named(text.slice(0, end));
    if (ids.length === 0) continue;
    const rest = text.slice(end).replace(/^の/, "");
    if (rest === "") return [ids];
    const after = split(rest);
    if (after) return [ids, ...after];
  }
  return undefined;
}

const SKIPPED = new Set("a and the of with de des du la le les un une et avec en".split(" "));

/** For each thing the text asks for, the tags that answer it. A level must carry one tag of every set. */
function asked(wanted: string): MeikyuuTagId[][] {
  const whole = named(wanted);
  if (whole.length > 0) return [whole];
  const words = wanted.split(" ").filter((word) => !SKIPPED.has(word));
  if (words.length === 0) return [[]];
  return words.flatMap((word) => {
    if (/[^a-z0-9]/.test(word)) {
      return split(word) ?? [terms.filter(([, all]) => all.some((term) => term.startsWith(word))).map(([id]) => id)];
    }
    // A Latin word of one to three letters must be a whole word; a longer one may begin a word.
    const holds = (part: string) => (word.length > 3 ? part.startsWith(word) : part === word);
    return [terms.filter(([, all]) => all.some((term) => term.split(" ").some(holds))).map(([id]) => id)];
  });
}

/** The levels a text and a filter keep. A text that is a level's code finds that level. Otherwise it is read against
 * every name and search word of each tag in English, Japanese and French: a text that is exactly one of them finds that
 * kind, and several words must each name something the level is. No text keeps everything.
 *
 * @param query - What a person typed.
 * @param filter - A tag or tags, any of which will do, and a list.
 * @returns The matching levels, in catalogue order.
 * @example
 * ```ts
 * import { findLevels } from "@johnmorrisdotca/meikyuu/catalogue";
 *
 * console.log(findLevels("circular maze").length, findLevels("縦長迷路").length);
 * ```
 */
export function findLevels(query = "", filter: MeikyuuCatalogueFilter = {}): readonly MeikyuuCatalogueLevel[] {
  const tags = filter.tag === undefined ? undefined : ([] as MeikyuuTagId[]).concat(filter.tag);
  const kept = MEIKYUU_CATALOGUE.filter(
    (level) =>
      (filter.list === undefined || level.list === filter.list) &&
      (tags === undefined || tags.some((tag) => level.tags.includes(tag))),
  );
  const text = query.trim().toLowerCase();
  const coded = kept.filter((level) => level.code === text);
  const wanted = plain(query);
  if (coded.length > 0) return coded;
  if (!wanted) return kept;
  const sets = asked(wanted);
  return kept.filter((level) => sets.every((set) => set.some((tag) => level.tags.includes(tag))));
}

/** How many of the matching levels carry each tag, counting a level once for each tag it has.
 *
 * @param query - As in `findLevels`.
 * @param filter - As in `findLevels`.
 * @returns The number of matches and a count for every tag among them.
 * @example
 * ```ts
 * import { levelFacets } from "@johnmorrisdotca/meikyuu/catalogue";
 *
 * console.log(levelFacets("heart").tags.keys);
 * ```
 */
export function levelFacets(
  query = "",
  filter: MeikyuuCatalogueFilter = {},
): { readonly total: number; readonly tags: Readonly<Partial<Record<MeikyuuTagId, number>>> } {
  const found = findLevels(query, filter);
  const tags: Partial<Record<MeikyuuTagId, number>> = {};
  for (const level of found) for (const tag of level.tags) tags[tag] = (tags[tag] ?? 0) + 1;
  return { total: found.length, tags };
}
