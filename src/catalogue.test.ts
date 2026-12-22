import { describe, expect, it } from "vitest";

import { findLevels, levelFacets, MEIKYUU_CATALOGUE, MEIKYUU_TAGS, type MeikyuuTagId } from "./catalogue.ts";

const ids = Object.keys(MEIKYUU_TAGS) as MeikyuuTagId[];
const all = (query: string, ...tags: MeikyuuTagId[]) => {
  const found = findLevels(query);
  return found.length > 0 && found.every((level) => tags.every((tag) => level.tags.includes(tag)));
};

describe("the tag vocabulary", () => {
  it("names every tag in English, Japanese and French, with a kana reading and search words", () => {
    for (const id of ids) {
      const tag = MEIKYUU_TAGS[id];
      expect(id).toMatch(/^[a-z]+(-[a-z]+)*$/);
      for (const name of [tag.en, tag.fr]) expect(name, id).toMatch(/[A-Za-z]/);
      expect(tag.ja, id).toMatch(/[ぁ-んァ-ヶ一-龠]/);
      expect(tag.reading, id).toMatch(/^[ぁ-んー]+$/);
      for (const words of [tag.search.en, tag.search.ja, tag.search.fr]) expect(words.length, id).toBeGreaterThan(0);
      if (tag.parent) expect(ids).toContain(tag.parent);
      expect(tag.parent && MEIKYUU_TAGS[tag.parent].parent).not.toBe(id);
    }
  });
});

describe("the level catalogue", () => {
  it("lists every level of the six kinds of list, with known, sorted tags and their parents", () => {
    expect(MEIKYUU_CATALOGUE).toHaveLength(1024 + 300 + 100 + 1536 + 256 + 5760);
    for (const level of MEIKYUU_CATALOGUE) {
      expect(level.tags).toEqual([...new Set(level.tags)].sort());
      for (const tag of level.tags) {
        const { parent } = MEIKYUU_TAGS[tag];
        if (parent && !level.tags.includes(parent)) expect.fail(`${level.code} lacks ${parent}`);
      }
      expect(level.tags.filter((tag) => ["easy", "medium", "hard"].includes(tag))).toHaveLength(1);
    }
  });

  it("uses every tag", () => {
    expect(Object.keys(levelFacets().tags).sort()).toEqual([...ids].sort());
  });
});

describe("findLevels", () => {
  it("finds each tag by every name and search word", () => {
    for (const id of ids) {
      const tag = MEIKYUU_TAGS[id];
      const words = [id, tag.en, tag.ja, tag.reading, tag.fr, ...tag.search.en, ...tag.search.ja, ...tag.search.fr];
      for (const word of words)
        expect(
          findLevels(word).some((level) => level.tags.includes(id)),
          `${id}: ${word}`,
        ).toBe(true);
    }
  });

  it("answers the searches that found nothing before", () => {
    expect(all("keys and gates", "keys")).toBe(true);
    expect(all("circular maze", "circle", "maze")).toBe(true);
    expect(all("縦長迷路", "tall")).toBe(true);
    expect(all("ハートの迷路", "heart", "maze")).toBe(true);
    expect(all("labyrinthe étoile", "star", "maze")).toBe(true);
    expect(all("coeur", "heart")).toBe(true);
    expect(all("labyrinthe avec des clés", "keys", "maze")).toBe(true);
    expect(findLevels("the")).toEqual([]);
  });

  it("finds a level by its code and combines filters", () => {
    const first = MEIKYUU_CATALOGUE[0]!;
    expect(findLevels(first.code)).toContain(first);
    const found = findLevels("hard", { list: "arrows", tag: ["heart", "star"] });
    expect(found.length).toBeGreaterThan(0);
    expect(found.every((level) => level.list === "arrows" && level.tags.includes("hard"))).toBe(true);
    expect(findLevels("quetzalfloop")).toEqual([]);
    expect(findLevels("circle quetzalfloop")).toEqual([]);
  });

  it("counts each match once for each of its tags", () => {
    const { total, tags } = levelFacets("", { list: "tall" });
    expect(total).toBe(1536);
    expect(tags.tall).toBe(1536);
    expect(tags.maze).toBe(1536);
    expect(tags["arrow-puzzle"]).toBeUndefined();
  });
});
