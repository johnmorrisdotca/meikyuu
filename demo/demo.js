// The demo page's own script: a Meikyuu board to play, any of the three lists and any level, played by the package's own
// `mountMeikyuu` (the drawing, the line, the zoom, the arrows), with a chooser by shape, size and way to play, the options the
// package has, a gallery of the shapes, kept on this device between visits, and spoken in the language the header's chooser picks.

import {
  drawMaze,
  MEIKYUU_BOARD_NAMES,
  MEIKYUU_BOARDS,
  MEIKYUU_TRAIL_NAMES,
  MEIKYUU_TRAILS,
  meikyuuSay,
} from "./dist/draw-entry.js";
import { buildMaze, MEIKYUU_MODES, MEIKYUU_SHAPES } from "./dist/index.js";
import { levelsOf, MEIKYUU_KINDS, MEIKYUU_LEVELS_PER_SIZE, MEIKYUU_SIZES } from "./dist/levels.js";
import { MEIKYUU_COLOSSAL_LEVELS, MEIKYUU_COLOSSAL_TALL_LEVELS } from "./dist/levels-colossal.js";
import { MEIKYUU_TALL_LEVELS, MEIKYUU_TALL_SIZES, TALL_SHAPES } from "./dist/levels-tall.js";
import { mountMeikyuu } from "./dist/play-entry.js";
import {
  MEIKYUU_SOLID_PER_LIST,
  SOLID_DICE,
  SOLID_DIE_SIDES,
  SOLID_FIRST,
  SOLID_KINDS,
  SOLID_MORE_DICE,
  SOLID_SHAPES,
  SOLID_SIZE_NAMES,
} from "./dist/solid-entry.js";
import { mountSolidSession } from "./dist/solid/solidMount.js";
import { canTwist, turnLayer } from "./dist/solid/solidTwist.js";

/** The file a solid's levels are in: a page loads the one of the solid it shows, and no other. */
const SOLID_FILES = {
  first: "./dist/levels-solid.js",
  dice: "./dist/levels-solid-dice.js",
  shapes: "./dist/levels-solid-shapes.js",
};
const solidFileOf = (kind) =>
  SOLID_FIRST.includes(kind)
    ? SOLID_FILES.first
    : SOLID_MORE_DICE.includes(kind)
      ? SOLID_FILES.dice
      : SOLID_FILES.shapes;
const solidModules = new Map();
/** The levels of a solid, fetched once. */
async function loadSolidLevels(kind) {
  const file = solidFileOf(kind);
  if (!solidModules.has(file)) solidModules.set(file, await import(file));
}
const solidLevelOf = (kind, size, n) => solidModules.get(solidFileOf(kind)).solidLevelOf(kind, size, n);

// The page's own words, in the two languages it speaks. Set as text, never as HTML. The names of the shapes and the ways to play are the package's own.
const WORDS = {
  en: {
    pageDocs: "Docs",
    pageApi: "API",
    pitch: "Get through mazes by drawing a line with a finger or the mouse.",
    name: "Meikyuu (迷宮) is Japanese for labyrinth: 迷, to be lost, and 宮, a palace.",
    nameLink: "About the name",
    play: "Play",
    kinds: {
      maze: "Mazes",
      arrows: "Arrows",
      mixed: "Mixed",
      tall: "Tall",
      colossal: "Colossal",
      "colossal-tall": "Colossal tall",
    },
    shape: "Shape",
    size: "Size",
    way: "Way to play",
    all: "All",
    sizes: { small: "Small", medium: "Medium", large: "Large", huge: "Huge" },
    orientation: "Way up",
    orientations: { auto: "Auto", portrait: "Upright", landscape: "Lying down" },
    level: "Level",
    previous: "Previous level",
    next: "Next level",
    matching: (n) => `${n} levels match.`,
    look: "Look",
    board: "Board",
    boards: { paper: "Paper", wood: "Wood", green: "Green", blue: "Blue", red: "Red", black: "Black" },
    trail: "Line",
    trails: { green: "Green", blue: "Blue", red: "Red", violet: "Violet", orange: "Orange" },
    playing: "Playing",
    tap: "Tap to extend",
    stones: "Stones",
    stonesLimit: "How many",
    stonesReach: "How far",
    stonesDefault: "A few",
    stonesNone: "No limit",
    stonesNear: "Next to the line",
    stonesTwo: "Two cells",
    hints: "Hints",
    sound: "Sound",
    on: "On",
    off: "Off",
    keep: "Your progress and these choices stay on this device.",
    solvedHere: "Solved",
    mazeInfo: (size, place, shape, mode, cells, score) =>
      `${size} · level ${place} of ${MEIKYUU_LEVELS_PER_SIZE} · ${shape} · ${mode} · ${cells} cells · difficulty ${score} of 100`,
    arrowsInfo: (shape, arrows, rating) => `${shape} board · ${arrows} arrows · difficulty ${rating} of 100`,
    mixedInfo: (shape, arrows, locked, rating) =>
      `${shape} board · ${arrows} arrows, ${locked} locked · a labyrinth hides the unlock button · difficulty ${rating} of 100`,
    pageBuilder: "Build an embed",
    howAim: "Aim",
    howAimText:
      "Draw one line from the green start to the goal, with a finger or the mouse. The line cannot cross a wall.",
    howBack: "Going back",
    howBackText: "Draw back over your line to shorten it, or press Undo. Restart clears the maze.",
    howTap: "Finding the way",
    howTapText: "Hint lights the next stretch. With Tap to extend on, one tap runs the line as far as the next fork.",
    howWays: "Ways to play",
    howWaysText:
      "Go in one side and out the other, find a goal inside, get out from the centre, or collect every key first.",
    howArrows: "Arrows",
    howArrowsText: "Tap an arrow and it slides off the board. If another arrow is in its way, you lose a heart.",
    howMixed: "Mixed",
    howMixedText: "Some arrows are locked. Get through the small labyrinth to the button that unlocks them.",
    howStones: "Stones",
    howStonesText: "Lay a stone beside your line to shut a passage you have given up on. Tap it to take it up.",
    howSolids: "Solids",
    howSolidsText: "Some mazes cover a whole die or shape. Drag away from your line to turn it.",
    shapesTitle: "The shapes",
    shapesText: "Each shape is a maze of its own. Press one to play its levels.",
    moreTitle: "In your code",
    moreText:
      "This site runs on the package itself: the rules, the drawing and every level. Each line below is all it takes.",
    solidsTitle: "Over a solid",
    solidsText:
      "A maze over the whole surface of a die (a d3 to a d30) or a shape (a globe, a box, a cross, a ring, a torus, a star, a heart). Draw from the green start; drag away from your line to turn the solid, and it turns by itself when your line reaches the edge of the side you can see, so the line can cross from one face to the next.",
    solid: "Solid",
    solidSizes: { small: "Small", medium: "Medium", large: "Large", huge: "Huge", colossal: "Colossal" },
    solidDice: "Dice",
    solidShapes: "Shapes",
    twistMode: "Twist the cube",
    twistLeft: "Turn bottom row left",
    twistRight: "Turn bottom row right",
    twistHow: "Turn the bottom row to line up the two marks. Then draw through the opening.",
    twistJoined: "The passages meet. Draw through the opening to the goal.",
    twistLocked: "To turn again, draw back above the join.",
    twistInfo: (name, size, place, cells) =>
      `${name} · ${size} · puzzle ${place} of ${MEIKYUU_SOLID_PER_LIST} · ${cells} cells`,
    solidInfo: (name, size, place, cells, score) =>
      `${name} · ${size} · level ${place} of ${MEIKYUU_SOLID_PER_LIST} · ${cells} cells · difficulty ${score} of 100`,
    tagTitle: "As a tag",
    tagText: "The same board in one element, with no framework: an arrow puzzle, level 6.",
    embedTitle: "Put it in your page",
    embedText:
      "Choose a kind of puzzle, a level and a board, a size, and how your page is made, then copy the code. The picture beside the code is made from the same choices.",
    foot: "Every level is a short recipe that rebuilds the same maze in every browser, and each size is checked on every build to get a little harder, level by level. Your progress stays on this device.",
  },
  ja: {
    pageDocs: "ドキュメント",
    pageApi: "API",
    pitch: "指やマウスで線を引いて、迷路を抜けるゲームです。",
    name: "「迷宮」は、迷（道に迷う）と宮（宮殿）で、ラビリンスのことです。",
    nameLink: "名前について",
    play: "遊ぶ",
    kinds: {
      maze: "迷路",
      arrows: "矢印",
      mixed: "ミックス",
      tall: "縦長",
      colossal: "超巨大",
      "colossal-tall": "超巨大・縦長",
    },
    shape: "形",
    size: "大きさ",
    way: "遊び方",
    all: "すべて",
    sizes: { small: "小", medium: "中", large: "大", huge: "巨大" },
    orientation: "向き",
    orientations: { auto: "おまかせ", portrait: "縦", landscape: "横" },
    level: "レベル",
    previous: "前のレベル",
    next: "次のレベル",
    matching: (n) => `${n}レベルが条件に合います。`,
    look: "見た目",
    board: "盤",
    boards: { paper: "紙", wood: "木目", green: "緑", blue: "青", red: "赤", black: "黒" },
    trail: "線",
    trails: { green: "緑", blue: "青", red: "赤", violet: "紫", orange: "橙" },
    playing: "遊び方の設定",
    tap: "タップで伸ばす",
    stones: "石",
    stonesLimit: "個数",
    stonesReach: "置ける距離",
    stonesDefault: "少し",
    stonesNone: "無制限",
    stonesNear: "線のとなり",
    stonesTwo: "2マスまで",
    hints: "ヒント",
    sound: "音",
    on: "あり",
    off: "なし",
    keep: "進み具合とこの設定は、この端末に残ります。",
    solvedHere: "解けた",
    mazeInfo: (size, place, shape, mode, cells, score) =>
      `${size}・レベル${place}／${MEIKYUU_LEVELS_PER_SIZE}・${shape}・${mode}・${cells}マス・難しさ${score}／100`,
    arrowsInfo: (shape, arrows, rating) => `${shape}の盤・矢${arrows}本・難しさ${rating}／100`,
    mixedInfo: (shape, arrows, locked, rating) =>
      `${shape}の盤・矢${arrows}本（うち${locked}本に鍵）・迷宮に解除ボタンが隠れています・難しさ${rating}／100`,
    pageBuilder: "埋め込みコードの作成",
    howAim: "目的",
    howAimText: "緑のスタートからゴールまで、指かマウスで一本の線を引きます。壁は越えられません。",
    howBack: "戻り方",
    howBackText: "引いた線を逆にたどるか、「もどす」を押すと、線が短くなります。「やり直す」で線がすべて消えます。",
    howTap: "道の探し方",
    howTapText:
      "「ヒント」で、次に進む道が光ります。「タップで伸ばす」を「あり」にすると、一回のタップで次の分かれ道まで線が伸びます。",
    howWays: "遊び方の種類",
    howWaysText:
      "入口から出口へ抜ける、中のゴールを探す、中心から外へ出る、鍵を全部集めてから出る、の4種類があります。",
    howArrows: "矢印",
    howArrowsText: "矢をタップすると、盤の外へすべって出ます。ほかの矢がじゃまをしていると、ハートが一つ減ります。",
    howMixed: "ミックス",
    howMixedText: "鍵のかかった矢があります。小さな迷宮を抜けてボタンまで行くと、鍵が開きます。",
    howStones: "石",
    howStonesText: "行かないと決めた道は、線のとなりに石を置いてふさげます。石はタップで取り除けます。",
    howSolids: "立体",
    howSolidsText: "サイコロや形の表面全体が迷路になったものもあります。線から離れたところをドラッグすると回ります。",
    shapesTitle: "いろいろな形",
    shapesText: "どの形も、それぞれ別の迷路です。押すと、その形のレベルを遊べます。",
    moreTitle: "コードで使う",
    moreText:
      "このサイトは、このパッケージそのもの（ルール、描き方、すべてのレベル）で動いています。下の各行がそれぞれ必要なコードのすべてです。",
    solidsTitle: "立体の上で",
    solidsText:
      "サイコロ（3面から30面まで）や形（球、直方体、十字、リング、トーラス、星、ハート）の、表面全体にわたる迷路です。緑のスタートから線を引きます。線から離れたところをドラッグすると立体が回り、線が見えている面の端に近づくと立体がひとりでに回るので、線は面から面へ渡れます。",
    solid: "立体",
    solidSizes: { small: "小", medium: "中", large: "大", huge: "特大", colossal: "巨大" },
    solidDice: "サイコロ",
    solidShapes: "形",
    twistMode: "立方体の下の段を回す",
    twistLeft: "下の段を左へ",
    twistRight: "下の段を右へ",
    twistHow: "下の段を回して、2つの印を合わせます。つながった道を通って線を引きます。",
    twistJoined: "道がつながりました。ここを通ってゴールまで線を引きます。",
    twistLocked: "もう一度回すには、線を上の段まで戻します。",
    twistInfo: (name, size, place, cells) => `${name}・${size}・問題${place}／${MEIKYUU_SOLID_PER_LIST}・${cells}マス`,
    solidInfo: (name, size, place, cells, score) =>
      `${name}・${size}・レベル${place}／${MEIKYUU_SOLID_PER_LIST}・${cells}マス・難しさ${score}／100`,
    tagTitle: "タグとして",
    tagText: "同じ盤面を、フレームワークなしの一つの要素で。矢印パズルのレベル6です。",
    embedTitle: "自分のページに入れる",
    embedText:
      "パズルの種類、レベル、盤の見た目、表示の大きさ、ページの作り方を選んで、コードをコピーします。コードの横の絵は、同じ選択からできています。",
    foot: "どのレベルも、どのブラウザでも同じ迷路を作り直せる短いレシピです。どの大きさも、レベルが進むごとに少しずつ難しくなることを、ビルドのたびに確かめています。進み具合はこの端末に残ります。",
  },
};

const KEY = "meikyuu.page";
const params = new URLSearchParams(location.search);
const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}");
  } catch {
    return {};
  }
};
const write = (value) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    /* Not remembered on this device; the board still plays. */
  }
};
const pick = (asked, allowed, kept, fallback) =>
  allowed.includes(asked) ? asked : allowed.includes(kept) ? kept : fallback;
const flag = (asked, kept, fallback) =>
  asked === "on" ? true : asked === "off" ? false : typeof kept === "boolean" ? kept : fallback;

/** The five lists the page plays: the three of the package, and the tall mazes, which are a list of their own. */
const KINDS = [...MEIKYUU_KINDS, "tall", "colossal", "colossal-tall"];
/** A kind that is played by its recipe (and a box shape), not by a number of the package's three lists. */
const BY_RECIPE = ["tall", "colossal", "colossal-tall"];
const listOf = (which) =>
  which === "tall"
    ? MEIKYUU_TALL_LEVELS
    : which === "colossal"
      ? MEIKYUU_COLOSSAL_LEVELS
      : which === "colossal-tall"
        ? MEIKYUU_COLOSSAL_TALL_LEVELS
        : levelsOf(which);
const levelAt = (which, number) => listOf(which)[number - 1] ?? null;
const countOf = (which) => listOf(which).length;
const TALL_SIZE_NUMBERS = MEIKYUU_TALL_SIZES.map((each) => each.size);
const ORIENTATIONS = ["auto", "portrait", "landscape"];

const kept = read();
// A visit from before the lists were renumbered (1.0.0 numbered one list of a thousand) is carried across by the package's own map of where each level went.
if (kept.numbering !== 2 && (kept.solved?.maze?.length > 0 || kept.levels?.maze > 1)) {
  const { legacyLevelOf } = await import("./dist/levels-legacy.js");
  const moved = (old) => legacyLevelOf(old)?.now ?? null;
  kept.solved = { ...kept.solved, maze: (kept.solved?.maze ?? []).map(moved).filter((number) => number !== null) };
  kept.levels = { ...kept.levels, maze: legacyLevelOf(kept.levels?.maze ?? 1)?.nearest ?? 1 };
}
let kind = pick(params.get("kind"), KINDS, kept.kind, "maze");
const levels = { maze: 1, arrows: 1, mixed: 1, tall: 1, colossal: 1, "colossal-tall": 1, ...(kept.levels ?? {}) };
const solved = { maze: [], arrows: [], mixed: [], tall: [], colossal: [], "colossal-tall": [], ...(kept.solved ?? {}) };
const filter = {
  shape: pick(params.get("shape"), [...MEIKYUU_SHAPES], kept.filter?.shape, "all"),
  size: pick(params.get("size"), MEIKYUU_SIZES, kept.filter?.size, "all"),
  tallSize: pick(Number(params.get("tallsize")), TALL_SIZE_NUMBERS, kept.filter?.tallSize, "all"),
  mode: pick(params.get("mode"), MEIKYUU_MODES, kept.filter?.mode, "all"),
};
const look = {
  board: pick(params.get("board"), MEIKYUU_BOARD_NAMES, kept.look?.board, "paper"),
  trail: pick(params.get("trail"), MEIKYUU_TRAIL_NAMES, kept.look?.trail, "green"),
};
const play = {
  tap: flag(params.get("tap"), kept.play?.tap, false),
  hints: flag(params.get("hints"), kept.play?.hints, true),
  sound: flag(params.get("sound"), kept.play?.sound, false),
};
/** Stones: off, or on with the package's defaults, no limit, or reach 1 (`?stones=on&stonelimit=none&stonereach=1`). */
const stoneChoice = {
  on: flag(params.get("stones"), kept.stones?.on, false),
  limit: pick(params.get("stonelimit"), ["default", "none"], kept.stones?.limit, "default"),
  reach: pick(Number(params.get("stonereach")), [1, 2], kept.stones?.reach, 2),
};
const stonesOption = () =>
  stoneChoice.on ? { limit: stoneChoice.limit === "none" ? null : undefined, reach: stoneChoice.reach } : false;
let orientation = pick(params.get("orientation"), ORIENTATIONS, kept.orientation, "auto");
let mount = null;
/** The solid section's choice: which solid, which size, which level of its sixty-four. */
const solid = {
  kind: pick(params.get("solid"), [...SOLID_KINDS], kept.solid?.kind, "cube"),
  size: pick(params.get("solidsize"), [...SOLID_SIZE_NAMES], kept.solid?.size, "small"),
  level: Number(params.get("solidlevel") ?? kept.solid?.level ?? 1),
};
let solidSession = null;
const cubeMode = document.getElementById("cube-mode");
const twistMode = document.getElementById("twist-mode");
const twistLeft = document.getElementById("twist-left");
const twistRight = document.getElementById("twist-right");
const twistStatus = document.getElementById("twist-status");

const language = familyLanguage({
  id: "meikyuu",
  words: WORDS,
  onChange: () => {
    docsLink();
    render();
  },
});
const say = (key, ...args) => {
  const word = WORDS[language.lang][key];
  return typeof word === "function" ? word(...args) : word;
};
const pkg = (key, values) => meikyuuSay(language.lang, key, values);
const keep = () =>
  write({ numbering: 2, kind, levels, solved, filter, look, play, orientation, stones: stoneChoice, solid });

const host = document.getElementById("board");

function seg(parent, items, chosen, choose, labelOf, extra) {
  parent.replaceChildren(
    ...items.map((item) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.value = String(item);
      button.setAttribute("aria-pressed", String(item === chosen));
      extra?.(button, item);
      button.append(labelOf(item));
      button.addEventListener("click", () => choose(item));
      return button;
    }),
  );
}

/** The levels of the list that pass the filters (only the mazes and the tall ones have any). */
function matching() {
  const all = listOf(kind);
  if (kind === "tall")
    return all.filter(
      (each) =>
        (filter.shape === "all" || each.recipe.shape === filter.shape) &&
        (filter.mode === "all" || each.recipe.mode === filter.mode) &&
        (filter.tallSize === "all" || each.size === filter.tallSize),
    );
  if (kind === "colossal" || kind === "colossal-tall")
    return all.filter(
      (each) =>
        (filter.shape === "all" || each.recipe.shape === filter.shape) &&
        (filter.mode === "all" || each.recipe.mode === filter.mode),
    );
  if (kind !== "maze") return all;
  return all.filter(
    (each) =>
      (filter.shape === "all" || each.recipe.shape === filter.shape) &&
      (filter.mode === "all" || each.recipe.mode === filter.mode) &&
      (filter.size === "all" || each.size === filter.size),
  );
}

function patch(name) {
  const board = MEIKYUU_BOARDS[name];
  const span = document.createElement("span");
  span.className = "patch";
  span.style.background = board.paper;
  span.style.borderColor = board.frame;
  return span;
}
function swatch(name) {
  const span = document.createElement("span");
  span.className = "swatch";
  span.style.background = MEIKYUU_TRAILS[name].light;
  return span;
}

function info() {
  const current = levelAt(kind, levels[kind]);
  const done = solved[kind].includes(levels[kind]) ? ` · ✓ ${say("solvedHere")}` : "";
  if (kind === "maze" || BY_RECIPE.includes(kind)) {
    const { recipe } = current;
    const dims = ["square", "hex", "triangle"].includes(recipe.shape) ? `${recipe.w}×${recipe.h}` : `${recipe.w}`;
    const size =
      kind === "tall"
        ? `${say("kinds").tall} ${MEIKYUU_TALL_SIZES[current.size - 1].label}`
        : kind === "maze"
          ? say("sizes")[current.size]
          : say("kinds")[kind];
    return (
      say(
        "mazeInfo",
        size,
        current.inSize,
        `${pkg(`shape_${recipe.shape}`)} ${dims}`,
        pkg(`mode_${recipe.mode.replace(/-/g, "_")}`),
        current.cells,
        current.score,
      ) + done
    );
  }
  const game = mount?.arrowGame();
  const arrows = game?.board.arrows.length ?? 0;
  if (kind === "arrows") return say("arrowsInfo", pkg(`shape_${current.recipe.shape}`), arrows, current.rating) + done;
  return (
    say(
      "mixedInfo",
      pkg(`shape_${current.recipe.arrows.shape}`),
      arrows,
      game?.board.locked.filter(Boolean).length ?? 0,
      current.rating,
    ) + done
  );
}

function render() {
  language.say();
  const list = matching();
  const isMaze = kind === "maze" || BY_RECIPE.includes(kind);
  seg(
    document.getElementById("kinds"),
    KINDS,
    kind,
    (each) => choose(each, null),
    (each) => say("kinds")[each],
  );
  document.getElementById("maze-filters").hidden = !isMaze;
  document.getElementById("size-row").hidden = kind === "colossal" || kind === "colossal-tall";
  document.getElementById("orientation-row").hidden = !isMaze;
  document.body.dataset.kind = kind;
  seg(
    document.getElementById("shapes"),
    ["all", ...(kind === "tall" || kind === "colossal-tall" ? TALL_SHAPES : MEIKYUU_SHAPES)],
    filter.shape,
    (each) => refilter({ shape: each }),
    (each) => (each === "all" ? say("all") : pkg(`shape_${each}`)),
  );
  if (kind === "tall")
    seg(
      document.getElementById("sizes"),
      ["all", ...TALL_SIZE_NUMBERS],
      filter.tallSize,
      (each) => refilter({ tallSize: each }),
      (each) => (each === "all" ? say("all") : MEIKYUU_TALL_SIZES[each - 1].label),
    );
  else
    seg(
      document.getElementById("sizes"),
      ["all", ...MEIKYUU_SIZES],
      filter.size,
      (each) => refilter({ size: each }),
      (each) => (each === "all" ? say("all") : say("sizes")[each]),
    );
  seg(
    document.getElementById("modes"),
    ["all", ...MEIKYUU_MODES],
    filter.mode,
    (each) => refilter({ mode: each }),
    (each) => (each === "all" ? say("all") : pkg(`mode_${each.replace(/-/g, "_")}`)),
  );
  seg(
    document.getElementById("orientations"),
    ORIENTATIONS,
    orientation,
    (each) => turn(each),
    (each) => say("orientations")[each],
  );
  const count = countOf(kind);
  const number = levels[kind];
  const input = document.getElementById("level-input");
  if (document.activeElement !== input) input.value = String(number);
  input.max = String(count);
  document.getElementById("level-of").textContent = ` / ${count}`;
  document.getElementById("previous").disabled = list.length === 0 || list[0].number >= number;
  document.getElementById("next").disabled = list.length === 0 || list[list.length - 1].number <= number;
  document.getElementById("info").textContent =
    `${info()}${isMaze && list.length !== count ? ` ${say("matching", list.length)}` : ""}`;
  seg(
    document.getElementById("board-look"),
    MEIKYUU_BOARD_NAMES,
    look.board,
    (each) => change({ board: each }),
    (each) => say("boards")[each],
    (button, each) => button.append(patch(each)),
  );
  seg(
    document.getElementById("trail-look"),
    MEIKYUU_TRAIL_NAMES,
    look.trail,
    (each) => change({ trail: each }),
    (each) => say("trails")[each],
    (button, each) => button.append(swatch(each)),
  );
  const onOff = (id, key) =>
    seg(
      document.getElementById(id),
      [true, false],
      play[key],
      (value) => changePlay({ [key]: value }),
      (value) => say(value ? "on" : "off"),
    );
  onOff("tap", "tap");
  onOff("hints", "hints");
  onOff("sound", "sound");
  seg(
    document.getElementById("stones"),
    [true, false],
    stoneChoice.on,
    (value) => changeStones({ on: value }),
    (value) => say(value ? "on" : "off"),
  );
  seg(
    document.getElementById("stone-limit"),
    ["default", "none"],
    stoneChoice.limit,
    (value) => changeStones({ limit: value }),
    (value) => say(value === "none" ? "stonesNone" : "stonesDefault"),
  );
  seg(
    document.getElementById("stone-reach"),
    [1, 2],
    stoneChoice.reach,
    (value) => changeStones({ reach: value }),
    (value) => say(value === 1 ? "stonesNear" : "stonesTwo"),
  );
  gallery();
  renderSolids();
}

/** The solid section's choosers, and the solid. */
function renderSolids() {
  if (!solidModules.has(solidFileOf(solid.kind))) return;
  solid.level = Math.min(Math.max(1, Number.isInteger(solid.level) ? solid.level : 1), MEIKYUU_SOLID_PER_LIST);
  // Two rows, the dice by their sides and the shapes, each its own group of buttons under the one `solid-kinds`.
  const kinds = document.getElementById("solid-kinds");
  if (kinds.children.length === 0) {
    for (const [id, label] of [
      ["solid-dice", "solidDice"],
      ["solid-shapes", "solidShapes"],
    ]) {
      const row = document.createElement("div");
      row.className = "solid-row";
      const caption = document.createElement("span");
      caption.className = "solid-row-label";
      caption.dataset.sayRow = label;
      const choices = document.createElement("div");
      choices.className = "fam-seg";
      choices.id = id;
      choices.dataset.testid = id;
      choices.setAttribute("role", "group");
      choices.dataset.sayLabel = label;
      row.append(caption, choices);
      kinds.append(row);
    }
  }
  for (const caption of kinds.querySelectorAll("[data-say-row]")) caption.textContent = say(caption.dataset.sayRow);
  for (const choices of kinds.querySelectorAll(".fam-seg"))
    choices.setAttribute("aria-label", say(choices.dataset.sayLabel));
  const named = (each) => pkg(`solid_${each}`);
  seg(
    document.getElementById("solid-dice"),
    [...SOLID_DICE],
    solid.kind,
    (each) => chooseSolid({ kind: each }),
    (each) => `d${SOLID_DIE_SIDES[each]} ${named(each)}`,
  );
  seg(
    document.getElementById("solid-shapes"),
    [...SOLID_SHAPES],
    solid.kind,
    (each) => chooseSolid({ kind: each }),
    named,
  );
  seg(
    document.getElementById("solid-sizes"),
    [...SOLID_SIZE_NAMES],
    solid.size,
    (each) => chooseSolid({ size: each }),
    (each) => say("solidSizes")[each],
  );
  const input = document.getElementById("solid-level-input");
  if (document.activeElement !== input) input.value = String(solid.level);
  input.max = String(MEIKYUU_SOLID_PER_LIST);
  document.getElementById("solid-level-of").textContent = ` / ${MEIKYUU_SOLID_PER_LIST}`;
  document.getElementById("solid-previous").disabled = solid.level <= 1;
  document.getElementById("solid-next").disabled = solid.level >= MEIKYUU_SOLID_PER_LIST;
  const level = solidLevelOf(solid.kind, solid.size, solid.level);
  const twist = solidSession?.twist;
  cubeMode.hidden = solid.kind !== "cube";
  twistMode.setAttribute("aria-pressed", String(Boolean(twist)));
  twistLeft.hidden = !twist;
  twistRight.hidden = !twist;
  twistStatus.hidden = !twist;
  if (twist) showTwist(twist, solidSession.game);
  document.getElementById("solid-info").textContent = say(
    twist ? "twistInfo" : "solidInfo",
    pkg(`solid_${solid.kind}`),
    say("solidSizes")[solid.size],
    solid.level,
    level.cells,
    level.score,
  );
}

function showTwist(twist, game) {
  const disabled = !canTwist(twist, game);
  twistLeft.disabled = disabled;
  twistRight.disabled = disabled;
  const joined = game.maze.links[twist.upper].includes(twist.lower[twist.at]);
  const locked = disabled && !game.drawing;
  const message = game.solved ? "" : locked ? say("twistLocked") : say(joined ? "twistJoined" : "twistHow");
  if (twistStatus.textContent !== message) twistStatus.textContent = message;
}

function putSolid(twisting = Boolean(solidSession?.twist) && solid.kind === "cube") {
  const level = solidLevelOf(solid.kind, solid.size, solid.level);
  const host = document.getElementById("solid-board");
  if (solidSession === null || twisting !== Boolean(solidSession.twist)) {
    solidSession?.api.destroy();
    const options = { recipe: level.code, ...look, ...play, stones: stonesOption() };
    solidSession = mountSolidSession(host, options, twisting ? showTwist : undefined);
  } else solidSession.api.load(level.code);
  host.dataset.level = String(solid.level);
  host.dataset.ready = "true";
}

async function chooseSolid(next) {
  Object.assign(solid, next);
  const kind = solid.kind;
  if (kind !== "cube") {
    cubeMode.hidden = true;
    twistStatus.hidden = true;
  }
  keep();
  await loadSolidLevels(kind);
  if (kind !== solid.kind) return;
  putSolid();
  renderSolids();
}

/** Which way up the maze is shown: the board turns it (a quarter) and the line already drawn is the same line. */
function turn(next) {
  orientation = next;
  keep();
  mount?.orientation(orientation);
  render();
}

function change(next) {
  Object.assign(look, next);
  keep();
  mount?.set(look);
  solidSession?.api.set(look);
  render();
}
function changePlay(next) {
  Object.assign(play, next);
  keep();
  mount?.set(play);
  solidSession?.api.set({ tap: play.tap, hints: play.hints, sound: play.sound });
  render();
}
function changeStones(next) {
  Object.assign(stoneChoice, next);
  keep();
  mount?.set({ stones: stonesOption() });
  solidSession?.api.set({ stones: stonesOption() });
  render();
}
function refilter(next) {
  Object.assign(filter, next);
  // The level shown stays if it still matches; otherwise the first that does, after it.
  const list = matching();
  const current = levels[kind];
  if (list.length > 0 && !list.some((each) => each.number === current)) {
    const after = list.find((each) => each.number > current) ?? list[list.length - 1];
    choose(kind, after.number);
    return;
  }
  keep();
  render();
}

/** The shapes, each one a maze of its own as the package draws it, to play the levels of. */
const SAMPLES = {
  square: [10, 8],
  hex: [9, 8],
  triangle: [12, 6],
  circle: [6, 6],
  heart: [17, 17],
  leaf: [17, 17],
  star: [23, 23],
  ring: [15, 15],
  diamond: [15, 15],
  cross: [13, 13],
  moon: [17, 17],
  hexagon: [4, 4],
  pyramid: [7, 7],
};
const drawn = new Map();
function gallery() {
  const list = document.getElementById("gallery");
  list.replaceChildren(
    ...MEIKYUU_SHAPES.map((shape) => {
      const [w, h] = SAMPLES[shape];
      if (!drawn.has(shape))
        drawn.set(shape, buildMaze({ shape, w, h, algorithm: "wilson", mode: "enter-leave", seed: 4 }));
      const item = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.shape = shape;
      button.setAttribute("aria-pressed", String(kind === "maze" && filter.shape === shape));
      button.innerHTML = drawMaze(drawn.get(shape), { language: language.lang, label: "", wall: 0.16 });
      button.firstElementChild.setAttribute("aria-hidden", "true");
      button.firstElementChild.removeAttribute("role");
      const name = document.createElement("span");
      name.textContent = pkg(`shape_${shape}`);
      button.append(name);
      button.addEventListener("click", () => {
        kind = "maze";
        filter.shape = shape;
        filter.size = "all";
        filter.tallSize = "all";
        filter.mode = "all";
        const first = levelsOf("maze").find((each) => each.recipe.shape === shape);
        choose("maze", first.number);
        document.getElementById("tab-play").click();
        document.getElementById("board").scrollIntoView({ block: "nearest" });
      });
      item.append(button);
      return item;
    }),
  );
}

function put() {
  const level = levelAt(kind, levels[kind]);
  // A tall level is played by its recipe in a box two thirds as wide as it is tall; the others by their number in their list, in a square.
  const entry = BY_RECIPE.includes(kind)
    ? { recipe: level.code, ratio: level.ratio }
    : { kind, level: levels[kind], ratio: "square" };
  if (mount === null) {
    mount = mountMeikyuu(host, {
      ...entry,
      ...look,
      ...play,
      stones: stonesOption(),
      orientation,
      onSolve: () => {
        if (!solved[kind].includes(levels[kind])) solved[kind] = [...solved[kind], levels[kind]];
        keep();
        render();
      },
    });
  } else mount.load(entry);
  host.dataset.level = String(levels[kind]);
}

function choose(nextKind, nextLevel) {
  kind = nextKind;
  const count = countOf(kind);
  const asked = nextLevel ?? (params.has("level") && !params.has("used") ? Number(params.get("level")) : levels[kind]);
  params.set("used", "1");
  levels[kind] = Math.min(Math.max(1, Number.isInteger(asked) ? asked : 1), count);
  keep();
  put();
  render();
}

document.getElementById("previous").addEventListener("click", () => {
  const list = matching().filter((each) => each.number < levels[kind]);
  if (list.length > 0) choose(kind, list[list.length - 1].number);
});
document.getElementById("next").addEventListener("click", () => {
  const list = matching().filter((each) => each.number > levels[kind]);
  if (list.length > 0) choose(kind, list[0].number);
});
document.getElementById("level-input").addEventListener("change", (event) => {
  const asked = Number(event.target.value);
  if (!Number.isInteger(asked)) return;
  // A level typed in that the filters hide takes them off.
  if (!matching().some((each) => each.number === asked))
    Object.assign(filter, { shape: "all", size: "all", tallSize: "all", mode: "all" });
  choose(kind, asked);
});

twistMode.addEventListener("click", () => {
  putSolid(!solidSession.twist);
  renderSolids();
});
twistLeft.addEventListener("click", () => turnLayer(solidSession, -1));
twistRight.addEventListener("click", () => turnLayer(solidSession, 1));
document.getElementById("solid-previous").addEventListener("click", () => chooseSolid({ level: solid.level - 1 }));
document.getElementById("solid-next").addEventListener("click", () => chooseSolid({ level: solid.level + 1 }));
document.getElementById("solid-level-input").addEventListener("change", (event) => {
  const asked = Number(event.target.value);
  if (Number.isInteger(asked)) void chooseSolid({ level: asked });
});

// The levels of the solid chosen are here before the first picture, which says what it is and how big.
await loadSolidLevels(solid.kind);
choose(kind, null);
putSolid();
host.dataset.ready = "true";

function docsLink() {
  for (const link of document.querySelectorAll('header [data-say="pageDocs"]'))
    link.setAttribute("href", language.lang === "ja" ? "docs/ja/index.html" : "docs/index.html");
}
docsLink();
