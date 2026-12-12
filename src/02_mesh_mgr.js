/* =====================================================================
 * 02_mesh_mgr.js — 共通ユーティリティ / タイマー / メッシュ管理
 *  - Bloxd の World Code には setTimeout が無いので tick 駆動のスケジューラを持つ
 *  - メッシュ実体（attemptCreateMeshEntity）は上限400。全て Meshes 経由で作成し、
 *    退出・リセット・ポーズ変更時に deleteEntity で確実に消す。
 *  - ノード添付（updateEntityNodeMeshAttachment）も記録し、退出時に外す。
 * ===================================================================== */

const Util = {
  clamp(v, a, b) { return v < a ? a : v > b ? b : v; },
  round(v, n) { const m = Math.pow(10, n || 0); return Math.round(v * m) / m; },
  deg(d) { return d * Math.PI / 180; },
  now() { return Date.now(); },
  copy(o) { return JSON.parse(JSON.stringify(o)); },
  // 実行時エラーでゲーム全体を止めない
  safe(label, fn) {
    try { return fn(); } catch (e) { Util.log("[" + label + "] " + (e && e.message ? e.message : e)); return undefined; }
  },
  log(msg) { try { api.log(CFG.GAME_NAME + " " + msg); } catch (e) { /* noop */ } },
  msg(pid, text, color) {
    Util.safe("msg", () => api.sendMessage(pid, text, { color: color || "#9be7ff" }));
  },
  // ---- 3x3 行列（行ベクトル規約: v' = v·M。Babylon の rotation(x,y,z) と同じ Z→X→Y 順） ----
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

/* ---- tick 駆動スケジューラ ---- */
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

/* ---- メッシュ実体 & ノード添付の管理 ---- */
const Meshes = {
  ents: {}, // eId -> { owner, tag }
  count: 0,
  attached: {}, // playerId -> { nodeName: true }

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

  // 退出時: 実体削除＋ノード添付解除。leaving=true の時はエンティティ自体が消えるので添付解除APIは呼ばない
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
