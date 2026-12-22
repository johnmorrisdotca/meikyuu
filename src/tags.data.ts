/** The id of one kind of level.
 *
 * @example
 * ```ts
 * import type { MeikyuuTagId } from "@johnmorrisdotca/meikyuu/catalogue";
 *
 * const tag: MeikyuuTagId = "circle";
 * console.log(tag);
 * ```
 */
export type MeikyuuTagId =
  | "puzzle"
  | "one-player"
  | "maze"
  | "arrow-puzzle"
  | "mixed-puzzle"
  | "solid-maze"
  | "dice"
  | "tall"
  | "colossal"
  | "shaped"
  | "square"
  | "hex"
  | "triangle"
  | "circle"
  | "heart"
  | "leaf"
  | "star"
  | "ring"
  | "diamond"
  | "cross"
  | "moon"
  | "hexagon"
  | "pyramid"
  | "cube"
  | "sphere"
  | "tetrahedron"
  | "octahedron"
  | "icosahedron"
  | "prism"
  | "trapezohedron"
  | "dodecahedron"
  | "rhombic-dodecahedron"
  | "bipyramid"
  | "icositetrahedron"
  | "triacontahedron"
  | "box"
  | "torus"
  | "enter-leave"
  | "to-goal"
  | "centre-out"
  | "keys"
  | "locked-arrows"
  | "depth-first"
  | "hunt-and-kill"
  | "growing-tree"
  | "prim"
  | "kruskal"
  | "wilson"
  | "eller"
  | "small"
  | "medium-size"
  | "large"
  | "huge"
  | "easy"
  | "medium"
  | "hard";

/** What a tag is called in English, Japanese and French, how the Japanese is read, and what else a person may type.
 *
 * @example
 * ```ts
 * import { MEIKYUU_TAGS, type MeikyuuTagDefinition } from "@johnmorrisdotca/meikyuu/catalogue";
 *
 * const tag: MeikyuuTagDefinition = MEIKYUU_TAGS.circle;
 * console.log(tag.en, tag.ja, tag.reading, tag.fr);
 * ```
 */
export type MeikyuuTagDefinition = {
  readonly en: string;
  readonly ja: string;
  readonly reading: string;
  readonly fr: string;
  readonly parent?: MeikyuuTagId;
  readonly search: { readonly en: readonly string[]; readonly ja: readonly string[]; readonly fr: readonly string[] };
};

/** The whole vocabulary of level tags, by id.
 *
 * @example
 * ```ts
 * import { MEIKYUU_TAGS } from "@johnmorrisdotca/meikyuu/catalogue";
 *
 * console.log(MEIKYUU_TAGS.keys.ja);
 * ```
 */
export const MEIKYUU_TAGS: Readonly<Record<MeikyuuTagId, MeikyuuTagDefinition>> = {
  puzzle: {
    en: "Puzzle",
    ja: "パズル",
    reading: "ぱずる",
    fr: "Casse-tête",
    search: { en: ["puzzle game", "brain teaser"], ja: ["パズルゲーム"], fr: ["jeu de réflexion"] },
  },
  "one-player": {
    en: "One player",
    ja: "一人用",
    reading: "ひとりよう",
    fr: "Un joueur",
    search: { en: ["single player", "solo", "1 player"], ja: ["一人で遊ぶ", "ひとりであそぶ", "1人用"], fr: ["solo", "un seul joueur"] },
  },
  maze: {
    en: "Maze",
    ja: "迷路",
    reading: "めいろ",
    fr: "Labyrinthe",
    parent: "puzzle",
    search: { en: ["mazes", "labyrinth"], ja: ["迷宮", "めいきゅう"], fr: ["labyrinthes", "dédale"] },
  },
  "arrow-puzzle": {
    en: "Arrow puzzle",
    ja: "矢印パズル",
    reading: "やじるしぱずる",
    fr: "Casse-tête à flèches",
    parent: "puzzle",
    search: { en: ["arrows", "arrow maze"], ja: ["矢印", "やじるし"], fr: ["flèches"] },
  },
  "mixed-puzzle": {
    en: "Mixed puzzle",
    ja: "ミックスパズル",
    reading: "みっくすぱずる",
    fr: "Casse-tête mixte",
    parent: "puzzle",
    search: { en: ["mixed board", "arrows and maze"], ja: ["矢印と迷路", "ミックス", "混合"], fr: ["mixte", "flèches et labyrinthe"] },
  },
  "solid-maze": {
    en: "3D maze",
    ja: "立体迷路",
    reading: "りったいめいろ",
    fr: "Labyrinthe 3D",
    parent: "maze",
    search: { en: ["solid maze", "3d maze", "surface maze"], ja: ["3D迷路", "立体"], fr: ["labyrinthe en volume", "solide"] },
  },
  dice: {
    en: "Dice",
    ja: "サイコロ",
    reading: "さいころ",
    fr: "Dés",
    parent: "solid-maze",
    search: { en: ["die", "dice maze", "polyhedron"], ja: ["ダイス", "多面体", "ためんたい"], fr: ["dé", "polyèdre"] },
  },
  tall: {
    en: "Tall maze",
    ja: "縦長",
    reading: "たてなが",
    fr: "Labyrinthe en hauteur",
    parent: "maze",
    search: { en: ["tall", "portrait", "phone maze"], ja: ["縦長迷路", "縦長の迷路"], fr: ["en hauteur", "vertical"] },
  },
  colossal: {
    en: "Colossal maze",
    ja: "超巨大",
    reading: "ちょうきょだい",
    fr: "Labyrinthe colossal",
    parent: "maze",
    search: { en: ["colossal", "giant", "enormous"], ja: ["超巨大迷路", "巨大迷路"], fr: ["colossal", "géant"] },
  },
  shaped: {
    en: "Shaped board",
    ja: "変わった形",
    reading: "かわったかたち",
    fr: "Forme découpée",
    search: { en: ["shaped", "shaped maze"], ja: ["形の迷路", "かたちのめいろ"], fr: ["forme"] },
  },
  square: {
    en: "Square",
    ja: "四角",
    reading: "しかく",
    fr: "Carré",
    search: { en: ["square grid", "squares"], ja: ["正方形", "せいほうけい"], fr: ["carrés", "grille carrée"] },
  },
  hex: {
    en: "Hexagons",
    ja: "六角マス",
    reading: "ろっかくます",
    fr: "Hexagones",
    search: { en: ["hexagonal", "hex", "honeycomb"], ja: ["六角形", "ろっかっけい", "ハチの巣"], fr: ["hexagonal", "nid d'abeille"] },
  },
  triangle: {
    en: "Triangles",
    ja: "三角マス",
    reading: "さんかくます",
    fr: "Triangles",
    search: { en: ["triangular", "triangle grid"], ja: ["三角", "三角形"], fr: ["triangulaire"] },
  },
  circle: {
    en: "Circle",
    ja: "円形",
    reading: "えんけい",
    fr: "Cercle",
    parent: "shaped",
    search: { en: ["circular", "round", "theta maze"], ja: ["円", "丸い", "まるい"], fr: ["circulaire", "rond"] },
  },
  heart: {
    en: "Heart",
    ja: "ハート",
    reading: "はーと",
    fr: "Cœur",
    parent: "shaped",
    search: { en: ["heart shaped", "love"], ja: ["ハート形", "はーとがた"], fr: ["coeur"] },
  },
  leaf: {
    en: "Leaf",
    ja: "葉っぱ",
    reading: "はっぱ",
    fr: "Feuille",
    parent: "shaped",
    search: { en: ["leaf shaped"], ja: ["葉", "このは", "木の葉"], fr: ["en feuille"] },
  },
  star: {
    en: "Star",
    ja: "星形",
    reading: "ほしがた",
    fr: "Étoile",
    parent: "shaped",
    search: { en: ["star shaped"], ja: ["星", "ほし"], fr: ["étoilé"] },
  },
  ring: {
    en: "Ring",
    ja: "輪",
    reading: "わ",
    fr: "Anneau",
    parent: "shaped",
    search: { en: ["ring shaped"], ja: ["リング", "輪っか"], fr: ["en anneau"] },
  },
  diamond: {
    en: "Diamond",
    ja: "ひし形",
    reading: "ひしがた",
    fr: "Losange",
    parent: "shaped",
    search: { en: ["diamond shaped", "rhombus"], ja: ["菱形", "ダイヤ形"], fr: ["en losange"] },
  },
  cross: {
    en: "Cross",
    ja: "十字",
    reading: "じゅうじ",
    fr: "Croix",
    parent: "shaped",
    search: { en: ["cross shaped", "plus shaped"], ja: ["十字形", "じゅうじがた"], fr: ["en croix"] },
  },
  moon: {
    en: "Moon",
    ja: "三日月形",
    reading: "みかづきがた",
    fr: "Lune",
    parent: "shaped",
    search: { en: ["moon shaped", "crescent"], ja: ["月", "月形", "三日月", "みかづき"], fr: ["croissant de lune"] },
  },
  hexagon: {
    en: "Big hexagon",
    ja: "大きな六角形",
    reading: "おおきなろっかくけい",
    fr: "Grand hexagone",
    parent: "shaped",
    search: { en: ["hexagon outline"], ja: ["大六角形"], fr: ["grand hexagone"] },
  },
  pyramid: {
    en: "Pyramid",
    ja: "ピラミッド",
    reading: "ぴらみっど",
    fr: "Pyramide",
    parent: "shaped",
    search: { en: ["pyramid shaped"], ja: ["山形", "やまがた"], fr: ["en pyramide"] },
  },
  cube: {
    en: "Cube",
    ja: "立方体",
    reading: "りっぽうたい",
    fr: "Cube",
    parent: "solid-maze",
    search: { en: ["d6", "six-sided die"], ja: ["キューブ", "6面", "六面"], fr: ["d6"] },
  },
  sphere: {
    en: "Sphere",
    ja: "球",
    reading: "きゅう",
    fr: "Sphère",
    parent: "solid-maze",
    search: { en: ["ball", "globe"], ja: ["球体", "ボール", "丸い玉"], fr: ["boule"] },
  },
  tetrahedron: {
    en: "Tetrahedron",
    ja: "正四面体",
    reading: "せいしめんたい",
    fr: "Tétraèdre",
    parent: "solid-maze",
    search: { en: ["d4", "four-sided die"], ja: ["四面体", "4面"], fr: ["d4"] },
  },
  octahedron: {
    en: "Octahedron",
    ja: "正八面体",
    reading: "せいはちめんたい",
    fr: "Octaèdre",
    parent: "solid-maze",
    search: { en: ["d8", "eight-sided die"], ja: ["八面体", "8面"], fr: ["d8"] },
  },
  icosahedron: {
    en: "Icosahedron",
    ja: "正二十面体",
    reading: "せいにじゅうめんたい",
    fr: "Icosaèdre",
    parent: "solid-maze",
    search: { en: ["d20", "twenty-sided die"], ja: ["二十面体", "20面"], fr: ["d20"] },
  },
  prism: {
    en: "Triangular prism",
    ja: "三角柱",
    reading: "さんかくちゅう",
    fr: "Prisme triangulaire",
    parent: "solid-maze",
    search: { en: ["prism", "d3"], ja: ["角柱", "3面"], fr: ["prisme"] },
  },
  trapezohedron: {
    en: "Trapezohedron",
    ja: "ねじれ双五角錐",
    reading: "ねじれそうごかくすい",
    fr: "Trapézoèdre",
    parent: "solid-maze",
    search: { en: ["d10", "ten-sided die"], ja: ["ねじれ双角錐", "10面", "十面体"], fr: ["d10"] },
  },
  dodecahedron: {
    en: "Dodecahedron",
    ja: "正十二面体",
    reading: "せいじゅうにめんたい",
    fr: "Dodécaèdre",
    parent: "solid-maze",
    search: { en: ["d12", "twelve-sided die"], ja: ["十二面体", "12面"], fr: ["d12"] },
  },
  "rhombic-dodecahedron": {
    en: "Rhombic dodecahedron",
    ja: "菱形十二面体",
    reading: "ひしがたじゅうにめんたい",
    fr: "Dodécaèdre rhombique",
    parent: "solid-maze",
    search: { en: ["rhombic"], ja: ["ひし形十二面体"], fr: ["rhombique"] },
  },
  bipyramid: {
    en: "Bipyramid",
    ja: "双八角錐",
    reading: "そうはっかくすい",
    fr: "Bipyramide",
    parent: "solid-maze",
    search: { en: ["d16", "sixteen-sided die"], ja: ["双角錐", "八角両錐", "16面"], fr: ["d16"] },
  },
  icositetrahedron: {
    en: "Icositetrahedron",
    ja: "凧形二十四面体",
    reading: "たこがたにじゅうしめんたい",
    fr: "Icositétraèdre",
    parent: "solid-maze",
    search: { en: ["d24", "twenty-four-sided die"], ja: ["二十四面体", "24面"], fr: ["d24"] },
  },
  triacontahedron: {
    en: "Triacontahedron",
    ja: "菱形三十面体",
    reading: "ひしがたさんじゅうめんたい",
    fr: "Triacontaèdre",
    parent: "solid-maze",
    search: { en: ["d30", "thirty-sided die"], ja: ["三十面体", "30面"], fr: ["d30"] },
  },
  box: {
    en: "Box",
    ja: "直方体",
    reading: "ちょくほうたい",
    fr: "Boîte",
    parent: "solid-maze",
    search: { en: ["cuboid", "brick"], ja: ["箱", "はこ"], fr: ["pavé"] },
  },
  torus: {
    en: "Torus",
    ja: "トーラス",
    reading: "とーらす",
    fr: "Tore",
    parent: "solid-maze",
    search: { en: ["donut", "doughnut"], ja: ["ドーナツ", "どーなつ"], fr: ["beigne", "beignet"] },
  },
  "enter-leave": {
    en: "Enter and leave",
    ja: "入口から出口",
    reading: "いりぐちからでぐち",
    fr: "Entrer et sortir",
    search: { en: ["entrance to exit", "in and out"], ja: ["出口を目指す", "でぐちをめざす"], fr: ["de l'entrée à la sortie"] },
  },
  "to-goal": {
    en: "Find the goal",
    ja: "ゴールを探す",
    reading: "ごーるをさがす",
    fr: "Trouver l'arrivée",
    search: { en: ["goal", "goal puzzle"], ja: ["ゴール", "ごーる"], fr: ["arrivée"] },
  },
  "centre-out": {
    en: "Out from the centre",
    ja: "中心から外へ",
    reading: "ちゅうしんからそとへ",
    fr: "Sortir du centre",
    search: { en: ["centre out", "center out", "escape from the middle"], ja: ["中心から脱出", "まんなかから"], fr: ["du centre vers la sortie"] },
  },
  keys: {
    en: "Collect the keys",
    ja: "鍵を集める",
    reading: "かぎをあつめる",
    fr: "Ramasser les clés",
    search: { en: ["keys", "keys and gates", "key maze"], ja: ["鍵", "かぎ", "カギ集め"], fr: ["clés", "clé"] },
  },
  "locked-arrows": {
    en: "Locked arrows",
    ja: "鍵つきの矢印",
    reading: "かぎつきのやじるし",
    fr: "Flèches verrouillées",
    search: { en: ["locks", "locked"], ja: ["ロック", "錠", "ロックされた矢印"], fr: ["verrous"] },
  },
  "depth-first": {
    en: "Depth-first",
    ja: "穴掘り法",
    reading: "あなほりほう",
    fr: "Parcours en profondeur",
    search: { en: ["backtracker", "recursive backtracker", "depth first search"], ja: ["深さ優先", "ふかさゆうせん"], fr: ["exploration en profondeur", "retour sur trace"] },
  },
  "hunt-and-kill": {
    en: "Hunt and kill",
    ja: "ハントアンドキル法",
    reading: "はんとあんどきるほう",
    fr: "Chasse et abattage",
    search: { en: ["hunt"], ja: ["ハントアンドキル"], fr: ["chasse"] },
  },
  "growing-tree": {
    en: "Growing tree",
    ja: "グローイングツリー法",
    reading: "ぐろーいんぐつりーほう",
    fr: "Arbre en croissance",
    search: { en: ["growing tree algorithm"], ja: ["グローイングツリー", "成長木法"], fr: ["algorithme de l'arbre en croissance"] },
  },
  prim: {
    en: "Prim's algorithm",
    ja: "プリム法",
    reading: "ぷりむほう",
    fr: "Algorithme de Prim",
    search: { en: ["prim"], ja: ["プリム"], fr: ["prim"] },
  },
  kruskal: {
    en: "Kruskal's algorithm",
    ja: "クラスカル法",
    reading: "くらすかるほう",
    fr: "Algorithme de Kruskal",
    search: { en: ["kruskal"], ja: ["クラスカル"], fr: ["kruskal"] },
  },
  wilson: {
    en: "Wilson's algorithm",
    ja: "ウィルソン法",
    reading: "うぃるそんほう",
    fr: "Algorithme de Wilson",
    search: { en: ["wilson"], ja: ["ウィルソン"], fr: ["wilson"] },
  },
  eller: {
    en: "Eller's algorithm",
    ja: "Eller法",
    reading: "えらーほう",
    fr: "Algorithme d'Eller",
    search: { en: ["eller"], ja: ["Eller", "エラーのアルゴリズム"], fr: ["eller"] },
  },
  small: {
    en: "Small",
    ja: "小さい",
    reading: "ちいさい",
    fr: "Petit",
    search: { en: ["little", "mini"], ja: ["小型", "ミニ"], fr: ["petite"] },
  },
  "medium-size": {
    en: "Medium size",
    ja: "中くらい",
    reading: "ちゅうくらい",
    fr: "Taille moyenne",
    search: { en: ["mid-size"], ja: ["中型", "ちゅうがた"], fr: ["moyenne taille"] },
  },
  large: {
    en: "Large",
    ja: "大きい",
    reading: "おおきい",
    fr: "Grand",
    search: { en: ["big"], ja: ["大型", "おおがた"], fr: ["grande"] },
  },
  huge: {
    en: "Huge",
    ja: "特大",
    reading: "とくだい",
    fr: "Très grand",
    search: { en: ["very big", "very large"], ja: ["とても大きい", "大迷路"], fr: ["immense", "très grande"] },
  },
  easy: {
    en: "Easy",
    ja: "やさしい",
    reading: "やさしい",
    fr: "Facile",
    search: { en: ["beginner"], ja: ["かんたん", "簡単", "初心者", "初級"], fr: ["débutant"] },
  },
  medium: {
    en: "Medium",
    ja: "ふつう",
    reading: "ふつう",
    fr: "Moyen",
    search: { en: ["intermediate"], ja: ["普通", "中級"], fr: ["intermédiaire", "moyenne"] },
  },
  hard: {
    en: "Hard",
    ja: "むずかしい",
    reading: "むずかしい",
    fr: "Difficile",
    search: { en: ["difficult", "expert", "challenging"], ja: ["難しい", "上級"], fr: ["ardu"] },
  },
};
