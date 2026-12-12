/* =====================================================================
 * 01_config.js — 定数・調整値・データテーブル
 * ここの値を変えるだけで見た目/操作感を調整できるようにしてある。
 * ※ Bloxd の "//" コメントは build.js が除去する（本番コードには残らない）
 * ===================================================================== */

const CFG = {
  GAME_NAME: "HueHide",
  GAME_NAME_JA: "ヒューハイド",
  VERSION: "0.1.0",

  // ---- ホットバー（全て ITEM_NAMES に実在し、右クリックで固有動作を持たないもの） ----
  HOTBAR: [
    { slot: 0, item: "Stick", action: "paint", name: "🎨 ペイントパレット", desc: "右クリック: 目の前にペイントパネルを出す（もう一度で閉じる）" },
    { slot: 1, item: "Bone", action: "pose", name: "🧍 ポーズ", desc: "右クリック: 目の前にポーズパネルを出す" },
    { slot: 2, item: "Gold Bar", action: "lock", name: "🔒 擬態ロック", desc: "右クリック: 移動・向きの固定 ON/OFF" },
    { slot: 3, item: "Iron Bar", action: "reset", name: "🔄 白リセット", desc: "右クリック: 真っ白＆直立に戻す" },
    { slot: 4, item: "Diamond", action: "spoit", name: "💧 3Dスポイト", desc: "右クリック: 見ているブロックの色を吸って即塗り / しゃがみ+右クリック: 柄ごと吸う" },
  ],
  ALT_COOLDOWN_MS: 250,
  ALLOW_BUILD: false, // false: ブロックの設置/破壊を禁止（テスト部屋保護）

  // ---- 体の部位 ----
  PART_KEYS: ["head", "torso", "armR", "armL", "legR", "legL"],
  PARTS: {
    head: { node: "HeadMesh", ja: "頭", size: [0.45, 0.45, 0.45], nodeOffset: [0, 0.22, 0] },
    torso: { node: "TorsoNode", ja: "胴体", size: [0.5, 0.65, 0.25], nodeOffset: [0, 0, 0] },
    armR: { node: "ArmRightMesh", ja: "右腕", size: [0.25, 0.65, 0.25], nodeOffset: [0, -0.2, 0] },
    armL: { node: "ArmLeftMesh", ja: "左腕", size: [0.25, 0.65, 0.25], nodeOffset: [0, -0.2, 0] },
    legR: { node: "LegRightMesh", ja: "右足", size: [0.25, 0.7, 0.25], nodeOffset: [0, -0.35, 0] },
    legL: { node: "LegLeftMesh", ja: "左足", size: [0.25, 0.7, 0.25], nodeOffset: [0, -0.35, 0] },
  },
  // 元のスキンを覆い隠すため、ノード添付の箱を少し大きくする倍率
  NODE_INFLATE: 1.08,

  // ---- ブラシ範囲 ----
  RANGES: [
    { id: "single", ja: "単一部位" },
    { id: "upper", ja: "上半身", parts: ["head", "torso", "armR", "armL"] },
    { id: "lower", ja: "下半身", parts: ["legR", "legL"] },
    { id: "all", ja: "全身", parts: ["head", "torso", "armR", "armL", "legR", "legL"] },
  ],

  // ---- 影（シェーディング） ----
  // 影ON : diffuse=色 / emissive=色×SHADE_EMISSIVE（自然な陰影）
  // 影OFF: diffuse=黒 / emissive=色（ライティング無視のフラット発光）
  SHADE_EMISSIVE: 0.3,
  WHITE: [255, 255, 255],

  UNDO_MAX: 40,
  RECENT_MAX: 8,
  FAV_SLOTS: 8,
  DB_FAV_KEY: "hh_favs_v1",

  // ---- メッシュ実体（カスタムポーズの像・スポイトマーカー） ----
  MESH: {
    ENGINE_LIMIT: 400, // Bloxd のメッシュ実体上限
    SAFE_BUDGET: 385, // これを超えて作らない（パネル約60個/人・像6個/人）
    HIDE_DIST: 96,
  },
  // 3Dペイントパネル（目の前に出るUI）
  PANEL: {
    DIST: 2.1, // 目からの距離
    Y_OFFSET: -0.05,
    HIT_MARGIN: 0.012,
    FLIP_U: 1, // 左右が反転して見える場合は -1（/hh cal flip）
  },
  STATUE: {
    Y_ADJ: 0, // Box実体の原点が中心でない場合の補正（/hh cal statueY で調整）
    FOLLOW_EPS: 0.01,
  },
  SPOIT: { MAX_DIST: 48, MARKER_MS: 1200, MARKER_SIZE: 0.22 },

  // ---- 色作成UIの刻み ----
  STEP: { H: 5, S: 5, V: 5, RGB: 8 },
  HUE_BAR: [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330],
  SV_BAR: [0, 25, 50, 75, 100],

  // ---- テスト部屋 ----
  STAGE: {
    ORIGIN: [-12, 60, -12], // 部屋の最小角（空中に建てる）
    SIZE: [25, 10, 25], // X, Y(高さ), Z
    SPAWN_LOCAL: [12.5, 1, 5.5], // 部屋内のスポーン位置（原点からの相対）
    LOOK_DIR: [0, 0, 1],
    OPS_PER_TICK: 40,
    LOAD_TIMEOUT_MS: 12000,
  },

  // ---- 色プリセット ----
  PRESETS: [
    ["白", "#ffffff"], ["ライトグレー", "#b4b4b4"], ["グレー", "#6e6e6e"], ["チャコール", "#3a3a3a"], ["黒", "#111111"],
    ["赤", "#e02424"], ["朱色", "#ff5a1f"], ["オレンジ", "#ff9a1f"], ["黄色", "#ffd60a"], ["黄緑", "#9be22d"],
    ["緑", "#2e9d3a"], ["深緑", "#2f5d34"], ["水色", "#53c7f0"], ["青", "#2f5fe0"], ["紺", "#1e2a78"],
    ["紫", "#8a3ffc"], ["マゼンタ", "#d63fb7"], ["ピンク", "#ff8fb8"], ["茶色", "#7a4a26"], ["ベージュ", "#e6d3a8"],
    ["草色", "#6aa03e"], ["木材", "#a2824e"], ["石色", "#7d7d7d"], ["砂色", "#dbcfa3"],
  ],

  // ---- 質感・柄（Box の texture にブロック名を指定） ----
  PATTERNS: [
    ["Stone", "石"], ["Messy Stone", "荒い石"], ["Smooth Stone", "なめらかな石"], ["Stone Bricks", "石レンガ"],
    ["Mossy Stone Bricks", "苔石レンガ"], ["Cracked Stone Bricks", "ひび割れ石レンガ"], ["Bricks", "レンガ"],
    ["Maple Wood Planks", "木材（メープル）"], ["Pine Wood Planks", "木材（パイン）"], ["Cherry Wood Planks", "木材（チェリー）"],
    ["Maple Log", "原木（メープル）"], ["Aspen Log", "原木（アスペン）"], ["Grass Block", "草ブロック"], ["Dirt", "土"],
    ["Sand", "砂"], ["Gravel", "砂利"], ["Snow", "雪"], ["Ice", "氷"], ["Sandstone", "砂岩"], ["Maple Leaves", "葉っぱ"],
    ["Block of Quartz", "クォーツ"], ["Obsidian", "黒曜石"], ["Clay", "粘土"], ["Andesite Bricks", "安山岩レンガ"],
  ],
};

/* ---- ブロック名 → おおよその色（3Dスポイト用） ----
 * Bloxd API ではブロックのテクスチャ色を取得できないため、代表色テーブルで近似する。 */
const COLOR_WORDS = [
  ["Light Blue", [58, 175, 217]], ["Light Gray", [142, 142, 134]],
  ["White", [234, 236, 237]], ["Orange", [240, 118, 19]], ["Magenta", [189, 68, 179]],
  ["Yellow", [248, 198, 39]], ["Lime", [112, 185, 25]], ["Pink", [237, 141, 172]],
  ["Gray", [62, 68, 71]], ["Cyan", [21, 137, 145]], ["Purple", [121, 42, 172]],
  ["Blue", [53, 57, 157]], ["Brown", [114, 71, 40]], ["Green", [84, 109, 27]],
  ["Red", [161, 39, 34]], ["Black", [20, 21, 25]],
];
// 素材ごとの補正: [mix対象色, 混ぜる割合, 明るさ倍率]
const MATERIAL_MOD = [
  ["Baked Clay", [150, 100, 80], 0.45, 0.85],
  ["Glass", [255, 255, 255], 0.35, 1.0],
  ["Chalk", [255, 255, 255], 0.2, 1.0],
  ["Concrete", [0, 0, 0], 0, 0.95],
  ["Planks", [160, 130, 80], 0.2, 1.0],
];
const BLOCK_COLORS = {
  "Stone": [125, 125, 125], "Messy Stone": [118, 118, 118], "Smooth Stone": [160, 160, 160],
  "Stone Bricks": [122, 121, 122], "Mossy Stone Bricks": [112, 122, 100], "Cracked Stone Bricks": [116, 115, 116],
  "Mossy Messy Stone": [108, 120, 96], "Engraved Stone": [130, 130, 130], "Andesite Bricks": [136, 136, 138],
  "Diorite Bricks": [200, 200, 202], "Granite Bricks": [154, 106, 89], "Bricks": [150, 97, 83],
  "Dirt": [134, 96, 67], "Messy Dirt": [120, 85, 58], "Rocky Dirt": [118, 96, 78],
  "Grass Block": [106, 160, 62], "Grass": [100, 160, 60], "Pine Grass Block": [80, 130, 70],
  "Sand": [219, 207, 163], "Gravel": [131, 127, 126], "Clay": [160, 166, 179],
  "Snow": [249, 254, 254], "Packed Snow": [235, 242, 245], "Ice": [145, 183, 253], "Ice Bricks": [160, 195, 250],
  "Sandstone": [216, 203, 155], "Smooth Sandstone": [220, 207, 160], "Red Sandstone": [186, 99, 29],
  "Obsidian": [20, 18, 30], "Block of Quartz": [235, 229, 222], "Chiseled Block of Quartz": [230, 224, 216],
  "Maple Wood Planks": [162, 130, 78], "Pine Wood Planks": [114, 84, 48], "Aspen Wood Planks": [196, 179, 123],
  "Jungle Wood Planks": [160, 115, 80], "Cedar Wood Planks": [150, 82, 52], "Cherry Wood Planks": [226, 178, 172],
  "Palm Wood Planks": [190, 150, 90], "Pear Wood Planks": [200, 170, 110], "Plum Wood Planks": [128, 72, 88],
  "Maple Log": [109, 85, 50], "Pine Log": [58, 37, 16], "Aspen Log": [216, 215, 210], "Jungle Log": [85, 67, 25],
  "Cedar Log": [100, 60, 40], "Cherry Log": [54, 33, 44], "Palm Log": [140, 110, 70], "Plum Log": [80, 50, 50],
  "Pear Log": [110, 90, 60],
  "Maple Leaves": [72, 120, 40], "Pine Leaves": [60, 95, 60], "Aspen Leaves": [128, 167, 85],
  "Jungle Leaves": [48, 140, 20], "Cherry Leaves": [240, 170, 200], "Autumn Maple Leaves": [210, 110, 40],
  "Plum Leaves": [150, 90, 160], "Palm Leaves": [70, 150, 50], "Cedar Leaves": [60, 110, 70], "Pear Leaves": [90, 150, 60],
  "Block of Gold": [246, 208, 61], "Block of Iron": [220, 220, 220], "Block of Diamond": [98, 237, 228],
  "Block of Emerald": [42, 203, 87], "Block of Lapis Lazuli": [30, 67, 140], "Block of Coal": [16, 15, 15],
  "Glass": [210, 228, 235], "Baked Clay": [152, 94, 68], "Yellowstone": [225, 200, 90],
  "Green Stone": [90, 120, 90], "Dark Red Brick": [110, 40, 35],
};
// 名前の部分一致で推定するときのキーワード（上から優先）
const BLOCK_KEYWORDS = [
  ["Leaves", [72, 120, 40]], ["Log", [100, 75, 45]], ["Planks", [162, 130, 78]],
  ["Grass", [100, 160, 60]], ["Dirt", [134, 96, 67]], ["Sandstone", [216, 203, 155]], ["Sand", [219, 207, 163]],
  ["Snow", [245, 250, 252]], ["Ice", [150, 185, 250]], ["Brick", [140, 100, 90]], ["Stone", [125, 125, 125]],
  ["Gold", [246, 208, 61]], ["Iron", [210, 210, 210]], ["Diamond", [98, 237, 228]], ["Emerald", [42, 203, 87]],
  ["Quartz", [235, 229, 222]], ["Glass", [210, 228, 235]], ["Water", [60, 110, 220]], ["Lava", [230, 90, 20]],
];
