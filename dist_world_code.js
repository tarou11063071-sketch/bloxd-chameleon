/* HueHide World Code v0.1.0 | built 2026-12-12T23:45:02.985Z | generated from src/ by build.js - edit src/, not this file */
const CFG = {
GAME_NAME: "HueHide",
GAME_NAME_JA: "ヒューハイド",
VERSION: "0.1.0",
HOTBAR: [
{ slot: 0, item: "Stick", action: "paint", name: "🎨 ペイントパレット", desc: "右クリック: 目の前にペイントパネルを出す（もう一度で閉じる）" },
{ slot: 1, item: "Bone", action: "pose", name: "🧍 ポーズ", desc: "右クリック: 目の前にポーズパネルを出す" },
{ slot: 2, item: "Gold Bar", action: "lock", name: "🔒 擬態ロック", desc: "右クリック: 移動・向きの固定 ON/OFF" },
{ slot: 3, item: "Iron Bar", action: "reset", name: "🔄 白リセット", desc: "右クリック: 真っ白＆直立に戻す" },
{ slot: 4, item: "Diamond", action: "spoit", name: "💧 3Dスポイト", desc: "右クリック: 見ているブロックの色を吸って即塗り / しゃがみ+右クリック: 柄ごと吸う" },
],
ALT_COOLDOWN_MS: 250,
ALLOW_BUILD: false,
PART_KEYS: ["head", "torso", "armR", "armL", "legR", "legL"],
PARTS: {
head: { node: "HeadMesh", ja: "頭", size: [0.45, 0.45, 0.45], nodeOffset: [0, 0.22, 0] },
torso: { node: "TorsoNode", ja: "胴体", size: [0.5, 0.65, 0.25], nodeOffset: [0, 0, 0] },
armR: { node: "ArmRightMesh", ja: "右腕", size: [0.25, 0.65, 0.25], nodeOffset: [0, -0.2, 0] },
armL: { node: "ArmLeftMesh", ja: "左腕", size: [0.25, 0.65, 0.25], nodeOffset: [0, -0.2, 0] },
legR: { node: "LegRightMesh", ja: "右足", size: [0.25, 0.7, 0.25], nodeOffset: [0, -0.35, 0] },
legL: { node: "LegLeftMesh", ja: "左足", size: [0.25, 0.7, 0.25], nodeOffset: [0, -0.35, 0] },
},
NODE_INFLATE: 1.08,
RANGES: [
{ id: "single", ja: "単一部位" },
{ id: "upper", ja: "上半身", parts: ["head", "torso", "armR", "armL"] },
{ id: "lower", ja: "下半身", parts: ["legR", "legL"] },
{ id: "all", ja: "全身", parts: ["head", "torso", "armR", "armL", "legR", "legL"] },
],
SHADE_EMISSIVE: 0.3,
WHITE: [255, 255, 255],
UNDO_MAX: 40,
RECENT_MAX: 8,
FAV_SLOTS: 8,
DB_FAV_KEY: "hh_favs_v1",
MESH: {
ENGINE_LIMIT: 400,
SAFE_BUDGET: 385,
HIDE_DIST: 96,
},
PANEL: {
DIST: 2.1,
Y_OFFSET: -0.05,
HIT_MARGIN: 0.012,
FLIP_U: 1,
},
STATUE: {
Y_ADJ: 0,
FOLLOW_EPS: 0.01,
},
SPOIT: { MAX_DIST: 48, MARKER_MS: 1200, MARKER_SIZE: 0.22 },
STEP: { H: 5, S: 5, V: 5, RGB: 8 },
HUE_BAR: [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330],
SV_BAR: [0, 25, 50, 75, 100],
STAGE: {
ORIGIN: [-12, 60, -12],
SIZE: [25, 10, 25],
SPAWN_LOCAL: [12.5, 1, 5.5],
LOOK_DIR: [0, 0, 1],
OPS_PER_TICK: 40,
LOAD_TIMEOUT_MS: 12000,
},
PRESETS: [
["白", "#ffffff"], ["ライトグレー", "#b4b4b4"], ["グレー", "#6e6e6e"], ["チャコール", "#3a3a3a"], ["黒", "#111111"],
["赤", "#e02424"], ["朱色", "#ff5a1f"], ["オレンジ", "#ff9a1f"], ["黄色", "#ffd60a"], ["黄緑", "#9be22d"],
["緑", "#2e9d3a"], ["深緑", "#2f5d34"], ["水色", "#53c7f0"], ["青", "#2f5fe0"], ["紺", "#1e2a78"],
["紫", "#8a3ffc"], ["マゼンタ", "#d63fb7"], ["ピンク", "#ff8fb8"], ["茶色", "#7a4a26"], ["ベージュ", "#e6d3a8"],
["草色", "#6aa03e"], ["木材", "#a2824e"], ["石色", "#7d7d7d"], ["砂色", "#dbcfa3"],
],
PATTERNS: [
["Stone", "石"], ["Messy Stone", "荒い石"], ["Smooth Stone", "なめらかな石"], ["Stone Bricks", "石レンガ"],
["Mossy Stone Bricks", "苔石レンガ"], ["Cracked Stone Bricks", "ひび割れ石レンガ"], ["Bricks", "レンガ"],
["Maple Wood Planks", "木材（メープル）"], ["Pine Wood Planks", "木材（パイン）"], ["Cherry Wood Planks", "木材（チェリー）"],
["Maple Log", "原木（メープル）"], ["Aspen Log", "原木（アスペン）"], ["Grass Block", "草ブロック"], ["Dirt", "土"],
["Sand", "砂"], ["Gravel", "砂利"], ["Snow", "雪"], ["Ice", "氷"], ["Sandstone", "砂岩"], ["Maple Leaves", "葉っぱ"],
["Block of Quartz", "クォーツ"], ["Obsidian", "黒曜石"], ["Clay", "粘土"], ["Andesite Bricks", "安山岩レンガ"],
],
};
const COLOR_WORDS = [
["Light Blue", [58, 175, 217]], ["Light Gray", [142, 142, 134]],
["White", [234, 236, 237]], ["Orange", [240, 118, 19]], ["Magenta", [189, 68, 179]],
["Yellow", [248, 198, 39]], ["Lime", [112, 185, 25]], ["Pink", [237, 141, 172]],
["Gray", [62, 68, 71]], ["Cyan", [21, 137, 145]], ["Purple", [121, 42, 172]],
["Blue", [53, 57, 157]], ["Brown", [114, 71, 40]], ["Green", [84, 109, 27]],
["Red", [161, 39, 34]], ["Black", [20, 21, 25]],
];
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
const BLOCK_KEYWORDS = [
["Leaves", [72, 120, 40]], ["Log", [100, 75, 45]], ["Planks", [162, 130, 78]],
["Grass", [100, 160, 60]], ["Dirt", [134, 96, 67]], ["Sandstone", [216, 203, 155]], ["Sand", [219, 207, 163]],
["Snow", [245, 250, 252]], ["Ice", [150, 185, 250]], ["Brick", [140, 100, 90]], ["Stone", [125, 125, 125]],
["Gold", [246, 208, 61]], ["Iron", [210, 210, 210]], ["Diamond", [98, 237, 228]], ["Emerald", [42, 203, 87]],
["Quartz", [235, 229, 222]], ["Glass", [210, 228, 235]], ["Water", [60, 110, 220]], ["Lava", [230, 90, 20]],
];
const Util = {
clamp(v, a, b) { return v < a ? a : v > b ? b : v; },
round(v, n) { const m = Math.pow(10, n || 0); return Math.round(v * m) / m; },
deg(d) { return d * Math.PI / 180; },
now() { return Date.now(); },
copy(o) { return JSON.parse(JSON.stringify(o)); },
safe(label, fn) {
try { return fn(); } catch (e) { Util.log("[" + label + "] " + (e && e.message ? e.message : e)); return undefined; }
},
log(msg) { try { api.log(CFG.GAME_NAME + " " + msg); } catch (e) {   } },
msg(pid, text, color) {
Util.safe("msg", () => api.sendMessage(pid, text, { color: color || "#9be7ff" }));
},
matMul(a, b) {
const r = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) r[i][j] = a[i][0] * b[0][j] + a[i][1] * b[1][j] + a[i][2] * b[2][j];
return r;
},
rotX(t) { const c = Math.cos(t), s = Math.sin(t); return [[1, 0, 0], [0, c, s], [0, -s, c]]; },
rotY(t) { const c = Math.cos(t), s = Math.sin(t); return [[c, 0, -s], [0, 1, 0], [s, 0, c]]; },
rotZ(t) { const c = Math.cos(t), s = Math.sin(t); return [[c, s, 0], [-s, c, 0], [0, 0, 1]]; },
euler(e) { return Util.matMul(Util.matMul(Util.rotZ(e[2]), Util.rotX(e[0])), Util.rotY(e[1])); },
toEuler(m) {
const x = Math.asin(Util.clamp(-m[2][1], -1, 1));
if (Math.abs(Math.cos(x)) > 1e-6) return [x, Math.atan2(m[2][0], m[2][2]), Math.atan2(m[0][1], m[1][1])];
return [x, 0, Math.atan2(-m[1][0], m[0][0])];
},
vmul(v, m) {
return [
v[0] * m[0][0] + v[1] * m[1][0] + v[2] * m[2][0],
v[0] * m[0][1] + v[1] * m[1][1] + v[2] * m[2][1],
v[0] * m[0][2] + v[1] * m[1][2] + v[2] * m[2][2],
];
},
vadd(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; },
vsub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; },
vscale(a, s) { return [a[0] * s, a[1] * s, a[2] * s]; },
vlen(a) { return Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]); },
};
const Sched = {
t: 0,
jobs: [],
after(ms, fn, label) { Sched.jobs.push({ at: Sched.t + ms, fn: fn, label: label || "job" }); },
tick(ms) {
Sched.t += ms;
if (!Sched.jobs.length) return;
const due = [];
const rest = [];
for (const j of Sched.jobs) (j.at <= Sched.t ? due : rest).push(j);
Sched.jobs = rest;
for (const j of due) Util.safe("sched:" + j.label, j.fn);
},
};
const Meshes = {
ents: {},
count: 0,
attached: {},
canCreate(n) { return Meshes.count + (n || 1) <= CFG.MESH.SAFE_BUDGET; },
create(owner, tag, opts, pos, rot, name) {
if (!Meshes.canCreate(1)) return null;
const eId = Util.safe("createMesh", () => (name ? api.attemptCreateMeshEntity("Box", opts, name) : api.attemptCreateMeshEntity("Box", opts)));
if (!eId) return null;
Meshes.ents[eId] = { owner: owner, tag: tag };
Meshes.count++;
if (pos) Util.safe("meshPos", () => api.setPosition(eId, pos[0], pos[1], pos[2]));
if (rot) Util.safe("meshRot", () => api.setEntityRotation(eId, rot[0], rot[1], rot[2]));
return eId;
},
update(eId, opts) {
if (!Meshes.ents[eId]) return;
Util.safe("updateMesh", () => api.updateMeshEntity(eId, "Box", opts));
},
move(eId, pos, rot) {
if (!Meshes.ents[eId]) return;
Util.safe("meshPos", () => api.setPosition(eId, pos[0], pos[1], pos[2]));
if (rot) Util.safe("meshRot", () => api.setEntityRotation(eId, rot[0], rot[1], rot[2]));
},
remove(eId) {
if (!eId || !Meshes.ents[eId]) return;
delete Meshes.ents[eId];
Meshes.count = Math.max(0, Meshes.count - 1);
let ok = false;
try { ok = api.deleteEntity(eId); } catch (e) { ok = false; }
if (!ok) Util.safe("deleteMesh", () => api.deleteMeshEntity(eId));
},
removeOwner(owner, tagPrefix) {
for (const eId of Object.keys(Meshes.ents)) {
const m = Meshes.ents[eId];
if (m.owner === owner && (!tagPrefix || m.tag.indexOf(tagPrefix) === 0)) Meshes.remove(eId);
}
},
removeAll() { for (const eId of Object.keys(Meshes.ents)) Meshes.remove(eId); },
attach(pid, node, opts, offset, rot) {
Util.safe("attach:" + node, () => api.updateEntityNodeMeshAttachment(pid, node, "Box", opts, offset, rot || [0, 0, 0]));
if (!Meshes.attached[pid]) Meshes.attached[pid] = {};
Meshes.attached[pid][node] = true;
},
detach(pid, node) {
Util.safe("detach:" + node, () => api.updateEntityNodeMeshAttachment(pid, node, null));
if (Meshes.attached[pid]) delete Meshes.attached[pid][node];
},
detachAll(pid) {
const nodes = Meshes.attached[pid];
if (!nodes) return;
for (const node of Object.keys(nodes)) Meshes.detach(pid, node);
delete Meshes.attached[pid];
},
cleanupPlayer(pid, leaving) {
Meshes.removeOwner(pid);
if (leaving) delete Meshes.attached[pid];
else Meshes.detachAll(pid);
},
ownerCount(owner) {
let n = 0;
for (const eId of Object.keys(Meshes.ents)) if (Meshes.ents[eId].owner === owner) n++;
return n;
},
};
const Color = {
hsvToRgb(h, s, v) {
h = ((h % 360) + 360) % 360; s = Util.clamp(s, 0, 100) / 100; v = Util.clamp(v, 0, 100) / 100;
const c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c;
let r = 0, g = 0, b = 0;
if (h < 60) { r = c; g = x; } else if (h < 120) { r = x; g = c; } else if (h < 180) { g = c; b = x; }
else if (h < 240) { g = x; b = c; } else if (h < 300) { r = x; b = c; } else { r = c; b = x; }
return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
},
rgbToHsv(rgb, keepH) {
const r = rgb[0] / 255, g = rgb[1] / 255, b = rgb[2] / 255;
const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
let h = 0;
if (d === 0) h = keepH || 0;
else if (mx === r) h = 60 * (((g - b) / d) % 6);
else if (mx === g) h = 60 * ((b - r) / d + 2);
else h = 60 * ((r - g) / d + 4);
if (h < 0) h += 360;
return { h: Math.round(h) % 360, s: mx === 0 ? 0 : Math.round((d / mx) * 100), v: Math.round(mx * 100) };
},
hex(rgb) {
let s = "#";
for (const c of rgb) { const t = Util.clamp(Math.round(c), 0, 255).toString(16); s += t.length < 2 ? "0" + t : t; }
return s;
},
parseHex(str) {
if (typeof str !== "string") return null;
let t = str.trim();
if (t.charAt(0) === "#") t = t.slice(1);
if (t.length === 3) t = t.charAt(0) + t.charAt(0) + t.charAt(1) + t.charAt(1) + t.charAt(2) + t.charAt(2);
if (t.length === 8) t = t.slice(0, 6);
if (t.length !== 6) return null;
const digits = "0123456789abcdefABCDEF";
for (let i = 0; i < 6; i++) if (digits.indexOf(t.charAt(i)) < 0) return null;
return [parseInt(t.slice(0, 2), 16), parseInt(t.slice(2, 4), 16), parseInt(t.slice(4, 6), 16)];
},
mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t].map(Math.round); },
scale(a, k) { return [Util.clamp(Math.round(a[0] * k), 0, 255), Util.clamp(Math.round(a[1] * k), 0, 255), Util.clamp(Math.round(a[2] * k), 0, 255)]; },
ink(rgb) { return (rgb[0] * 0.299 + rgb[1] * 0.587 + rgb[2] * 0.114) > 150 ? "#202020" : "#ffffff"; },
ofBlock(name) {
if (!name || name === "Air") return null;
const root = String(name).split("|")[0].trim();
if (BLOCK_COLORS[root]) return { rgb: BLOCK_COLORS[root].slice(), exact: true, root: root };
for (const cw of COLOR_WORDS) {
if (root.indexOf(cw[0]) === 0) {
let rgb = cw[1].slice();
for (const mm of MATERIAL_MOD) if (root.indexOf(mm[0]) >= 0) rgb = Color.scale(Color.mix(rgb, mm[1], mm[2]), mm[3]);
return { rgb: rgb, exact: true, root: root };
}
}
for (const kw of BLOCK_KEYWORDS) if (root.indexOf(kw[0]) >= 0) return { rgb: kw[1].slice(), exact: false, root: root };
return { rgb: [128, 128, 128], exact: false, root: root };
},
};
const Players = {
map: {},
get(pid) { return Players.map[pid] || null; },
create(pid) {
const P = {
id: pid,
joinedAt: Util.now(),
body: Paint.whiteBody(),
color: { h: 0, s: 0, v: 100 },
range: "single",
selPart: "torso",
tintTex: false,
undo: [],
redo: [],
favs: [],
recent: [],
pose: "stand",
locked: false,
lockPos: null,
lockDir: null,
statue: null,
uiMode: "paint",
panel: null,
panelDirty: false,
spoitArmed: null,
uiCache: {},
uiDirty: true,
hudDirty: true,
lastAlt: 0,
placed: false,
};
for (let i = 0; i < CFG.FAV_SLOTS; i++) P.favs.push(null);
Players.map[pid] = P;
return P;
},
remove(pid) { delete Players.map[pid]; },
ids() { return Object.keys(Players.map); },
};
const Paint = {
whiteBody() {
const b = { shade: true, parts: {} };
for (const k of CFG.PART_KEYS) b.parts[k] = { rgb: CFG.WHITE.slice(), tex: null, tint: false };
return b;
},
curRgb(P) { return Color.hsvToRgb(P.color.h, P.color.s, P.color.v); },
setRgb(P, rgb) { P.color = Color.rgbToHsv(rgb, P.color.h); Paint.touch(P); },
setHsv(P, h, s, v) {
P.color = { h: ((Math.round(h) % 360) + 360) % 360, s: Util.clamp(Math.round(s), 0, 100), v: Util.clamp(Math.round(v), 0, 100) };
Paint.touch(P);
},
touch(P) { P.uiDirty = true; P.hudDirty = true; P.panelDirty = true; },
rangeDef(id) { for (const r of CFG.RANGES) if (r.id === id) return r; return CFG.RANGES[0]; },
partsFor(P, part) {
const r = Paint.rangeDef(P.range);
if (r.parts && r.parts.indexOf(part) >= 0) return r.parts.slice();
return [part];
},
targetParts(P) { return Paint.partsFor(P, P.selPart); },
targetLabel(P) {
const parts = Paint.targetParts(P);
if (parts.length === 1) return CFG.PARTS[parts[0]].ja;
return Paint.rangeDef(P.range).ja;
},
snapshot(P) { return JSON.stringify(P.body); },
pushUndo(P) {
P.undo.push(Paint.snapshot(P));
if (P.undo.length > CFG.UNDO_MAX) P.undo.shift();
P.redo = [];
},
undo(P) {
if (!P.undo.length) return false;
P.redo.push(Paint.snapshot(P));
P.body = JSON.parse(P.undo.pop());
Paint.render(P);
return true;
},
redoAct(P) {
if (!P.redo.length) return false;
P.undo.push(Paint.snapshot(P));
P.body = JSON.parse(P.redo.pop());
Paint.render(P);
return true;
},
addRecent(P, rgb) {
const hx = Color.hex(rgb);
P.recent = P.recent.filter((h) => h !== hx);
P.recent.unshift(hx);
if (P.recent.length > CFG.RECENT_MAX) P.recent.length = CFG.RECENT_MAX;
},
paintParts(P, parts, rgb) {
rgb = rgb || Paint.curRgb(P);
Paint.pushUndo(P);
for (const k of parts) {
const st = P.body.parts[k];
st.rgb = rgb.slice();
if (P.tintTex && st.tex) st.tint = true;
else { st.tex = null; st.tint = false; }
}
Paint.addRecent(P, rgb);
Paint.render(P);
},
applyPattern(P, parts, blockName) {
Paint.pushUndo(P);
for (const k of parts) {
const st = P.body.parts[k];
st.tex = blockName;
st.tint = !!P.tintTex;
if (st.tint) st.rgb = Paint.curRgb(P);
}
Paint.render(P);
},
clearPattern(P, parts) {
Paint.pushUndo(P);
for (const k of parts) { P.body.parts[k].tex = null; P.body.parts[k].tint = false; }
Paint.render(P);
},
setShade(P, on) {
Paint.pushUndo(P);
P.body.shade = !!on;
Paint.render(P);
},
resetWhite(P) {
Paint.pushUndo(P);
const shade = P.body.shade;
P.body = Paint.whiteBody();
P.body.shade = shade;
Paint.render(P);
},
boxOpts(st, shade, size) {
const o = { width: size[0], height: size[1], depth: size[2], hideDist: CFG.MESH.HIDE_DIST };
if (st.tex) {
const base = st.tint ? st.rgb : CFG.WHITE;
o.texture = st.tex;
o.diffuseColor = base.slice();
o.emissiveColor = shade ? [0, 0, 0] : Color.scale(base, 0.55);
} else if (shade) {
o.diffuseColor = st.rgb.slice();
o.emissiveColor = Color.scale(st.rgb, CFG.SHADE_EMISSIVE);
} else {
o.diffuseColor = [0, 0, 0];
o.emissiveColor = st.rgb.slice();
}
return o;
},
render(P) {
Paint.touch(P);
const def = Pose.def(P.pose);
if (def.kind === "statue") Pose.renderStatue(P, false);
else Paint.renderNodes(P);
},
renderNodes(P) {
const inf = CFG.NODE_INFLATE;
for (const k of CFG.PART_KEYS) {
const pc = CFG.PARTS[k];
const size = [pc.size[0] * inf, pc.size[1] * inf, pc.size[2] * inf];
Meshes.attach(P.id, pc.node, Paint.boxOpts(P.body.parts[k], P.body.shade, size), pc.nodeOffset.slice(), [0, 0, 0]);
}
},
lookBlock(pid, hint) {
if (hint && hint.block && hint.block !== "Air" && hint.x !== undefined && hint.x !== null) {
return { name: hint.block, pos: [hint.x, hint.y, hint.z], normal: null };
}
const fi = Util.safe("facing", () => api.getPlayerFacingInfo(pid));
if (fi && fi.camPos && fi.dir) {
const hit = Util.safe("raycast", () => api.raycastForBlock(fi.camPos, fi.dir));
if (hit && hit.position) {
const dist = Util.vlen(Util.vsub(hit.position, fi.camPos));
if (dist <= CFG.SPOIT.MAX_DIST) {
let name = null;
if (hit.blockID !== undefined && hit.blockID !== null) name = Util.safe("idToName", () => api.blockIdToBlockName(hit.blockID));
if (!name || name === "Air") name = Util.safe("getBlock", () => api.getBlock(hit.position));
if (name && name !== "Air") return { name: name, pos: hit.position, normal: hit.normal || null };
}
}
}
const ti = Util.safe("targetInfo", () => api.getPlayerTargetInfo(pid));
if (ti && ti.position) {
const name = Util.safe("getBlock", () => api.getBlock(ti.position));
if (name && name !== "Air") return { name: name, pos: ti.position, normal: ti.normal || null };
}
return null;
},
spoit(P, mode, hint) {
const hit = Paint.lookBlock(P.id, hint);
if (!hit) { UI.notify(P, "💧 スポイト: ブロックが見つかりません（ブロックに照準を合わせてください）", "#ffb4b4"); return false; }
const root = String(hit.name).split("|")[0];
const info = Color.ofBlock(root);
Paint.marker(P, hit, info.rgb);
if (mode === "pattern") {
Paint.applyPattern(P, Paint.targetParts(P), root);
UI.notify(P, "🧱 柄スポイト: 「" + root + "」の模様を " + Paint.targetLabel(P) + " に適用");
return true;
}
Paint.setRgb(P, info.rgb);
if (mode === "paint") Paint.paintParts(P, Paint.targetParts(P), info.rgb);
UI.notify(P, "💧 スポイト: " + root + " → " + Color.hex(info.rgb) + (info.exact ? "" : "（推定色）") + (mode === "paint" ? " を " + Paint.targetLabel(P) + " に塗りました" : ""));
return true;
},
marker(P, hit, rgb) {
const n = hit.normal || [0, 1, 0];
const pos = [hit.pos[0] + 0.5 + n[0] * 0.6, hit.pos[1] + 0.5 + n[1] * 0.6, hit.pos[2] + 0.5 + n[2] * 0.6];
const s = CFG.SPOIT.MARKER_SIZE;
Meshes.removeOwner(P.id, "marker");
const eId = Meshes.create(P.id, "marker", { width: s, height: s, depth: s, diffuseColor: [0, 0, 0], emissiveColor: rgb.slice(), hideDist: 64 }, pos, null);
if (eId) Sched.after(CFG.SPOIT.MARKER_MS, () => Meshes.remove(eId), "marker");
},
loadFavs(P) {
const raw = Util.safe("dbGet", () => api.getPlayerDbValue(P.id, CFG.DB_FAV_KEY));
if (typeof raw !== "string" || !raw) return;
const arr = Util.safe("favParse", () => JSON.parse(raw));
if (!arr || !arr.length) return;
for (let i = 0; i < CFG.FAV_SLOTS; i++) P.favs[i] = arr[i] && Color.parseHex(arr[i]) ? arr[i] : null;
},
saveFavs(P) {
Util.safe("dbSet", () => api.setPlayerDbValue(P.id, CFG.DB_FAV_KEY, JSON.stringify(P.favs)));
},
};
const POSES = [
{ id: "stand", ja: "直立", img: "White Wool", kind: "native", native: "standing", desc: "通常の立ち姿。歩くと手足も動きます" },
{ id: "sit", ja: "座り", img: "Maple Wood Planks", kind: "native", native: "sitting", desc: "その場に座る" },
{ id: "sleep", ja: "寝そべり", img: "Light Blue Wool", kind: "native", native: "sleeping", desc: "横たわる（床・ベッドに紛れる）" },
{ id: "zombie", ja: "前へならえ", img: "Lime Wool", kind: "native", native: "zombie", desc: "両腕を前に伸ばす" },
{ id: "glide", ja: "ムササビ", img: "Cyan Wool", kind: "native", native: "gliding", desc: "滑空ポーズ" },
{ id: "crouch", ja: "しゃがみ", img: "Gray Wool", kind: "statue", hipY: 0.42, limbs: { armR: [-45, 8], armL: [-45, -8] }, desc: "低く縮こまる（低い家具や草むらに）" },
{ id: "banzai", ja: "バンザイ", img: "Yellow Wool", kind: "statue", limbs: { armR: [0, 170], armL: [0, -170] }, desc: "両腕を真上に" },
{ id: "daiji", ja: "大の字", img: "Orange Wool", kind: "statue", limbs: { armR: [0, 125], armL: [0, -125], legR: [0, 25], legL: [0, -25] }, desc: "手足を広げて X 字に" },
{ id: "tpose", ja: "Tポーズ", img: "Red Wool", kind: "statue", limbs: { armR: [0, 90], armL: [0, -90] }, desc: "腕を水平に。柱や十字模様に" },
{ id: "wall", ja: "壁張り付き", img: "Bricks", kind: "statue", body: { offset: [0, 0, 0.3] }, limbs: { armR: [0, 150], armL: [0, -150], legR: [0, 18], legL: [0, -18] }, desc: "壁を向いて使う。体を前に寄せてペタッと貼り付く" },
{ id: "tiltL", ja: "傾き（左）", img: "Purple Wool", kind: "statue", body: { rot: [0, 0, 18] }, limbs: { armR: [0, 10], armL: [0, -10] }, desc: "体ごと左に傾く" },
{ id: "tiltR", ja: "傾き（右）", img: "Magenta Wool", kind: "statue", body: { rot: [0, 0, -18] }, limbs: { armR: [0, 10], armL: [0, -10] }, desc: "体ごと右に傾く" },
{ id: "flamingo", ja: "片足立ち", img: "Pink Wool", kind: "statue", limbs: { armR: [0, 80], armL: [0, -80], legR: [-80, 0] }, desc: "片足を前に上げてバランス" },
{ id: "floor", ja: "床ぺったん", img: "Smooth Stone", kind: "statue", body: { rot: [90, 0, 0], offset: [0, 0.13, 0] }, limbs: { armR: [0, 180], armL: [0, -180] }, desc: "うつ伏せで床と一体化（床の色で塗ると効果大）" },
{ id: "cube", ja: "ブロック化", img: "Stone", kind: "statue", cube: 0.98, desc: "1ブロック大の立方体に変身（胴体の色・柄を使用）" },
];
const Pose = {
def(id) { for (const p of POSES) if (p.id === id) return p; return POSES[0]; },
layout(def) {
const PT = CFG.PARTS;
if (def.cube) {
const s = def.cube;
return [{ part: "torso", size: [s, s, s], pos: [0, s / 2, 0], rot: [0, 0, 0] }];
}
const legLen = def.hipY !== undefined ? def.hipY : PT.legR.size[1];
const torsoW = PT.torso.size[0], torsoH = PT.torso.size[1];
const armW = PT.armR.size[0], armLen = PT.armR.size[1];
const head = PT.head.size[1];
const hipY = legLen, hipX = torsoW / 4;
const shY = hipY + torsoH - armW / 2, shX = torsoW / 2 + armW / 2;
const L = def.limbs || {};
const rad = (a) => (a ? [Util.deg(a[0]), 0, Util.deg(a[1])] : [0, 0, 0]);
const limb = (part, joint, len, size, ang, inset) => {
const e = rad(ang);
const center = Util.vadd(joint, Util.vmul([0, -(len / 2 - inset), 0], Util.euler(e)));
return { part: part, size: size, pos: center, rot: e };
};
const out = [];
const hE = rad(L.head);
out.push({ part: "head", size: PT.head.size.slice(), pos: Util.vadd([0, hipY + torsoH, 0], Util.vmul([0, head / 2, 0], Util.euler(hE))), rot: hE });
out.push({ part: "torso", size: PT.torso.size.slice(), pos: [0, hipY + torsoH / 2, 0], rot: rad(L.torso) });
out.push(limb("armR", [shX, shY, 0], armLen, PT.armR.size.slice(), L.armR, armW / 2));
out.push(limb("armL", [-shX, shY, 0], armLen, PT.armL.size.slice(), L.armL, armW / 2));
const legSize = [PT.legR.size[0], legLen, PT.legR.size[2]];
out.push(limb("legR", [hipX, hipY, 0], legLen, legSize.slice(), L.legR, 0));
out.push(limb("legL", [-hipX, hipY, 0], legLen, legSize.slice(), L.legL, 0));
return out;
},
toWorld(def, item, feet, yaw) {
const b = def.body || {};
const bRot = b.rot ? [Util.deg(b.rot[0]), Util.deg(b.rot[1]), Util.deg(b.rot[2])] : [0, 0, 0];
const pivot = b.pivot || [0, 0, 0];
const off = b.offset || [0, 0, 0];
const Mb = Util.euler(bRot);
const My = Util.rotY(yaw);
const rel = Util.vadd(Util.vadd(Util.vmul(Util.vsub(item.pos, pivot), Mb), pivot), off);
const w = Util.vadd(feet, Util.vmul(rel, My));
w[1] += CFG.STATUE.Y_ADJ;
const M = Util.matMul(Util.matMul(Util.euler(item.rot), Mb), My);
return { pos: w, rot: Util.toEuler(M) };
},
yawOf(pid) {
const fi = Util.safe("facing", () => api.getPlayerFacingInfo(pid));
if (!fi || !fi.dir) return 0;
return Math.atan2(fi.dir[0], fi.dir[2]);
},
apply(P, id) {
const def = Pose.def(id);
const pid = P.id;
if (def.kind === "statue") {
const need = Pose.layout(def).length;
const have = P.statue ? Object.keys(P.statue.ents).length : 0;
if (!Meshes.canCreate(need - have)) {
UI.notify(P, "⚠ メッシュ上限に近いため、このポーズは今使えません（" + Meshes.count + "/" + CFG.MESH.SAFE_BUDGET + "）", "#ffb4b4");
return false;
}
P.pose = def.id;
Meshes.detachAll(pid);
Util.safe("pose", () => api.setPlayerPose(pid, "standing"));
Util.safe("opacity", () => api.setPlayerOpacity(pid, 0));
if (!Pose.renderStatue(P, true)) {
UI.notify(P, "⚠ 像の生成に失敗したため直立に戻しました", "#ffb4b4");
return Pose.apply(P, "stand");
}
} else {
Pose.clearStatue(P);
P.pose = def.id;
Util.safe("opacity", () => api.setPlayerOpacity(pid, 1));
Util.safe("pose", () => (def.offset ? api.setPlayerPose(pid, def.native, def.offset) : api.setPlayerPose(pid, def.native)));
Paint.renderNodes(P);
}
Paint.touch(P);
return true;
},
clearStatue(P) {
Meshes.removeOwner(P.id, "statue");
P.statue = null;
},
renderStatue(P, rebuild) {
const def = Pose.def(P.pose);
const items = Pose.layout(def);
if (rebuild || !P.statue || P.statue.poseId !== def.id) {
Pose.clearStatue(P);
const st = { poseId: def.id, ents: {}, items: items, lastKey: "" };
for (const it of items) {
const eId = Meshes.create(P.id, "statue:" + it.part, Paint.boxOpts(P.body.parts[it.part], P.body.shade, it.size), null, null);
if (!eId) { P.statue = st; Pose.clearStatue(P); return false; }
st.ents[it.part] = eId;
}
P.statue = st;
Pose.placeStatue(P, true);
return true;
}
for (const it of P.statue.items) Meshes.update(P.statue.ents[it.part], Paint.boxOpts(P.body.parts[it.part], P.body.shade, it.size));
return true;
},
placeStatue(P, force) {
if (!P.statue) return;
const def = Pose.def(P.statue.poseId);
let feet, yaw;
if (P.locked && P.lockPos) { feet = P.lockPos; yaw = P.lockYaw || 0; }
else {
feet = Util.safe("pos", () => api.getPosition(P.id));
if (!feet) return;
yaw = Pose.yawOf(P.id);
}
const e = CFG.STATUE.FOLLOW_EPS;
const key = Math.round(feet[0] / e) + "," + Math.round(feet[1] / e) + "," + Math.round(feet[2] / e) + "," + Math.round(yaw * 100);
if (!force && key === P.statue.lastKey) return;
P.statue.lastKey = key;
for (const it of P.statue.items) {
const w = Pose.toWorld(def, it, feet, yaw);
Meshes.move(P.statue.ents[it.part], w.pos, w.rot);
}
},
setLock(P, on) {
const pid = P.id;
if (on) {
const pos = Util.safe("pos", () => api.getPosition(pid));
const fi = Util.safe("facing", () => api.getPlayerFacingInfo(pid));
P.lockPos = pos ? pos.slice() : null;
P.lockDir = fi && fi.dir ? fi.dir.slice() : [0, 0, 1];
P.lockYaw = Math.atan2(P.lockDir[0], P.lockDir[2]);
P.locked = true;
Util.safe("lockOpts", () => api.setClientOptions(pid, { speedMultiplier: 0, jumpAmount: 0, canCrouch: false, forcedCameraDirection: P.lockDir, crosshairText: "🔒 擬態中" }));
Util.safe("vel", () => api.setVelocity(pid, 0, 0, 0));
} else {
P.locked = false;
P.lockPos = null;
for (const k of ["speedMultiplier", "jumpAmount", "canCrouch", "forcedCameraDirection", "crosshairText"]) {
Util.safe("unlock:" + k, () => api.setClientOptionToDefault(pid, k));
}
}
if (P.statue) Pose.placeStatue(P, true);
Paint.touch(P);
},
tick(P) {
if (P.locked && P.lockPos) {
const pos = Util.safe("pos", () => api.getPosition(P.id));
if (pos && Util.vlen(Util.vsub(pos, P.lockPos)) > 0.05) {
Util.safe("lockPos", () => api.setPosition(P.id, P.lockPos[0], P.lockPos[1], P.lockPos[2]));
Util.safe("vel", () => api.setVelocity(P.id, 0, 0, 0));
}
}
if (P.statue) Pose.placeStatue(P, false);
},
};
const PANEL_TABS = [
["color", "🎨 色"], ["palette", "⭐ パレット"], ["pattern", "🧱 柄"], ["pose", "🧍 ポーズ"],
];
const DARK = [70, 72, 82];
const Panel = {
open(P, page) {
Panel.close(P, true);
const fi = Util.safe("facing", () => api.getPlayerFacingInfo(P.id));
if (!fi || !fi.camPos || !fi.dir) return false;
const yaw = Math.atan2(fi.dir[0], fi.dir[2]);
const f = [Math.sin(yaw), 0, Math.cos(yaw)];
const r = [Math.cos(yaw) * CFG.PANEL.FLIP_U, 0, -Math.sin(yaw) * CFG.PANEL.FLIP_U];
const O = Util.vadd(fi.camPos, Util.vscale(f, CFG.PANEL.DIST));
O[1] += CFG.PANEL.Y_OFFSET;
const btns = Panel.layout(P, page);
if (!Meshes.canCreate(btns.length)) return false;
P.panel = { page: page, O: O, r: r, up: [0, 1, 0], f: f, yaw: yaw, ents: {}, sigs: {}, btns: btns, ids: "", hover: "", msg: "", msgUntil: 0 };
if (!Panel.build(P)) { Panel.close(P, true); return false; }
if (!P.locked) Util.safe("freeze", () => api.setClientOptions(P.id, { speedMultiplier: 0, jumpAmount: 0 }));
Util.safe("vel", () => api.setVelocity(P.id, 0, 0, 0));
return true;
},
setPage(P, page) {
const pn = P.panel;
if (!pn) { Panel.open(P, page); return; }
const btns = Panel.layout(P, page);
Meshes.removeOwner(P.id, "panel");
if (!Meshes.canCreate(btns.length)) { Panel.close(P); return; }
pn.page = page; pn.ents = {}; pn.sigs = {}; pn.btns = btns; pn.hover = "";
if (!Panel.build(P)) Panel.close(P);
},
close(P, silent) {
if (!P.panel) return;
Meshes.removeOwner(P.id, "panel");
P.panel = null;
if (!P.locked) {
for (const k of ["speedMultiplier", "jumpAmount", "crosshairText"]) Util.safe("unfreeze", () => api.setClientOptionToDefault(P.id, k));
} else Util.safe("lockText", () => api.setClientOption(P.id, "crosshairText", "🔒 擬態中"));
},
toggle(P, page) {
if (P.panel && P.panel.page === page) { Panel.close(P); return; }
if (!Panel.open(P, page)) {
UI.notify(P, "⚠ パネルを出せないためショップUIで開きます", "#ffb4b4");
UI.open(P, page === "pose" ? "pose" : "paint", page === "pose" ? "hh5_pose" : "hh1_tools");
}
},
worldPos(P, b) {
const pn = P.panel;
const z = b.back ? -0.06 : (b.sel ? 0.04 : 0);
return Util.vadd(Util.vadd(Util.vadd(pn.O, Util.vscale(pn.r, b.u)), Util.vscale(pn.up, b.v)), Util.vscale(pn.f, -z));
},
opts(b) {
const o = { width: b.w, height: b.h, depth: b.back ? 0.02 : (b.sel ? 0.09 : 0.04), hideDist: 24 };
if (b.tex) { o.texture = b.tex; o.diffuseColor = [255, 255, 255]; o.emissiveColor = [150, 150, 150]; }
else { o.diffuseColor = [0, 0, 0]; o.emissiveColor = (b.rgb || DARK).slice(); }
return o;
},
hideFromOthers(P, eId) {
for (const id of Players.ids()) if (id !== P.id) Util.safe("hidePanel", () => api.setOtherEntitySetting(id, eId, "opacity", 0));
},
build(P) {
const pn = P.panel;
pn.ids = pn.btns.map((b) => b.id).join(",");
for (const b of pn.btns) {
const rot = [0, pn.yaw, 0];
const eId = Meshes.create(P.id, "panel:" + b.id, Panel.opts(b), Panel.worldPos(P, b), rot, b.name);
if (!eId) return false;
pn.ents[b.id] = eId;
pn.sigs[b.id] = JSON.stringify(Panel.opts(b)) + b.sel;
Panel.hideFromOthers(P, eId);
}
return true;
},
refresh(P) {
const pn = P.panel;
if (!pn) return;
const btns = Panel.layout(P, pn.page);
if (btns.map((b) => b.id).join(",") !== pn.ids) { Panel.setPage(P, pn.page); return; }
pn.btns = btns;
for (const b of btns) {
const o = Panel.opts(b);
const sig = JSON.stringify(o) + b.sel;
if (pn.sigs[b.id] === sig) continue;
pn.sigs[b.id] = sig;
Meshes.update(pn.ents[b.id], o);
Meshes.move(pn.ents[b.id], Panel.worldPos(P, b), [0, pn.yaw, 0]);
}
},
aim(P) {
const pn = P.panel;
const fi = Util.safe("facing", () => api.getPlayerFacingInfo(P.id));
if (!pn || !fi || !fi.camPos || !fi.dir) return null;
const n = Util.vscale(pn.f, -1);
const den = fi.dir[0] * n[0] + fi.dir[1] * n[1] + fi.dir[2] * n[2];
if (den > -1e-4) return null;
const d = Util.vsub(pn.O, fi.camPos);
const t = (d[0] * n[0] + d[1] * n[1] + d[2] * n[2]) / den;
if (t <= 0) return null;
const p = Util.vsub(Util.vadd(fi.camPos, Util.vscale(fi.dir, t)), pn.O);
const u = p[0] * pn.r[0] + p[2] * pn.r[2];
const v = p[1];
const m = CFG.PANEL.HIT_MARGIN;
for (const b of pn.btns) {
if (!b.act || b.back) continue;
if (Math.abs(u - b.u) <= b.w / 2 + m && Math.abs(v - b.v) <= b.h / 2 + m) return b;
}
return null;
},
click(P) {
const b = Panel.aim(P);
if (!b) return false;
const crouch = !!Util.safe("crouch", () => api.isPlayerCrouching(P.id));
b.act(crouch);
Util.safe("sfx", () => api.playSound(P.id, "harp_pling", 0.5, 1.6));
Paint.touch(P);
return true;
},
say(P, text) {
if (!P.panel) return false;
P.panel.msg = text;
P.panel.msgUntil = Util.now() + 1800;
P.panel.hover = "";
return true;
},
tick(P) {
const pn = P.panel;
if (!pn) return;
if (P.panelDirty) { P.panelDirty = false; Panel.refresh(P); if (!P.panel) return; }
const b = Panel.aim(P);
let text = Util.now() < pn.msgUntil ? pn.msg : (b ? "▶ " + b.hover : "パネルに照準を合わせてクリック");
if (text !== pn.hover) {
pn.hover = text;
Util.safe("hover", () => api.setClientOption(P.id, "crosshairText", text));
}
},
layout(P, page) {
const L = [];
const add = (id, u, v, w, h, look, hover, act, extra) => {
const b = { id: id, u: u, v: v, w: w, h: h, hover: hover, act: act || null, sel: false };
if (Array.isArray(look)) b.rgb = look; else if (look) b.tex = look;
if (extra) for (const k of Object.keys(extra)) b[k] = extra[k];
L.push(b);
return b;
};
const cur = Paint.curRgb(P);
const c = P.color;
const isPose = page === "pose";
add("back", 0, 0.02, 2.75, 1.9, [24, 26, 32], "", null, { back: true });
PANEL_TABS.forEach((t, i) => {
add("tab_" + t[0], -1.05 + i * 0.52, 0.82, 0.48, 0.15, page === t[0] ? [70, 150, 240] : DARK, t[1] + " ページ", () => Panel.setPage(P, t[0]), { name: t[1], sel: page === t[0] });
});
add("close", 1.13, 0.82, 0.3, 0.15, [190, 60, 60], "閉じる", () => Panel.close(P), { name: "✕" });
if (isPose) {
POSES.forEach((d, i) => {
add("pose_" + d.id, -1.0 + (i % 5) * 0.5, 0.5 - Math.floor(i / 5) * 0.27, 0.45, 0.22, d.img, d.ja + " … " + d.desc,
() => { if (Pose.apply(P, d.id)) Panel.say(P, "🧍 " + d.ja); }, { name: d.ja, sel: P.pose === d.id });
});
add("lock", -0.75, -0.42, 0.6, 0.18, P.locked ? [60, 190, 100] : DARK, "擬態ロック（移動・向き固定）: " + (P.locked ? "ON" : "OFF"), () => { Panel.close(P); Game.toggleLock(P); }, { name: "🔒 擬態ロック", sel: P.locked });
add("camera", 0, -0.42, 0.6, 0.18, P.thirdPerson ? [60, 150, 230] : DARK, "三人称カメラで自分を見る: " + (P.thirdPerson ? "ON" : "OFF"), () => UI.toggleCamera(P), { name: "📷 自分を見る", sel: !!P.thirdPerson });
add("reset", 0.75, -0.42, 0.6, 0.18, [235, 235, 235], "真っ白＆直立に戻す", () => Game.whiteReset(P), { name: "🔄 白リセット" });
return L;
}
const hsvTxt = Color.hex(cur) + "  H" + c.h + "° S" + c.s + "% V" + c.v + "%";
add("preview", -1.06, 0.43, 0.42, 0.4, cur, hsvTxt + " … クリックで " + Paint.targetLabel(P) + " を塗る", () => {
Paint.paintParts(P, Paint.targetParts(P)); Panel.say(P, "🖌 " + Paint.targetLabel(P) + " を塗りました");
});
const tgt = Paint.targetParts(P);
const mann = [["head", 1.06, 0.55, 0.16, 0.16], ["torso", 1.06, 0.31, 0.2, 0.28], ["armR", 0.9, 0.31, 0.09, 0.28],
["armL", 1.22, 0.31, 0.09, 0.28], ["legR", 1.01, 0.02, 0.095, 0.28], ["legL", 1.11, 0.02, 0.095, 0.28]];
for (const m of mann) {
const st = P.body.parts[m[0]];
add("part_" + m[0], m[1], m[2], m[3], m[4], st.tex || st.rgb, CFG.PARTS[m[0]].ja + "を塗る（しゃがみ+クリック: この部位の色を拾う）", (crouch) => {
P.selPart = m[0];
if (crouch) { Paint.setRgb(P, st.rgb); Panel.say(P, "🎯 " + CFG.PARTS[m[0]].ja + " の色を拾いました"); return; }
Paint.paintParts(P, Paint.partsFor(P, m[0]));
Panel.say(P, "🖌 " + Paint.targetLabel(P) + " を " + Color.hex(cur) + " で塗りました");
}, { sel: tgt.indexOf(m[0]) >= 0 });
}
const shade = P.body.shade;
const tools = [
["fill", "🪣 全身", [90, 90, 100], "全身を今の色で塗りつぶす", () => { Paint.paintParts(P, CFG.PART_KEYS.slice()); Panel.say(P, "🪣 全身を塗りつぶしました"); }],
["range", "📐 範囲", [90, 90, 100], "ブラシ範囲: " + Paint.rangeDef(P.range).ja + "（クリックで切替）", () => {
const ids = CFG.RANGES.map((x) => x.id); P.range = ids[(ids.indexOf(P.range) + 1) % ids.length]; Panel.say(P, "📐 範囲: " + Paint.rangeDef(P.range).ja);
}],
["spoit", "💧 スポイト", [60, 150, 230], "パネルを閉じて、次にクリックしたブロックの色を吸う（即塗り）", () => Panel.armSpoit(P, "paint")],
["spoit_pat", "🧱 柄スポイト", [150, 110, 80], "パネルを閉じて、次にクリックしたブロックの柄を吸う", () => Panel.armSpoit(P, "pattern")],
["shade", "🌓 影", shade ? [200, 200, 200] : [40, 40, 40], "影: " + (shade ? "ON（自然な陰影）" : "OFF（フラット発光）"), () => { Paint.setShade(P, !P.body.shade); Panel.say(P, "🌓 影 " + (P.body.shade ? "ON" : "OFF")); }],
["undo", "↩ 戻す", [110, 90, 150], "1手戻す（残り " + P.undo.length + "）", () => Panel.say(P, Paint.undo(P) ? "↩ 1手戻しました" : "これ以上戻せません")],
["redo", "↪ やり直し", [110, 90, 150], "やり直す（残り " + P.redo.length + "）", () => Panel.say(P, Paint.redoAct(P) ? "↪ やり直しました" : "やり直す操作がありません")],
["more", "⚙ 詳細", [80, 80, 80], "HEX/数値入力・カラーピッカーなど（ショップ画面）", () => { Panel.close(P); UI.open(P, "paint", "hh2_color"); }],
];
tools.forEach((t, i) => add("tool_" + t[0], -1.12 + i * 0.32, -0.33, 0.29, 0.15, t[2], t[3], t[4], { name: t[1], sel: t[0] === "shade" && shade }));
if (page === "color") {
const row = (key, v, label, values, valOf, prevOf, setTo, step) => {
add(key + "_dn", -0.74, v, 0.09, 0.13, [55, 55, 60], label + " −" + step, () => setTo(valOf() - step), { name: "−" });
const w = 1.2 / values.length;
values.forEach((x, i) => {
const near = Math.abs(valOf() - x) <= (values[1] - values[0]) / 2 - 0.001;
add(key + "_" + i, -0.62 + w / 2 + i * w, v, w * 0.92, 0.13, prevOf(x), label + " " + x + (key === "h" ? "°" : "%"), () => setTo(x), { sel: near });
});
add(key + "_up", 0.7, v, 0.09, 0.13, [55, 55, 60], label + " ＋" + step, () => setTo(valOf() + step), { name: "+" });
};
const sF = c.s < 15 ? 100 : c.s, vF = c.v < 15 ? 100 : c.v;
row("h", 0.55, "色相", CFG.HUE_BAR, () => c.h, (h) => Color.hsvToRgb(h, sF, vF), (h) => Paint.setHsv(P, h, P.color.s < 15 ? 100 : P.color.s, P.color.v < 15 ? 100 : P.color.v), CFG.STEP.H);
row("s", 0.37, "彩度", [0, 20, 40, 60, 80, 100], () => c.s, (s) => Color.hsvToRgb(c.h, s, c.v), (s) => Paint.setHsv(P, P.color.h, s, P.color.v), CFG.STEP.S);
row("v", 0.19, "明度", [0, 20, 40, 60, 80, 100], () => c.v, (v) => Color.hsvToRgb(c.h, c.s, v), (v) => Paint.setHsv(P, P.color.h, P.color.s, v), CFG.STEP.V);
add("rgbinfo", -0.05, 0.02, 1.3, 0.1, cur, "RGB " + cur.join(", ") + " / " + Color.hex(cur), null);
Panel.recentRow(P, add, -0.58);
} else if (page === "palette") {
CFG.PRESETS.forEach((p, i) => {
const prgb = Color.parseHex(p[1]);
add("preset_" + i, -0.7 + (i % 8) * 0.2, 0.55 - Math.floor(i / 8) * 0.18, 0.17, 0.15, prgb, p[0] + " " + p[1], () => { Paint.setRgb(P, prgb); Panel.say(P, "🎨 " + p[0]); });
});
for (let i = 0; i < CFG.FAV_SLOTS; i++) {
const fh = P.favs[i];
add("fav_" + i, -0.7 + i * 0.2, 0.0, 0.17, 0.15, fh ? Color.parseHex(fh) : [40, 40, 44],
fh ? "★" + (i + 1) + " " + fh + "（しゃがみ+クリックで今の色を上書き保存）" : "☆" + (i + 1) + " 空き … クリックで今の色を保存",
(crouch) => {
if (fh && !crouch) { Paint.setRgb(P, Color.parseHex(fh)); Panel.say(P, "★" + (i + 1) + " を呼び出しました"); return; }
P.favs[i] = Color.hex(Paint.curRgb(P)); Paint.saveFavs(P); Panel.say(P, "⭐ スロット" + (i + 1) + " に保存しました");
}, { name: i === 0 ? "★お気に入り" : undefined });
}
Panel.recentRow(P, add, -0.58);
} else if (page === "pattern") {
const tgtSt = P.body.parts[P.selPart];
CFG.PATTERNS.forEach((p, i) => {
add("pat_" + i, -0.7 + (i % 8) * 0.2, 0.55 - Math.floor(i / 8) * 0.2, 0.17, 0.17, p[0], p[1] + " を " + Paint.targetLabel(P) + " に貼る",
() => { Paint.applyPattern(P, Paint.targetParts(P), p[0]); Panel.say(P, "🧱 " + p[1] + " を貼りました"); }, { sel: tgtSt.tex === p[0] });
});
add("tex_none", -0.55, -0.58, 0.5, 0.16, [235, 235, 235], "柄を外して単色に戻す（" + Paint.targetLabel(P) + "）", () => { Paint.clearPattern(P, Paint.targetParts(P)); Panel.say(P, "🚫 柄を外しました"); }, { name: "🚫 柄を外す" });
add("tex_tint", 0.05, -0.58, 0.5, 0.16, P.tintTex ? cur : DARK, "柄に今の色を重ねる: " + (P.tintTex ? "ON" : "OFF"), () => { P.tintTex = !P.tintTex; }, { name: "🎨 色を重ねる", sel: P.tintTex });
}
return L;
},
recentRow(P, add, v) {
for (let i = 0; i < 8; i++) {
const rh = P.recent[i];
add("recent_" + i, -0.7 + i * 0.2, v, 0.17, 0.14, rh ? Color.parseHex(rh) : [40, 40, 44], rh ? "最近の色 " + rh : "最近の色（まだなし）",
rh ? () => { Paint.setRgb(P, Color.parseHex(rh)); Panel.say(P, "🕘 " + rh); } : null, { name: i === 0 ? "🕘 最近" : undefined });
}
},
armSpoit(P, mode) {
const page = P.panel ? P.panel.page : "color";
Panel.close(P);
P.spoitArmed = { mode: mode, page: page };
Util.safe("spoitText", () => api.setClientOption(P.id, "crosshairText", mode === "pattern" ? "🧱 柄を吸うブロックをクリック" : "💧 色を吸うブロックをクリック"));
},
fireSpoit(P, hint) {
const a = P.spoitArmed;
P.spoitArmed = null;
Paint.spoit(P, a.mode, hint);
Panel.open(P, a.page);
if (P.panel) Panel.say(P, a.mode === "pattern" ? "🧱 柄を吸いました" : "💧 色を吸って塗りました");
},
};
const UI_CATS = [
{ key: "hh1_tools", group: "paint", title: "🛠 ツール", prio: 100, desc: "ブラシ・塗りつぶし・3Dスポイト・影・Undo" },
{ key: "hh2_color", group: "paint", title: "🎨 色作成", prio: 90, desc: "色相/彩度/明度・RGB・カラーピッカーで色を作る" },
{ key: "hh3_palette", group: "paint", title: "⭐ パレット", prio: 80, desc: "基本色プリセット・お気に入り・最近使った色" },
{ key: "hh4_texture", group: "paint", title: "🧱 質感・柄", prio: 70, desc: "ブロックの模様を体に貼る" },
{ key: "hh5_pose", group: "pose", title: "🧍 ポーズ", prio: 60, desc: "ワンクリックでポーズ変更・擬態ロック" },
];
const SWATCH_IMG = "White Wool";
const UI = {
inited: false,
init() {
if (UI.inited) return;
UI.inited = true;
for (const c of UI_CATS) {
Util.safe("cat:" + c.key, () => api.configureShopCategory(c.key, { customTitle: c.title, sortPriority: c.prio, description: c.desc, autoSelectCategory: false }));
}
},
notify(P, text, color) {
if (P.panel && Panel.say(P, text)) return;
if (P.shopAt && Util.now() - P.shopAt < 60000) Util.safe("overShop", () => api.sendOverShopInfo(P.id, text));
else Util.msg(P.id, text, color);
},
open(P, group, catKey) {
P.uiMode = group;
P.uiDirty = true;
P.shopAt = Util.now();
UI.flush(P);
Util.safe("openShop", () => api.openShop(P.id, false, catKey));
},
item(cat, key, prio, image, title, desc, extra) {
const o = { image: image, cost: 0, customTitle: title, description: desc, sortPriority: prio, buyButtonText: "決定" };
if (extra) for (const k of Object.keys(extra)) o[k] = extra[k];
return { cat: cat, key: key, item: o };
},
colorDesc(rgb) {
const hsv = Color.rgbToHsv(rgb);
return Color.hex(rgb) + "\nRGB " + rgb.join(", ") + "\nHSV " + hsv.h + "°, " + hsv.s + "%, " + hsv.v + "%";
},
swatch(cat, key, prio, rgb, title, desc, extra) {
const o = UI.item(cat, key, prio, SWATCH_IMG, title, desc, extra);
o.item.imageColour = Color.hex(rgb);
return o;
},
nowItem(P, cat) {
const rgb = Paint.curRgb(P);
return UI.swatch(cat, "now", 1000, rgb, "🖌 今の色で塗る → " + Paint.targetLabel(P),
"■ 作成中の色\n" + UI.colorDesc(rgb) + "\n対象: " + Paint.targetLabel(P), { buyButtonText: "塗る" });
},
items(P) {
const L = [];
const rgb = Paint.curRgb(P);
const c = P.color;
const onoff = (b) => (b ? "ON" : "OFF");
let T = "hh1_tools";
L.push(UI.nowItem(P, T));
let pr = 900;
for (const k of CFG.PART_KEYS) {
const st = P.body.parts[k];
const sel = P.selPart === k;
const tgt = Paint.partsFor(P, k).map((x) => CFG.PARTS[x].ja).join("・");
L.push(UI.swatch(T, "part_" + k, pr--, st.rgb, (sel ? "▶ " : "🖌 ") + CFG.PARTS[k].ja,
"ブラシ: 「" + CFG.PARTS[k].ja + "」を選んで今の色で塗る\n塗る範囲: " + tgt + "\n今の部位の色: " + Color.hex(st.rgb) + (st.tex ? "\n柄: " + st.tex : ""),
{ isSelected: sel, buyButtonText: "塗る" }));
}
L.push(UI.swatch(T, "fill", 800, rgb, "🪣 全身塗りつぶし", "6部位すべてを今の色で一気に塗る", { buyButtonText: "塗る" }));
const rd = Paint.rangeDef(P.range);
L.push(UI.item(T, "range", 790, "Stick", "📐 ブラシ範囲: " + rd.ja,
"押すたびに 単一部位 → 上半身 → 下半身 → 全身 と切り替え\n上半身=頭・胴体・両腕 / 下半身=両足", { buyButtonText: "切替" }));
L.push(UI.item(T, "spoit", 780, "Diamond", "💧 3Dスポイト（色）",
"UIを開く前に見ていたブロックの色を吸い取る\n（ホットバーの💧なら吸って即塗り）", { buyButtonText: "吸う" }));
L.push(UI.item(T, "spoit_paint", 775, "Diamond", "💧 スポイト＆即塗り", "見ていたブロックの色を吸って、そのまま対象に塗る", { buyButtonText: "吸って塗る" }));
L.push(UI.item(T, "spoit_pat", 770, "Stone Bricks", "🧱 柄スポイト", "見ていたブロックの模様ごと吸い取って対象に貼る", { buyButtonText: "吸う" }));
L.push(UI.swatch(T, "pick_part", 760, P.body.parts[P.selPart].rgb, "🎯 部位から色を拾う", "選択中の部位（" + CFG.PARTS[P.selPart].ja + "）の色を作成中の色にする", { buyButtonText: "拾う" }));
L.push(UI.item(T, "shade", 750, P.body.shade ? "Black Wool" : "White Wool", "🌓 影: " + onoff(P.body.shade),
"ON: 自然な陰影（周囲のブロックと同じ光の当たり方）\nOFF: 影なしのフラット発光（暗い場所でも色がそのまま）", { isSelected: P.body.shade, buyButtonText: "切替" }));
L.push(UI.item(T, "undo", 740, "Iron Bar", "↩ 1手戻す（" + P.undo.length + "）", "直前の塗り・柄・影の変更を取り消す", { canBuy: P.undo.length > 0, buyButtonText: "戻す" }));
L.push(UI.item(T, "redo", 735, "Gold Bar", "↪ やり直す（" + P.redo.length + "）", "取り消した操作をやり直す", { canBuy: P.redo.length > 0, buyButtonText: "進む" }));
L.push(UI.item(T, "camera", 730, "Compass", "📷 自分を見る: " + onoff(P.thirdPerson), "三人称カメラで自分の体を確認する", { isSelected: !!P.thirdPerson, buyButtonText: "切替" }));
L.push(UI.item(T, "reset", 700, "White Concrete", "🔄 白リセット", "体を真っ白＆直立に戻す（1手戻すで復元可）", { buyButtonText: "リセット" }));
T = "hh2_color";
L.push(UI.nowItem(P, T));
L.push(UI.swatch(T, "picker", 990, rgb, "🎨 カラーピッカー", "好きな色を直接えらぶ", { userInput: { type: "color", initialValue: Color.hex(rgb) } }));
L.push(UI.swatch(T, "hex", 985, rgb, "#️⃣ HEX入力", "例: #4a7a2c / 4a7a2c", { userInput: { type: "text", placeholderText: "#rrggbb", initialValue: Color.hex(rgb) } }));
const sF = c.s < 15 ? 100 : c.s, vF = c.v < 15 ? 100 : c.v;
pr = 900;
for (const h of CFG.HUE_BAR) {
const prev = Color.hsvToRgb(h, sF, vF);
L.push(UI.swatch(T, "hue_" + h, pr--, prev, "色相 " + h + "°", "色相（H）バー\n" + UI.colorDesc(prev), { isSelected: c.h === h, buyButtonText: "選ぶ" }));
}
pr = 850;
for (const s of CFG.SV_BAR) {
const prev = Color.hsvToRgb(c.h, s, c.v);
L.push(UI.swatch(T, "sat_" + s, pr--, prev, "彩度 " + s + "%", "彩度（S）バー\n" + UI.colorDesc(prev), { isSelected: c.s === s, buyButtonText: "選ぶ" }));
}
pr = 800;
for (const v of CFG.SV_BAR) {
const prev = Color.hsvToRgb(c.h, c.s, v);
L.push(UI.swatch(T, "val_" + v, pr--, prev, "明度 " + v + "%", "明度（V）バー\n" + UI.colorDesc(prev), { isSelected: c.v === v, buyButtonText: "選ぶ" }));
}
pr = 700;
const fine = [["h", "色相", CFG.STEP.H, "°"], ["s", "彩度", CFG.STEP.S, "%"], ["v", "明度", CFG.STEP.V, "%"], ["r", "赤 R", CFG.STEP.RGB, ""], ["g", "緑 G", CFG.STEP.RGB, ""], ["b", "青 B", CFG.STEP.RGB, ""]];
for (const f of fine) {
for (const sign of [-1, 1]) {
const prev = UI.stepped(P, f[0], sign * f[2]);
L.push(UI.swatch(T, "step_" + f[0] + "_" + (sign > 0 ? "up" : "dn"), pr--, prev, f[1] + " " + (sign > 0 ? "+" : "−") + f[2] + f[3], "微調整\n→ " + UI.colorDesc(prev), { buyButtonText: sign > 0 ? "＋" : "−" }));
}
}
pr = 600;
const cur = { h: c.h, s: c.s, v: c.v, r: rgb[0], g: rgb[1], b: rgb[2] };
const lim = { h: "0〜359", s: "0〜100", v: "0〜100", r: "0〜255", g: "0〜255", b: "0〜255" };
for (const f of fine) {
L.push(UI.swatch(T, "in_" + f[0], pr--, rgb, "✏ " + f[1] + " = " + cur[f[0]] + f[3], f[1] + " を数値で入力（" + lim[f[0]] + "）", { userInput: { type: "number", placeholderText: lim[f[0]], initialValue: String(cur[f[0]]) } }));
}
T = "hh3_palette";
L.push(UI.nowItem(P, T));
const slots = [];
for (let i = 0; i < CFG.FAV_SLOTS; i++) slots.push("スロット" + (i + 1));
L.push(UI.swatch(T, "fav_save", 990, rgb, "⭐ 今の色をお気に入りに保存", "保存先スロットを選んで決定（上書き）", { userInput: { type: "dropdown", dropdownOptions: slots, initialValue: slots[0] } }));
pr = 900;
for (let i = 0; i < CFG.FAV_SLOTS; i++) {
const fh = P.favs[i];
if (fh) L.push(UI.swatch(T, "fav_" + i, pr--, Color.parseHex(fh), "★" + (i + 1) + " " + fh, "お気に入り色を呼び出す\n" + UI.colorDesc(Color.parseHex(fh)), { buyButtonText: "使う" }));
else L.push(UI.item(T, "fav_" + i, pr--, "Glass", "☆" + (i + 1) + "（空き）", "押すと今の色をここに保存", { buyButtonText: "保存" }));
}
pr = 800;
for (let i = 0; i < CFG.RECENT_MAX; i++) {
const rh = P.recent[i];
if (rh) L.push(UI.swatch(T, "recent_" + i, pr--, Color.parseHex(rh), "🕘 " + rh, "最近塗った色", { buyButtonText: "使う" }));
else L.push(UI.item(T, "recent_" + i, pr--, "Glass", "🕘 ―", "最近塗った色（まだありません）", { canBuy: false, hidden: true }));
}
pr = 700;
CFG.PRESETS.forEach((p, i) => {
const prgb = Color.parseHex(p[1]);
L.push(UI.swatch(T, "preset_" + i, pr--, prgb, p[0], "基本カラー\n" + UI.colorDesc(prgb), { buyButtonText: "使う" }));
});
T = "hh4_texture";
const tgtSt = P.body.parts[P.selPart];
L.push(UI.item(T, "tex_none", 1000, "White Wool", "🚫 柄を外す → " + Paint.targetLabel(P), "対象の柄を外して単色に戻す\n現在（" + CFG.PARTS[P.selPart].ja + "）: " + (tgtSt.tex || "なし"), { buyButtonText: "外す" }));
L.push(UI.swatch(T, "tex_tint", 990, P.tintTex ? rgb : CFG.WHITE, "🎨 柄に色を重ねる: " + onoff(P.tintTex), "ON: 柄に作成中の色をかける（色付きレンガ等）\nOFF: ブロック本来の模様のまま", { isSelected: P.tintTex, buyButtonText: "切替" }));
L.push(UI.item(T, "spoit_pat", 985, "Stone Bricks", "🧱 柄スポイト", "見ていたブロックの模様ごと吸い取って対象に貼る", { buyButtonText: "吸う" }));
pr = 900;
CFG.PATTERNS.forEach((p, i) => {
const extra = { isSelected: tgtSt.tex === p[0], buyButtonText: "貼る" };
if (P.tintTex) extra.imageColour = Color.hex(rgb);
L.push(UI.item(T, "pat_" + i, pr--, p[0], p[1], "「" + p[0] + "」の模様を " + Paint.targetLabel(P) + " に貼る", extra));
});
T = "hh5_pose";
L.push(UI.item(T, "lock", 1000, "Gold Bar", (P.locked ? "🔒" : "🔓") + " 擬態ロック: " + onoff(P.locked), "移動・ジャンプ・向きを固定して背景に溶け込む\n（ホットバーの🔒でも切替）", { isSelected: P.locked, buyButtonText: "切替" }));
L.push(UI.item(T, "camera", 990, "Compass", "📷 自分を見る: " + onoff(P.thirdPerson), "三人称カメラでポーズを確認", { isSelected: !!P.thirdPerson, buyButtonText: "切替" }));
pr = 900;
for (const d of POSES) {
const tag = d.kind === "statue" ? "（カスタム）" : "";
L.push(UI.item(T, "pose_" + d.id, pr--, d.img, (P.pose === d.id ? "▶ " : "") + d.ja, d.desc + tag, { isSelected: P.pose === d.id, buyButtonText: "このポーズ" }));
}
L.push(UI.item(T, "reset", 700, "White Concrete", "🔄 白リセット", "体を真っ白＆直立に戻す", { buyButtonText: "リセット" }));
const groupOf = {};
for (const cat of UI_CATS) groupOf[cat.key] = cat.group;
for (const e of L) if (groupOf[e.cat] !== P.uiMode) e.item.hidden = true;
return L;
},
stepped(P, ch, d) {
const c = P.color;
if (ch === "h") return Color.hsvToRgb(c.h + d, c.s, c.v);
if (ch === "s") return Color.hsvToRgb(c.h, c.s + d, c.v);
if (ch === "v") return Color.hsvToRgb(c.h, c.s, c.v + d);
const rgb = Paint.curRgb(P);
const i = { r: 0, g: 1, b: 2 }[ch];
rgb[i] = Util.clamp(rgb[i] + d, 0, 255);
return rgb;
},
flush(P) {
if (!P.uiDirty) return;
P.uiDirty = false;
const list = UI.items(P);
for (const e of list) {
const id = e.cat + "/" + e.key;
const sig = JSON.stringify(e.item);
if (P.uiCache[id] === sig) continue;
P.uiCache[id] = sig;
Util.safe("shopItem:" + id, () => api.createShopItemForPlayer(P.id, e.cat, e.key, e.item));
}
},
hud(P) {
if (!P.hudDirty) return;
P.hudDirty = false;
const rgb = Paint.curRgb(P);
const hx = Color.hex(rgb);
const pd = Pose.def(P.pose);
const lines = [
{ str: CFG.GAME_NAME + "（" + CFG.GAME_NAME_JA + "）\n", style: { color: "#9be7ff", fontWeight: "bold" } },
{ str: "■■■■ ", style: { color: hx } },
{ str: hx + "\n", style: { color: "#ffffff" } },
{ str: "H " + P.color.h + "°  S " + P.color.s + "%  V " + P.color.v + "%\n", style: { color: "#dddddd" } },
{ str: "R " + rgb[0] + "  G " + rgb[1] + "  B " + rgb[2] + "\n", style: { color: "#dddddd" } },
{ str: "対象: " + Paint.targetLabel(P) + "\n", style: { color: "#ffe08a" } },
{ str: "影: " + (P.body.shade ? "ON" : "OFF") + "  ポーズ: " + pd.ja + "\n", style: { color: "#ffffff" } },
{ str: P.locked ? "🔒 擬態ロック中" : "🔓 移動できます", style: { color: P.locked ? "#7dff9b" : "#bbbbbb" } },
];
Util.safe("hud", () => api.setClientOption(P.id, "RightInfoText", lines));
},
onBuy(P, cat, key, input) {
P.shopAt = Util.now();
const num = (s) => { const n = parseFloat(s); return isNaN(n) ? null : n; };
const c = P.color;
if (key === "now") { Paint.paintParts(P, Paint.targetParts(P)); UI.notify(P, "🖌 " + Paint.targetLabel(P) + " を " + Color.hex(Paint.curRgb(P)) + " で塗りました"); }
else if (key.indexOf("part_") === 0) {
const k = key.slice(5);
if (CFG.PARTS[k]) { P.selPart = k; Paint.paintParts(P, Paint.partsFor(P, k)); UI.notify(P, "🖌 " + Paint.targetLabel(P) + " を塗りました"); }
}
else if (key === "fill") { Paint.paintParts(P, CFG.PART_KEYS.slice()); UI.notify(P, "🪣 全身を塗りつぶしました"); }
else if (key === "range") {
const ids = CFG.RANGES.map((r) => r.id);
P.range = ids[(ids.indexOf(P.range) + 1) % ids.length];
UI.notify(P, "📐 ブラシ範囲: " + Paint.rangeDef(P.range).ja);
}
else if (key === "spoit") Paint.spoit(P, "color");
else if (key === "spoit_paint") Paint.spoit(P, "paint");
else if (key === "spoit_pat") Paint.spoit(P, "pattern");
else if (key === "pick_part") { Paint.setRgb(P, P.body.parts[P.selPart].rgb); UI.notify(P, "🎯 " + CFG.PARTS[P.selPart].ja + " の色を拾いました"); }
else if (key === "shade") { Paint.setShade(P, !P.body.shade); UI.notify(P, "🌓 影 " + (P.body.shade ? "ON" : "OFF")); }
else if (key === "undo") UI.notify(P, Paint.undo(P) ? "↩ 1手戻しました" : "これ以上戻せません");
else if (key === "redo") UI.notify(P, Paint.redoAct(P) ? "↪ やり直しました" : "やり直す操作がありません");
else if (key === "camera") UI.toggleCamera(P);
else if (key === "reset") Game.whiteReset(P);
else if (key === "picker" || key === "hex") {
const rgb = Color.parseHex(input);
if (rgb) { Paint.setRgb(P, rgb); UI.notify(P, "🎨 " + Color.hex(rgb) + " を作成しました"); }
else UI.notify(P, "⚠ 色の形式が正しくありません（例: #4a7a2c）", "#ffb4b4");
}
else if (key.indexOf("hue_") === 0) Paint.setHsv(P, +key.slice(4), c.s < 15 ? 100 : c.s, c.v < 15 ? 100 : c.v);
else if (key.indexOf("sat_") === 0) Paint.setHsv(P, c.h, +key.slice(4), c.v);
else if (key.indexOf("val_") === 0) Paint.setHsv(P, c.h, c.s, +key.slice(4));
else if (key.indexOf("step_") === 0) {
const parts = key.split("_");
const step = { h: CFG.STEP.H, s: CFG.STEP.S, v: CFG.STEP.V, r: CFG.STEP.RGB, g: CFG.STEP.RGB, b: CFG.STEP.RGB }[parts[1]];
const d = parts[2] === "up" ? step : -step;
if (parts[1] === "h") Paint.setHsv(P, c.h + d, c.s, c.v);
else if (parts[1] === "s") Paint.setHsv(P, c.h, c.s + d, c.v);
else if (parts[1] === "v") Paint.setHsv(P, c.h, c.s, c.v + d);
else Paint.setRgb(P, UI.stepped(P, parts[1], d));
}
else if (key.indexOf("in_") === 0) {
const ch = key.slice(3), n = num(input);
if (n === null) UI.notify(P, "⚠ 数値を入力してください", "#ffb4b4");
else if (ch === "h") Paint.setHsv(P, n, c.s, c.v);
else if (ch === "s") Paint.setHsv(P, c.h, n, c.v);
else if (ch === "v") Paint.setHsv(P, c.h, c.s, n);
else {
const rgb = Paint.curRgb(P);
rgb[{ r: 0, g: 1, b: 2 }[ch]] = Util.clamp(Math.round(n), 0, 255);
Paint.setRgb(P, rgb);
}
}
else if (key === "fav_save") {
const idx = Util.clamp((parseInt(String(input || "").replace("スロット", ""), 10) || 1) - 1, 0, CFG.FAV_SLOTS - 1);
P.favs[idx] = Color.hex(Paint.curRgb(P));
Paint.saveFavs(P);
UI.notify(P, "⭐ スロット" + (idx + 1) + " に保存しました");
}
else if (key.indexOf("fav_") === 0) {
const idx = +key.slice(4);
if (P.favs[idx]) { Paint.setRgb(P, Color.parseHex(P.favs[idx])); UI.notify(P, "★" + (idx + 1) + " を呼び出しました"); }
else { P.favs[idx] = Color.hex(Paint.curRgb(P)); Paint.saveFavs(P); UI.notify(P, "⭐ スロット" + (idx + 1) + " に保存しました"); }
}
else if (key.indexOf("recent_") === 0) { const rh = P.recent[+key.slice(7)]; if (rh) Paint.setRgb(P, Color.parseHex(rh)); }
else if (key.indexOf("preset_") === 0) { const p = CFG.PRESETS[+key.slice(7)]; if (p) { Paint.setRgb(P, Color.parseHex(p[1])); UI.notify(P, "🎨 " + p[0]); } }
else if (key === "tex_none") { Paint.clearPattern(P, Paint.targetParts(P)); UI.notify(P, "🚫 " + Paint.targetLabel(P) + " の柄を外しました"); }
else if (key === "tex_tint") { P.tintTex = !P.tintTex; Paint.touch(P); }
else if (key.indexOf("pat_") === 0) {
const p = CFG.PATTERNS[+key.slice(4)];
if (p) { Paint.applyPattern(P, Paint.targetParts(P), p[0]); UI.notify(P, "🧱 " + p[1] + " を " + Paint.targetLabel(P) + " に貼りました"); }
}
else if (key === "lock") Game.toggleLock(P);
else if (key.indexOf("pose_") === 0) { if (Pose.apply(P, key.slice(5))) UI.notify(P, "🧍 ポーズ: " + Pose.def(P.pose).ja); }
Paint.touch(P);
UI.flush(P);
UI.hud(P);
},
toggleCamera(P) {
P.thirdPerson = !P.thirdPerson;
Util.safe("zoom", () => api.setCameraZoom(P.id, P.thirdPerson ? 4 : 0));
Paint.touch(P);
},
};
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
Stage.rect([x0, y0, z0], [x1, y0, z1], "Smooth Stone");
Stage.rect([x0 + 1, iy0, z0 + 1], [x1 - 1, iy1, z1 - 1], "Air");
Stage.rect([x0, y1, z0], [x1, y1, z1], "Glass");
Stage.rect([x0 + 1, y0, z0 + 1], [-1, y0, -1], "Grass Block");
Stage.rect([1, y0, 1], [x1 - 1, y0, z1 - 1], "Maple Wood Planks");
for (let x = x0 + 1; x <= -1; x++) for (let z = 1; z <= z1 - 1; z++) Stage.block(x, y0, z, (x + z) % 2 === 0 ? "Black Wool" : "White Wool");
Stage.rect([x0, iy0, z1], [x1, iy1, z1], "White Concrete");
for (let i = 0; i < 16; i++) Stage.rect([-8 + i, iy0, z1], [-8 + i, iy1, z1], WOOL16[i] + " Wool");
const bands = ["Red", "Orange", "Yellow", "Lime", "Cyan", "Blue", "Purple", "Magenta"];
for (let i = 0; i < bands.length && iy0 + i <= iy1; i++) Stage.rect([x1, iy0 + i, z0], [x1, iy0 + i, z1], bands[i] + " Concrete");
const mats = ["Bricks", "Stone Bricks", "Maple Wood Planks", "Maple Log", "Maple Leaves", "Sand", "Snow", "Mossy Stone Bricks"];
const w = Math.floor((z1 - z0 - 1) / mats.length);
for (let i = 0; i < mats.length; i++) {
const za = z0 + 1 + i * w;
const zb = i === mats.length - 1 ? z1 - 1 : za + w - 1;
Stage.rect([x0, iy0, za], [x0, iy1, zb], mats[i]);
}
for (let x = x0; x <= x1; x++) {
for (let y = iy0; y <= iy1; y++) {
let b;
if (y < iy0 + 4) b = (x + y) % 2 === 0 ? "Black Wool" : "White Wool";
else b = ["Light Gray Wool", "Gray Wool", "Light Gray Concrete", "Gray Concrete"][(y - iy0 - 4) % 4];
Stage.block(x, y, z0, b);
}
}
const pillars = [[-7, 3, "Maple Log"], [5, 3, "Block of Quartz"], [-7, 8, "Red Concrete"], [5, 8, "Mossy Stone Bricks"]];
for (const p of pillars) Stage.rect([p[0], iy0, p[1]], [p[0] + 1, iy1, p[1] + 1], p[2]);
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
const Game = {
inited: false,
init() {
if (Game.inited) return;
Game.inited = true;
UI.init();
Stage.start();
Util.log("v" + CFG.VERSION + " init");
},
giveHotbar(P) {
const pid = P.id;
Util.safe("clearInv", () => api.clearInventory(pid));
for (const h of CFG.HOTBAR) {
Util.safe("slot" + h.slot, () => api.setItemSlot(pid, h.slot, h.item, null, { customDisplayName: h.name, customDescription: h.desc }));
}
Util.safe("selSlot", () => api.setSelectedInventorySlotI(pid, 0));
},
setupPlayer(P) {
const pid = P.id;
Game.giveHotbar(P);
Util.safe("clientOpts", () => api.setClientOptions(pid, {
canChange: CFG.ALLOW_BUILD,
canPickUpItems: false,
canCraft: false,
canSeeNametagsThroughWalls: false,
fallDamage: false,
}));
Pose.apply(P, "stand");
Sched.after(800, () => { if (Players.get(pid)) Paint.render(P); }, "rejoinPaint");
},
placeInStage(P) {
const s = Stage.spawnPos();
Util.safe("tp", () => api.setPosition(P.id, s[0], s[1], s[2]));
Util.safe("vel", () => api.setVelocity(P.id, 0, 0, 0));
Util.safe("look", () => api.setCameraDirection(P.id, CFG.STAGE.LOOK_DIR));
},
welcome(P) {
Util.msg(P.id, "🦎 " + CFG.GAME_NAME + "（" + CFG.GAME_NAME_JA + "）へようこそ！ 体を塗って背景に溶け込もう", "#9be7ff");
for (const h of CFG.HOTBAR) Util.msg(P.id, "  " + h.name + " … " + h.desc, "#dddddd");
Util.msg(P.id, "  チャット「/hh help」で調整コマンド一覧", "#aaaaaa");
},
whiteReset(P) {
if (P.locked) Pose.setLock(P, false);
Pose.apply(P, "stand");
Paint.resetWhite(P);
UI.notify(P, "🔄 白リセットしました（1手戻すで元に戻せます）");
},
toggleLock(P) {
Pose.setLock(P, !P.locked);
UI.notify(P, P.locked ? "🔒 擬態ロック ON（移動・向き固定）" : "🔓 擬態ロック OFF");
},
heldAction(pid) {
const held = Util.safe("held", () => api.getHeldItem(pid));
if (!held || !held.name) return null;
for (const h of CFG.HOTBAR) if (h.item === held.name) return h.action;
return null;
},
onAlt(P, hint) {
const action = Game.heldAction(P.id);
if (!action) return;
const t = Util.now();
if (t - P.lastAlt < CFG.ALT_COOLDOWN_MS) return;
P.lastAlt = t;
P.spoitArmed = null;
if (action === "paint") Panel.toggle(P, P.panel && P.panel.page !== "pose" ? P.panel.page : "color");
else if (action === "pose") Panel.toggle(P, "pose");
else if (action === "lock") { Panel.close(P); Game.toggleLock(P); }
else if (action === "reset") Game.whiteReset(P);
else if (action === "spoit") {
Panel.close(P);
P.shopAt = 0;
const crouch = Util.safe("crouch", () => api.isPlayerCrouching(P.id));
Paint.spoit(P, crouch ? "pattern" : "paint", hint);
}
UI.flush(P);
UI.hud(P);
},
command(P, raw) {
const parts = String(raw).trim().replace("/", "").split(" ").filter((s) => s.length);
if (parts[0] !== "hh") return false;
const pid = P.id;
const sub = parts[1] || "help";
const n = (i) => parseFloat(parts[i]);
const rerenderAll = () => { for (const id of Players.ids()) { const Q = Players.get(id); if (Q.statue) Pose.renderStatue(Q, true); else Paint.render(Q); } };
if (sub === "help") {
const lines = [
"/hh tp … テスト部屋のスポーンへ戻る",
"/hh stage … テスト部屋を建て直す",
"/hh mesh … メッシュ実体の使用数",
"/hh cal node <部位> x y z … ノード添付のオフセット",
"/hh cal size <部位> 幅 高さ 奥行 … 部位の箱サイズ",
"/hh cal inflate 倍率 … ノード添付の拡大率",
"/hh cal statueY y … 像（カスタムポーズ）の上下補正",
"/hh cal flip … 3Dパネルの左右反転 / /hh cal dist 距離 … パネルまでの距離",
"/hh cal dump … 現在の調整値を表示（01_config.js に貼り付け用）",
"部位: " + CFG.PART_KEYS.join(", "),
];
for (const l of lines) Util.msg(pid, l, "#dddddd");
} else if (sub === "tp") Game.placeInStage(P);
else if (sub === "stage") { Stage.rebuild(); for (const id of Players.ids()) Players.get(id).placed = false; Util.msg(pid, "テスト部屋を再生成します"); }
else if (sub === "mesh") Util.msg(pid, "メッシュ実体: " + Meshes.count + " / 予算 " + CFG.MESH.SAFE_BUDGET + "（上限 " + CFG.MESH.ENGINE_LIMIT + "）, あなた: " + Meshes.ownerCount(pid));
else if (sub === "cal") {
const what = parts[2];
const part = CFG.PARTS[parts[3]];
if (what === "node" && part && parts.length >= 7) part.nodeOffset = [n(4), n(5), n(6)];
else if (what === "size" && part && parts.length >= 7) part.size = [n(4), n(5), n(6)];
else if (what === "inflate" && !isNaN(n(3))) CFG.NODE_INFLATE = n(3);
else if (what === "statueY" && !isNaN(n(3))) CFG.STATUE.Y_ADJ = n(3);
else if (what === "flip") { CFG.PANEL.FLIP_U = -CFG.PANEL.FLIP_U; if (P.panel) Panel.open(P, P.panel.page); Util.msg(pid, "パネル左右反転: " + CFG.PANEL.FLIP_U); return true; }
else if (what === "dist" && !isNaN(n(3))) { CFG.PANEL.DIST = n(3); if (P.panel) Panel.open(P, P.panel.page); return true; }
else if (what === "dump") {
for (const k of CFG.PART_KEYS) Util.msg(pid, k + ": size " + JSON.stringify(CFG.PARTS[k].size) + " nodeOffset " + JSON.stringify(CFG.PARTS[k].nodeOffset), "#dddddd");
Util.msg(pid, "NODE_INFLATE " + CFG.NODE_INFLATE + " / STATUE.Y_ADJ " + CFG.STATUE.Y_ADJ, "#dddddd");
return true;
} else { Util.msg(pid, "使い方: /hh help", "#ffb4b4"); return true; }
rerenderAll();
Util.msg(pid, "調整を反映しました（/hh cal dump で確認）");
} else Util.msg(pid, "不明なコマンド。/hh help を見てください", "#ffb4b4");
return true;
},
};
onPlayerJoin = (playerId, fromGameReset) => {
Util.safe("join", () => {
Game.init();
const P = Players.get(playerId) || Players.create(playerId);
Paint.loadFavs(P);
Game.setupPlayer(P);
P.placed = false;
Game.welcome(P);
});
};
onPlayerLeave = (playerId, serverIsShuttingDown) => {
Util.safe("leave", () => {
Meshes.cleanupPlayer(playerId, true);
Players.remove(playerId);
});
};
tick = (ms) => {
Util.safe("tick", () => {
Sched.tick(ms || 50);
Stage.tick();
for (const pid of Players.ids()) {
const P = Players.get(pid);
if (!P) continue;
if (!P.placed) {
Game.placeInStage(P);
if (Stage.ready) {
P.placed = true;
Util.msg(pid, "🏠 擬態テスト部屋に到着！ 🎨パレットを右クリックして体を塗ってみよう", "#7dff9b");
}
continue;
}
Pose.tick(P);
Panel.tick(P);
UI.flush(P);
UI.hud(P);
}
});
};
onPlayerAltAction = (playerId, x, y, z, block, targetEId) => {
Util.safe("alt", () => {
const P = Players.get(playerId);
if (P) Game.onAlt(P, { x: x, y: y, z: z, block: block });
});
};
onPlayerClick = (playerId, wasAltClick, x, y, z, block, targetEId) => {
Util.safe("click", () => {
const P = Players.get(playerId);
if (!P || wasAltClick) return;
if (P.spoitArmed) { Panel.fireSpoit(P, { x: x, y: y, z: z, block: block }); return; }
if (P.panel) Panel.click(P);
});
};
onPlayerBoughtShopItem = (playerId, categoryKey, itemKey, item, userInput) => {
Util.safe("buy", () => {
const P = Players.get(playerId);
if (P && String(categoryKey).indexOf("hh") === 0) UI.onBuy(P, categoryKey, itemKey, userInput);
});
};
playerCommand = (playerId, command) => {
const P = Players.get(playerId);
if (!P) return false;
const r = Util.safe("cmd", () => Game.command(P, command));
return !!r;
};
onPlayerChangeBlock = (playerId, x, y, z, fromBlock, toBlock) => {
if (!CFG.ALLOW_BUILD) return "preventChange";
};
onPlayerDropItem = (playerId, x, y, z, itemName, itemAmount, fromIdx) => "preventDrop";
onRespawnRequest = (playerId) => {
const P = Players.get(playerId);
if (P) {
Sched.after(600, () => {
if (!Players.get(playerId)) return;
if (P.statue) { Util.safe("opacity", () => api.setPlayerOpacity(playerId, 0)); Pose.placeStatue(P, true); }
else Paint.render(P);
}, "respawnPaint");
}
return Stage.spawnPos();
};
onClose = (serverIsShuttingDown) => {
Util.safe("close", () => Meshes.removeAll());
};
