/* =====================================================================
 * 06_stage.js — 擬態テスト部屋の自動生成
 *  空中（CFG.STAGE.ORIGIN）に、色帯の壁・素材別の壁・市松模様・柱・家具がある
 *  部屋を作る。チャンクが読み込まれるまで待ち、1tickあたりの処理量を制限して建てる。
 *  使うブロックは全て BLOCK_NAMES のルート名（実在名）のみ。
 * ===================================================================== */

const WOOL16 = ["White", "Light Gray", "Gray", "Black", "Brown", "Red", "Orange", "Yellow", "Lime", "Green", "Cyan", "Light Blue", "Blue", "Purple", "Magenta", "Pink"];

const Stage = {
  ready: false,
  started: false,
  queue: [],
  waitStart: 0,

  bounds() {
    const o = CFG.STAGE.ORIGIN, s = CFG.STAGE.SIZE;
    return { x0: o[0], y0: o[1], z0: o[2], x1: o[0] + s[0] - 1, y1: o[1] + s[1] - 1, z1: o[2] + s[2] - 1 };
  },
  spawnPos() {
    const o = CFG.STAGE.ORIGIN, l = CFG.STAGE.SPAWN_LOCAL;
    return [o[0] + l[0], o[1] + l[1], o[2] + l[2]];
  },

  rect(a, b, block) { Stage.queue.push({ t: "rect", a: a, b: b, block: block }); },
  block(x, y, z, block) { Stage.queue.push({ t: "set", p: [x, y, z], block: block }); },

  start() {
    if (Stage.started) return;
    Stage.started = true;
    Stage.ready = false;
    Stage.waitStart = Util.now();
    Stage.plan();
  },
  rebuild() { Stage.started = false; Stage.queue = []; Stage.start(); },

  plan() {
    const B = Stage.bounds();
    const { x0, y0, z0, x1, y1, z1 } = B;
    const iy0 = y0 + 1, iy1 = y1 - 1;
    Stage.queue = [];

    // 外殻と内部の空気
    Stage.rect([x0, y0, z0], [x1, y0, z1], "Smooth Stone");
    Stage.rect([x0 + 1, iy0, z0 + 1], [x1 - 1, iy1, z1 - 1], "Air");
    Stage.rect([x0, y1, z0], [x1, y1, z1], "Glass");

    // 床のゾーン: 草・木の床・市松
    Stage.rect([x0 + 1, y0, z0 + 1], [-1, y0, -1], "Grass Block");
    Stage.rect([1, y0, 1], [x1 - 1, y0, z1 - 1], "Maple Wood Planks");
    for (let x = x0 + 1; x <= -1; x++) for (let z = 1; z <= z1 - 1; z++) Stage.block(x, y0, z, (x + z) % 2 === 0 ? "Black Wool" : "White Wool");

    // 北の壁（正面）: 16色のウール縦じま
    Stage.rect([x0, iy0, z1], [x1, iy1, z1], "White Concrete");
    for (let i = 0; i < 16; i++) Stage.rect([-8 + i, iy0, z1], [-8 + i, iy1, z1], WOOL16[i] + " Wool");

    // 東の壁: コンクリートの横じま（グラデーション）
    const bands = ["Red", "Orange", "Yellow", "Lime", "Cyan", "Blue", "Purple", "Magenta"];
    for (let i = 0; i < bands.length && iy0 + i <= iy1; i++) Stage.rect([x1, iy0 + i, z0], [x1, iy0 + i, z1], bands[i] + " Concrete");

    // 西の壁: 素材見本（模様の擬態練習）
    const mats = ["Bricks", "Stone Bricks", "Maple Wood Planks", "Maple Log", "Maple Leaves", "Sand", "Snow", "Mossy Stone Bricks"];
    const w = Math.floor((z1 - z0 - 1) / mats.length);
    for (let i = 0; i < mats.length; i++) {
      const za = z0 + 1 + i * w;
      const zb = i === mats.length - 1 ? z1 - 1 : za + w - 1;
      Stage.rect([x0, iy0, za], [x0, iy1, zb], mats[i]);
    }

    // 南の壁（背後）: 市松＋グレー階調
    for (let x = x0; x <= x1; x++) {
      for (let y = iy0; y <= iy1; y++) {
        let b;
        if (y < iy0 + 4) b = (x + y) % 2 === 0 ? "Black Wool" : "White Wool";
        else b = ["Light Gray Wool", "Gray Wool", "Light Gray Concrete", "Gray Concrete"][(y - iy0 - 4) % 4];
        Stage.block(x, y, z0, b);
      }
    }

    // 柱（2x2）
    const pillars = [[-7, 3, "Maple Log"], [5, 3, "Block of Quartz"], [-7, 8, "Red Concrete"], [5, 8, "Mossy Stone Bricks"]];
    for (const p of pillars) Stage.rect([p[0], iy0, p[1]], [p[0] + 1, iy1, p[1] + 1], p[2]);

    // 家具・小物（隠れる練習）
    Stage.rect([-2, iy0, 9], [1, iy0, 10], "Red Wool");
    Stage.rect([-2, iy0 + 1, 10], [1, iy0 + 1, 10], "Red Wool");
    Stage.rect([8, iy0, -10], [9, iy0 + 1, -9], "Maple Leaves");
    Stage.rect([-10, iy0, -10], [-9, iy0 + 2, -10], "Bricks");
    Stage.rect([8, iy0, 8], [10, iy0, 10], "Light Blue Concrete");
    Stage.block(9, iy0 + 1, 9, "Block of Gold");
  },

  chunksLoaded() {
    const B = Stage.bounds();
    const xs = [B.x0, B.x1], ys = [B.y0, B.y1], zs = [B.z0, B.z1];
    for (const x of xs) for (const y of ys) for (const z of zs) {
      const ok = Util.safe("loaded", () => api.isBlockInLoadedChunk(x, y, z));
      if (!ok) return false;
    }
    return true;
  },

  tick() {
    if (!Stage.started || Stage.ready) return;
    if (!Stage.chunksLoaded() && Util.now() - Stage.waitStart < CFG.STAGE.LOAD_TIMEOUT_MS) return;
    let budget = CFG.STAGE.OPS_PER_TICK;
    while (budget > 0 && Stage.queue.length) {
      const op = Stage.queue.shift();
      if (op.t === "rect") { Util.safe("rect", () => api.setBlockRect(op.a, op.b, op.block)); budget -= 8; }
      else { Util.safe("set", () => api.setBlock(op.p[0], op.p[1], op.p[2], op.block)); budget -= 1; }
    }
    if (!Stage.queue.length) {
      Stage.ready = true;
      Util.log("stage ready");
    }
  },
};
