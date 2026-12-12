#!/usr/bin/env node
/*
 * tools/smoke_test.js — dist_world_code.js をモック api 上で実行する簡易テスト
 *
 *   node tools/smoke_test.js [BLOCK_NAMES.txt] [ITEM_NAMES.txt]
 *
 * 参加 → 部屋生成 → ホットバー右クリック → 全ショップボタン → 全ポーズ → ロック
 * → 退出 までを流し、次を確認する:
 *   - 例外（Util.safe が握りつぶしたものも api.log から検出）が出ないこと
 *   - 退出後にメッシュ実体が 0 個に戻ること（deleteEntity でクリーンアップ）
 *   - 名前リストを渡した場合: setItemSlot / setBlock / setBlockRect / texture / ショップ画像
 *     に実在しない名前が使われていないこと
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const code = fs.readFileSync(path.join(ROOT, "dist_world_code.js"), "utf8");

function loadNames(file) {
  if (!file || !fs.existsSync(file)) return null;
  const set = new Set();
  for (const line of fs.readFileSync(file, "utf8").split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    set.add(t.replace(/\s*\[[^\]]*\]\s*$/, "").split("|")[0]);
  }
  return set;
}
const BLOCKS = loadNames(process.argv[2]);
const ITEMS = loadNames(process.argv[3]);
if (BLOCKS) BLOCKS.add("Air");

const errors = [];
const nameIssues = new Set();
const checkBlock = (n, where) => { if (BLOCKS && !BLOCKS.has(n)) nameIssues.add(where + ": unknown block '" + n + "'"); };
const checkItem = (n, where) => {
  if (ITEMS && !ITEMS.has(n) && !(BLOCKS && BLOCKS.has(n))) nameIssues.add(where + ": unknown item '" + n + "'");
};

// ---- モック api ----
const meshes = new Map();
const attachments = new Map();
const shop = new Map(); // "pid|cat|key" -> item
const calls = {};
let meshSeq = 0;
let held = { p1: "Stick" };
let selected = 0;
const hotbar = {};
const world = new Map();
let pos = [0, 0, 0];
let lookDir = [0, 0, 1];

const impl = {
  log: (...a) => { const s = a.join(" "); if (s.includes("[")) errors.push("api.log: " + s); },
  now: () => Date.now(),
  sendMessage: () => {},
  sendOverShopInfo: () => {},
  setClientOption: () => {},
  setClientOptions: (pid, o) => { if (typeof o !== "object") throw new Error("setClientOptions bad"); },
  setClientOptionToDefault: () => {},
  clearInventory: () => {},
  setItemSlot: (pid, i, name, amt, attrs) => { checkItem(name, "setItemSlot"); hotbar[i] = name; },
  setSelectedInventorySlotI: (pid, i) => { selected = i; },
  getHeldItem: (pid) => ({ name: held[pid], amount: 1, attributes: {} }),
  setPosition: (id, x, y, z) => { if (id.charAt(0) === "p") pos = Array.isArray(x) ? x : [x, y, z]; else if (!meshes.has(id)) throw new Error("setPosition on missing entity " + id); },
  getPosition: (id) => pos.slice(),
  setVelocity: () => {},
  setCameraDirection: () => {},
  setCameraZoom: () => {},
  getPlayerFacingInfo: () => ({ camPos: [pos[0], pos[1] + 1.6, pos[2]], dir: lookDir.slice(), angleDir: { theta: 0, phi: 0 }, moveHeading: 0 }),
  raycastForBlock: () => ({ blockID: 42, position: [0, 64, 12], normal: [0, 0, -1], adjacent: [0, 64, 11] }),
  blockIdToBlockName: () => "Lime Wool",
  getBlock: (x, y, z) => "Stone",
  getPlayerTargetInfo: () => ({ position: [0, 64, 12], normal: [0, 0, -1], adjacent: [0, 64, 11] }),
  isPlayerCrouching: () => false,
  isBlockInLoadedChunk: () => true,
  setBlock: (x, y, z, b) => { checkBlock(b, "setBlock"); world.set(x + "," + y + "," + z, b); },
  setBlockRect: (a, b, name) => { checkBlock(name, "setBlockRect"); },
  attemptCreateMeshEntity: (type, opts, name) => {
    if (name !== undefined && typeof name !== "string") throw new Error("mesh name must be string");
    if (type !== "Box") throw new Error("unexpected mesh type " + type);
    if (opts.texture) checkBlock(opts.texture, "Box.texture");
    if (meshes.size >= 400) return null;
    const id = "mesh" + ++meshSeq;
    meshes.set(id, opts);
    return id;
  },
  updateMeshEntity: (id, type, opts) => { if (!meshes.has(id)) throw new Error("update missing mesh " + id); if (opts.texture) checkBlock(opts.texture, "Box.texture"); },
  setEntityRotation: (id, x, y, z) => { if (![x, y, z].every(Number.isFinite)) throw new Error("rotation NaN"); },
  deleteEntity: (id) => meshes.delete(id),
  deleteMeshEntity: (id) => meshes.delete(id),
  updateEntityNodeMeshAttachment: (pid, node, type, opts, offset, rot) => {
    const valid = ["TorsoNode", "HeadMesh", "ArmRightMesh", "ArmLeftMesh", "LegLeftMesh", "LegRightMesh"];
    if (!valid.includes(node)) throw new Error("bad node " + node);
    if (type === null) { attachments.delete(pid + node); return; }
    if (opts.texture) checkBlock(opts.texture, "attach.texture");
    for (const k of ["width", "height", "depth"]) if (!(opts[k] > 0)) throw new Error("bad box size");
    attachments.set(pid + node, opts);
  },
  setPlayerPose: (pid, pose) => {
    if (!["standing", "sitting", "zombie", "gliding", "driving", "sleeping", "riding"].includes(pose)) throw new Error("bad pose " + pose);
  },
  setPlayerOpacity: () => {},
  configureShopCategory: () => {},
  createShopItemForPlayer: (pid, cat, key, item) => {
    if (typeof item.image !== "string") throw new Error("shop image missing " + key);
    checkItem(item.image, "shop.image(" + key + ")");
    shop.set(pid + "|" + cat + "|" + key, JSON.parse(JSON.stringify(item)));
  },
  openShop: () => {},
  playSound: () => {},
  setOtherEntitySetting: () => {},
  getPlayerDbValue: () => null,
  setPlayerDbValue: (pid, k, v) => { if (typeof v !== "string" && typeof v !== "number") throw new Error("db value type"); },
};
const api = new Proxy(impl, {
  get(t, k) {
    if (!(k in t)) throw new Error("mock api missing: " + String(k));
    return (...a) => { calls[k] = (calls[k] || 0) + 1; return t[k](...a); };
  },
});

const ctx = vm.createContext({ api, console, Date, Math, JSON });
vm.runInContext(code, ctx, { filename: "dist_world_code.js" });
const run = (s) => vm.runInContext(s, ctx);
const tick = (n) => { for (let i = 0; i < n; i++) ctx.tick(50); };

// ---- シナリオ ----
ctx.onPlayerJoin("p1", false);
tick(60);
if (!run("Stage.ready")) errors.push("stage not ready after 60 ticks");
if (!run("Players.get('p1').placed")) errors.push("player not placed in stage");
if (attachments.size !== 6) errors.push("expected 6 node attachments after join, got " + attachments.size);
for (const [, o] of attachments) if (o.emissiveColor && o.diffuseColor.join() !== "255,255,255") errors.push("body not white on join");

// ホットバー右クリック
for (const item of ["Stick", "Stick", "Bone", "Gold Bar", "Gold Bar", "Diamond", "Iron Bar"]) {
  held.p1 = item;
  run("Players.get('p1').lastAlt = 0");
  ctx.onPlayerAltAction("p1", 0, 64, 12, "Red Wool", null);
  tick(1);
}
if (run("Players.get('p1').body.parts.torso.rgb.join()") !== "255,255,255") errors.push("white reset failed");

// 3Dパネル: 全ページの全ボタンを視線を向けてクリック
const aimAt = (bid) => {
  const w = JSON.parse(run(`(function(){const P=Players.get('p1');const b=P.panel.btns.find(x=>x.id===${JSON.stringify(bid)});return JSON.stringify(Panel.worldPos(P,b));})()`));
  const cam = [pos[0], pos[1] + 1.6, pos[2]];
  const d = [w[0] - cam[0], w[1] - cam[1], w[2] - cam[2]];
  const l = Math.hypot(...d);
  lookDir = d.map((x) => x / l);
};
for (const page of ["color", "palette", "pattern", "pose"]) {
  lookDir = [0, 0, 1];
  held.p1 = page === "pose" ? "Bone" : "Stick";
  run("Players.get('p1').lastAlt = 0; Panel.close(Players.get('p1'))");
  ctx.onPlayerAltAction("p1", undefined, undefined, undefined, "Air", null);
  if (!run("!!Players.get('p1').panel")) { errors.push("panel did not open for " + page); continue; }
  run(`Panel.setPage(Players.get('p1'), '${page}')`);
  const ids = JSON.parse(run("JSON.stringify(Players.get('p1').panel.btns.filter(b=>b.act).map(b=>b.id))"));
  for (const id of ids) {
    if (id === "close" || id.startsWith("tab_") || ["tool_more", "tool_spoit", "tool_spoit_pat", "lock"].includes(id)) continue;
    if (!run("!!Players.get('p1').panel")) break;
    if (!run(`Players.get('p1').panel.btns.some(b=>b.id==='${id}')`)) continue;
    aimAt(id);
    const hit = run("(function(){const b=Panel.aim(Players.get('p1'));return b?b.id:null})()");
    if (hit !== id) { errors.push("aim mismatch on " + page + "/" + id + " → " + hit); continue; }
    ctx.onPlayerClick("p1", false, undefined, undefined, undefined, "Air", null);
    tick(1);
  }
  run("(function(){const Q=Players.get('p1'); if(Q.pose!=='stand') Pose.apply(Q,'stand');})()");
}
// パネルのスポイト: 待機 → ブロッククリック → パネル再表示
run("Panel.open(Players.get('p1'),'color')");
aimAt("tool_spoit");
ctx.onPlayerClick("p1", false, undefined, undefined, undefined, "Air", null);
if (!run("!!Players.get('p1').spoitArmed")) errors.push("spoit not armed");
ctx.onPlayerClick("p1", false, 0, 64, 12, "Red Wool", null);
if (run("Players.get('p1').body.parts.torso.rgb.join()") !== "161,39,34") errors.push("panel spoit did not paint red: " + run("Players.get('p1').body.parts.torso.rgb.join()"));
if (!run("!!Players.get('p1').panel")) errors.push("panel not reopened after spoit");
aimAt("close"); ctx.onPlayerClick("p1", false, undefined, undefined, undefined, "Air", null);
if (run("!!Players.get('p1').panel")) errors.push("close button failed");
if (run("Object.values(Meshes.ents).filter(m=>m.tag.indexOf('panel')===0).length") !== 0) errors.push("panel meshes left after close");
lookDir = [0, 0, 1];
run("Players.get('p1').range='single'; Players.get('p1').selPart='torso'");

// 全ショップボタン（入力付きは妥当な値で）
const inputs = { picker: "#4a7a2c", hex: "3366ff", fav_save: "スロット3", in_h: "200", in_s: "70", in_v: "80", in_r: "10", in_g: "200", in_b: "30" };
run("Players.get('p1').uiMode = 'paint'; Players.get('p1').uiDirty = true; UI.flush(Players.get('p1'))");
const keys = [...shop.keys()].filter((k) => k.startsWith("p1|"));
for (const k of keys) {
  const [, cat, key] = k.split("|");
  if (key.startsWith("pose_") || key === "lock") continue;
  ctx.onPlayerBoughtShopItem("p1", cat, key, shop.get(k), inputs[key]);
  tick(1);
}
// 全ポーズ（像ポーズはメッシュ実体を使う）
for (const k of keys.filter((k) => k.includes("|pose_"))) {
  const [, cat, key] = k.split("|");
  ctx.onPlayerBoughtShopItem("p1", cat, key, shop.get(k));
  pos = [pos[0] + 0.3, pos[1], pos[2]];
  tick(3);
  const statue = run("!!Players.get('p1').statue");
  const isStatue = run("Pose.def(Players.get('p1').pose).kind === 'statue'");
  if (statue !== isStatue) errors.push("pose " + key + ": statue state mismatch");
  if (isStatue && meshes.size < 1) errors.push("pose " + key + ": no meshes");
  // 像ポーズ中の塗り・柄・影も確認
  ctx.onPlayerBoughtShopItem("p1", "hh1_tools", "fill", {}, undefined);
  ctx.onPlayerBoughtShopItem("p1", "hh4_texture", "pat_3", {}, undefined);
  ctx.onPlayerBoughtShopItem("p1", "hh1_tools", "shade", {}, undefined);
  ctx.onPlayerBoughtShopItem("p1", "hh1_tools", "undo", {}, undefined);
}
// ロック中の像
ctx.onPlayerBoughtShopItem("p1", "hh5_pose", "pose_daiji", {}, undefined);
ctx.onPlayerBoughtShopItem("p1", "hh5_pose", "lock", {}, undefined);
tick(5);
if (!run("Players.get('p1').locked")) errors.push("lock did not turn on");
ctx.onPlayerBoughtShopItem("p1", "hh5_pose", "lock", {}, undefined);
// 不正入力
ctx.onPlayerBoughtShopItem("p1", "hh2_color", "hex", {}, "zzz");
ctx.onPlayerBoughtShopItem("p1", "hh2_color", "in_h", {}, "abc");
// コマンド
for (const c of ["hh help", "/hh mesh", "hh cal node armR 0 -0.3 0", "hh cal statueY 0.1", "hh cal dump", "hh tp", "foo"]) ctx.playerCommand("p1", c);
// リスポーン
ctx.onRespawnRequest("p1");
tick(20);

const meshesBeforeLeave = meshes.size;
ctx.onPlayerLeave("p1", false);
tick(40);
if (meshes.size !== 0) errors.push("meshes left after leave: " + meshes.size);
if (run("Meshes.count") !== 0) errors.push("Meshes.count not 0 after leave");

// 2人目の参加/退出（部屋は再生成しない）
ctx.onPlayerJoin("p2", false);
held.p2 = "Bone";
tick(5);
ctx.onPlayerLeave("p2", false);
ctx.onClose(true);

// ---- 結果 ----
console.log("api calls:", Object.keys(calls).length, "kinds,", Object.values(calls).reduce((a, b) => a + b, 0), "total");
console.log("shop items for p1:", keys.length, "| meshes before leave:", meshesBeforeLeave, "| hotbar:", JSON.stringify(hotbar));
console.log("name check:", BLOCKS ? "blocks ✔ list loaded" : "blocks (skipped)", ITEMS ? "/ items ✔ list loaded" : "/ items (skipped)");
for (const n of nameIssues) errors.push(n);
if (errors.length) {
  console.error("✘ smoke test failed:\n  - " + errors.join("\n  - "));
  process.exit(1);
}
console.log("✔ smoke test passed");
