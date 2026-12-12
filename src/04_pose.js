/* =====================================================================
 * 04_pose.js — ポーズ
 *  kind:"native" … Bloxd 標準ポーズ（setPlayerPose）＋ 6部位ノード添付。歩行アニメに追従。
 *  kind:"statue" … プレイヤーを透明化し、6個の Box メッシュ実体で体を組み立てる「像」方式。
 *                  関節角度・オフセットを自由に決められるので、標準に無いポーズを作れる。
 *  座標系（像）: 足元中心が原点 / +Y 上 / +Z 前 / +X 右。角度は度で書き、内部でラジアン化。
 *  limbs の値は [rx, rz]（度）。腕は下向き(0,0)が基準: rz=+90 で右腕が横、180 で真上。
 * ===================================================================== */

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

  // 像のパーツ配置（体ローカル座標）を計算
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

  // 体全体の変換（傾き・寝かせ・前寄せ）とヨー回転を掛けてワールド座標へ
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

  // 像を（再）生成 or 色だけ更新。成功で true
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

  // 像をプレイヤー位置・向きへ追従させる（変化があった時だけ送信）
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

  // ---- 擬態ロック ----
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

  // 毎tick: ロック中は位置を固定、像はプレイヤーに追従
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
