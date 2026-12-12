/* =====================================================================
 * 07_main.js — ゲーム進行 & Bloxd コールバック
 *  コールバックは Bloxd の仕様どおりグローバル代入（tick = ... 等）で登録する。
 * ===================================================================== */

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
    Pose.apply(P, "stand"); // 真っ白な体をノード添付で装着
    // エンティティ生成直後は添付が反映されないことがあるので少し後にもう一度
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
      P.shopAt = 0; // ショップ外の操作なので通知はチャットへ
      const crouch = Util.safe("crouch", () => api.isPlayerCrouching(P.id));
      Paint.spoit(P, crouch ? "pattern" : "paint", hint);
    }
    UI.flush(P);
    UI.hud(P);
  },

  // ---- /hh コマンド（主にメッシュ位置のキャリブレーション用） ----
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

/* ======================= Bloxd コールバック ======================= */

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
        Game.placeInStage(P); // 部屋の完成までスポーン地点で浮かせて待機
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

// 3Dパネル表示中の左クリック = ボタン決定 / スポイト待機中の左クリック = ブロックから吸う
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
