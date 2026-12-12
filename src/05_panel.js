/* =====================================================================
 * 05_panel.js — 目の前にポンと出る 3D ペイントパネル
 *  World Code では画面に自由な2D UIを描けないため、Box メッシュ実体でパネルを組み、
 *  プレイヤーの視線（getPlayerFacingInfo）とパネル平面の交点でクリック判定する。
 *  - 照準を合わせると crosshairText に説明（ホバー）
 *  - 左クリックで決定 / しゃがみ+クリックで別動作（部位の色を拾う・お気に入り上書き）
 *  - パネル表示中は移動停止（視点は自由）。他プレイヤーからは opacity 0 で見えなくする
 *  ページ: color（色作成） / palette（パレット） / pattern（質感・柄） / pose（ポーズ）
 * ===================================================================== */

const PANEL_TABS = [
  ["color", "🎨 色"], ["palette", "⭐ パレット"], ["pattern", "🧱 柄"], ["pose", "🧍 ポーズ"],
];
const DARK = [70, 72, 82];

const Panel = {
  // ---- 開く / 閉じる ----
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

  // 同じ位置のままページだけ切り替える（作り直し）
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

  // ---- 生成・更新 ----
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

  // ---- 視線とパネル平面の交点 → ボタン ----
  aim(P) {
    const pn = P.panel;
    const fi = Util.safe("facing", () => api.getPlayerFacingInfo(P.id));
    if (!pn || !fi || !fi.camPos || !fi.dir) return null;
    const n = Util.vscale(pn.f, -1);
    const den = fi.dir[0] * n[0] + fi.dir[1] * n[1] + fi.dir[2] * n[2];
    if (den > -1e-4) return null; // パネルを見ていない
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

  // ---- レイアウト（u: 右+ / v: 上+、単位ブロック。パネル中心が原点） ----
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
    // タブ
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

    // 現在の色プレビュー（クリックで塗る）
    const hsvTxt = Color.hex(cur) + "  H" + c.h + "° S" + c.s + "% V" + c.v + "%";
    add("preview", -1.06, 0.43, 0.42, 0.4, cur, hsvTxt + " … クリックで " + Paint.targetLabel(P) + " を塗る", () => {
      Paint.paintParts(P, Paint.targetParts(P)); Panel.say(P, "🖌 " + Paint.targetLabel(P) + " を塗りました");
    });
    // ミニ人形（向かい合わせなので右腕・右足は見て左側）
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

    // 共通ツール列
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

  // ---- スポイト待機（パネルを閉じ、次の左クリックでブロックから吸う → パネル再表示） ----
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
