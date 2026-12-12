/* =====================================================================
 * 05_ui.js — 専用UI（ショップAPI）＋ HUD
 *  ショップのカテゴリー＝タブ。アイテム＝ボタン（cost 0）。
 *  プレイヤーごとに createShopItemForPlayer で中身を差し替え、前回送信内容と
 *  同じものは送らない（差分更新）。ペイントUIとポーズUIは hidden で切り替える。
 * ===================================================================== */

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

  // ---- 通知（ショップ操作中はショップ上に、それ以外はチャットに） ----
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

  // ---- アイテム定義ヘルパー ----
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

  // ---- 全アイテム生成 ----
  items(P) {
    const L = [];
    const rgb = Paint.curRgb(P);
    const c = P.color;
    const onoff = (b) => (b ? "ON" : "OFF");

    /* ① ツール */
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

    /* ② 色作成 */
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

    /* ③ パレット */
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

    /* ④ 質感・柄 */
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

    /* ⑤ ポーズ */
    T = "hh5_pose";
    L.push(UI.item(T, "lock", 1000, "Gold Bar", (P.locked ? "🔒" : "🔓") + " 擬態ロック: " + onoff(P.locked), "移動・ジャンプ・向きを固定して背景に溶け込む\n（ホットバーの🔒でも切替）", { isSelected: P.locked, buyButtonText: "切替" }));
    L.push(UI.item(T, "camera", 990, "Compass", "📷 自分を見る: " + onoff(P.thirdPerson), "三人称カメラでポーズを確認", { isSelected: !!P.thirdPerson, buyButtonText: "切替" }));
    pr = 900;
    for (const d of POSES) {
      const tag = d.kind === "statue" ? "（カスタム）" : "";
      L.push(UI.item(T, "pose_" + d.id, pr--, d.img, (P.pose === d.id ? "▶ " : "") + d.ja, d.desc + tag, { isSelected: P.pose === d.id, buyButtonText: "このポーズ" }));
    }
    L.push(UI.item(T, "reset", 700, "White Concrete", "🔄 白リセット", "体を真っ白＆直立に戻す", { buyButtonText: "リセット" }));

    // ペイントUI / ポーズUI の切り替え
    const groupOf = {};
    for (const cat of UI_CATS) groupOf[cat.key] = cat.group;
    for (const e of L) if (groupOf[e.cat] !== P.uiMode) e.item.hidden = true;
    return L;
  },

  // 微調整ボタンを押した場合の結果色（プレビュー用、状態は変えない）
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

  // 差分だけ送る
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

  // ---- HUD（右上の情報欄） ----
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

  // ---- ショップで押されたボタンの処理 ----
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
