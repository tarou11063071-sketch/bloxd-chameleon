/* =====================================================================
 * 03_paint.js — 色計算 / プレイヤー状態 / 体の塗り・柄 / Undo / 3Dスポイト
 * ===================================================================== */

/* ---- 色ユーティリティ ---- */
const Color = {
  hsvToRgb(h, s, v) {
    h = ((h % 360) + 360) % 360; s = Util.clamp(s, 0, 100) / 100; v = Util.clamp(v, 0, 100) / 100;
    const c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c;
    let r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; } else if (h < 120) { r = x; g = c; } else if (h < 180) { g = c; b = x; }
    else if (h < 240) { g = x; b = c; } else if (h < 300) { r = x; b = c; } else { r = c; b = x; }
    return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
  },
  // keepH: 無彩色のとき元の色相を保つ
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
  // 文字表示用: 明るい色には暗い文字
  ink(rgb) { return (rgb[0] * 0.299 + rgb[1] * 0.587 + rgb[2] * 0.114) > 150 ? "#202020" : "#ffffff"; },

  // ブロック名 → 代表色（メタ情報 "|..." は除去）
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

/* ---- プレイヤー状態 ---- */
const Players = {
  map: {},
  get(pid) { return Players.map[pid] || null; },
  create(pid) {
    const P = {
      id: pid,
      joinedAt: Util.now(),
      body: Paint.whiteBody(),
      color: { h: 0, s: 0, v: 100 }, // 作成中の色（HSV。RGBは派生）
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
      statue: null, // { poseId, ents: {part: eId}, lastKey }
      uiMode: "paint",
      panel: null, // 3Dパネル { page, ents, ... }
      panelDirty: false,
      spoitArmed: null, // パネルのスポイト待機 { mode, page }
      uiCache: {},
      uiDirty: true,
      hudDirty: true,
      lastAlt: 0,
      placed: false, // テスト部屋に配置済みか
    };
    for (let i = 0; i < CFG.FAV_SLOTS; i++) P.favs.push(null);
    Players.map[pid] = P;
    return P;
  },
  remove(pid) { delete Players.map[pid]; },
  ids() { return Object.keys(Players.map); },
};

/* ---- 塗り ---- */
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
  // 現在の(選択部位, 範囲)から塗る部位リストを決める
  //  単一部位: 選択部位のみ / 上半身・下半身: 選択部位がその範囲に含まれる時だけ範囲全体 / 全身: 6部位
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

  // ---- Undo / Redo ----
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

  // 現在の色で部位を塗る（柄の色付けONなら柄を残して色を重ねる）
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

  // ---- Box メッシュのオプション生成（影 ON/OFF を emissiveColor で表現） ----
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

  // 体の見た目を反映（ポーズ種別に応じてノード添付 or 像）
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

  // ---- 3Dスポイト ----
  // 視線の先のブロックを返す: { name, pos, normal } / null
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

  // mode: "color" 色だけ吸う / "paint" 吸って即塗り / "pattern" 柄ごと吸って塗る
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

  // 吸った場所に小さな色付きキューブを一瞬出す（メッシュ実体 → 自動削除）
  marker(P, hit, rgb) {
    const n = hit.normal || [0, 1, 0];
    const pos = [hit.pos[0] + 0.5 + n[0] * 0.6, hit.pos[1] + 0.5 + n[1] * 0.6, hit.pos[2] + 0.5 + n[2] * 0.6];
    const s = CFG.SPOIT.MARKER_SIZE;
    Meshes.removeOwner(P.id, "marker");
    const eId = Meshes.create(P.id, "marker", { width: s, height: s, depth: s, diffuseColor: [0, 0, 0], emissiveColor: rgb.slice(), hideDist: 64 }, pos, null);
    if (eId) Sched.after(CFG.SPOIT.MARKER_MS, () => Meshes.remove(eId), "marker");
  },

  // ---- お気に入り（プレイヤーDBに保存） ----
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
