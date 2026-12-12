# CLAUDE.md — HueHide（ヒューハイド）/ Bloxd.io World Code

体をペイントして背景に溶け込む「擬態かくれんぼ」系のオリジナルゲーム。
Bloxd.io の **World Code**（F8 で開くワールドコード）として動く。
※ 特定の既存タイトルの名前・キャラ・UIデザイン・ステージはコピーしない（ジャンル/仕組みのみ参考）。

## ビルド & テスト

```bash
node build.js                      # src/*.js → dist_world_code.js（コメント除去・圧縮・構文チェック）
node tools/smoke_test.js           # モック api でシナリオ実行（参加→UI全ボタン→全ポーズ→退出）
node tools/smoke_test.js BLOCK_NAMES.txt ITEM_NAMES.txt   # 実在名チェック付き
```
- 名前リストは Bloxd Code API ドキュメント（Bloxdy/code-api の BLOCK_NAMES.txt / ITEM_NAMES.txt）。
- **編集するのは `src/` だけ**。`dist_world_code.js` は生成物（コミットはする＝そのまま貼れるように）。
- 変更後は必ず `node build.js && node tools/smoke_test.js` を通す。

## ファイル構成（番号順に結合される。後のファイルは前のファイルの定義を使える）

| ファイル | 役割 |
|---|---|
| `src/01_config.js` | `CFG`（ホットバー・部位サイズ・ブラシ範囲・影・メッシュ予算・部屋・プリセット・柄）、ブロック色テーブル |
| `src/02_mesh_mgr.js` | `Util`（数学/行列/安全実行）、`Sched`（tick タイマー）、`Meshes`（メッシュ実体と添付の作成・追跡・削除） |
| `src/03_paint.js` | `Color`（HSV/RGB/HEX・ブロック→色）、`Players`（状態）、`Paint`（塗り・柄・影・Undo・3Dスポイト・お気に入り） |
| `src/04_pose.js` | `POSES` 定義、`Pose`（標準ポーズ／像ポーズ・擬態ロック・追従） |
| `src/05_panel.js` | `Panel`（目の前に出る3Dパネル。Box実体でボタンを組み、視線とパネル平面の交点でクリック判定） |
| `src/05_ui.js` | `UI_CATS`、`UI`（ショップAPIで作る専用UI・差分更新・HUD・ボタン処理） |
| `src/06_stage.js` | `Stage`（擬態テスト部屋をキューで段階的に建築） |
| `src/07_main.js` | `Game`（参加処理・ホットバー・コマンド）＋ Bloxd コールバック登録 |

今後の追加予定: 鬼ごっこルール/ラウンド進行は `08_round.js` など新ファイルで追加し、`07_main.js` の tick/コールバックから呼ぶ。

## Bloxd.io World Code の制約（守ること）

- **コールバックはグローバル代入**: `tick = (ms) => {}` / `onPlayerJoin = (id, fromReset) => {}` など。`"use strict"` を書かない。
- **`//` コメントは本番で問題になる場合がある** → build.js が除去。src では **正規表現リテラル禁止**（除去器が解釈しない）。必要なら `new RegExp("...")`。
- `setTimeout` は無い → `Sched.after(ms, fn)`（tick 駆動）。tick は 20回/秒。重い処理は分割（例: `Stage.OPS_PER_TICK`）。
- API 呼び出しは `Util.safe(label, fn)` で包む（1つの失敗でワールドコード全体を止めない）。
- **実在名のみ使う**: アイテム名は ITEM_NAMES、ブロック名は BLOCK_NAMES の「ルート名」（`[TB]` 等の括弧は付けない）。
  ホットバーは右クリックで固有動作を持たないもの（Stick/Bone/Gold Bar/Iron Bar/Diamond）。食べ物・投擲物・銃・ブロックは不可。
- `setItemSlot(pid, idx, name, amount, attributes)` … 非スタック品は amount を `null`。表示名は `attributes.customDisplayName`。
- ブロックの「色」は API で取れない → `BLOCK_COLORS` / `COLOR_WORDS` / `BLOCK_KEYWORDS` で近似（`Color.ofBlock`）。
  `api.getBlock` はメタ付き名（`"Maple Log|TreeBase|Maple"`）を返すことがあるので `|` 以降を除去して使う。

## メッシュ（最重要）

- **ノード添付** `api.updateEntityNodeMeshAttachment(eId, node, "Box", opts, offset, rotation)`
  - node: `HeadMesh` `TorsoNode` `ArmRightMesh` `ArmLeftMesh` `LegRightMesh` `LegLeftMesh`
  - **1ノードにつき1個**（同じノードに付け直すと置き換え）。`type=null` で外す。
  - 標準ポーズ（直立/座り/寝そべり/前へならえ/ムササビ）はこれ。歩行アニメに追従する。
- **メッシュ実体** `api.attemptCreateMeshEntity("Box", opts)` → `setPosition` / `setEntityRotation` / `updateMeshEntity`
  - **上限 400（物理ありはもっと少ない）**。上限で `null` を返す。必ず `Meshes.create()` 経由で作る（予算 `CFG.MESH.SAFE_BUDGET`）。
  - 削除は `Meshes.remove()`（`api.deleteEntity` → 失敗時 `deleteMeshEntity`）。
  - **退出時 `Meshes.cleanupPlayer(pid, true)`、ポーズ変更時 `Pose.clearStatue`、終了時 `onClose` で `Meshes.removeAll()`**。
  - カスタムポーズ（しゃがみ/バンザイ/大の字/Tポーズ/壁張り付き/傾き/片足立ち/床ぺったん/ブロック化）は
    プレイヤーを `setPlayerOpacity(pid, 0)` で隠し、Box 実体6個（ブロック化は1個）で「像」を組む。像は tick でプレイヤーに追従。
- Box opts: `width/height/depth`、`diffuseColor`/`emissiveColor`（0–255 の配列）、`texture`（ブロック名で模様）、`hideDist`。
  - 影 ON: diffuse=色, emissive=色×`SHADE_EMISSIVE` / 影 OFF: diffuse=黒, emissive=色（フラット発光）。
- 回転は Babylon の `rotation(x,y,z)`（行ベクトルで Z→X→Y の順）を想定。`Util.euler` / `Util.toEuler` がこの規約。
  像座標: 足元原点 / +Y 上 / +Z 前 / +X 右。`POSES[].limbs` は `[rx, rz]` 度。

### 実機で要調整の値（API から寸法が取れないため推定値）
- `CFG.PARTS[*].size` / `nodeOffset`、`CFG.NODE_INFLATE`、`CFG.STATUE.Y_ADJ`
- ゲーム内で `/hh cal node <部位> x y z`、`/hh cal size ...`、`/hh cal inflate f`、`/hh cal statueY y` で即時調整 →
  `/hh cal dump` の値を `01_config.js` に書き戻す。

## メインUI = 3Dパネル（05_panel.js）

- World Code は画面に自由な2D UIを描けない（使えるのはショップ・確認ポップアップ・テキスト類のみ）ため、
  **Box メッシュ実体を目の前に並べてUIにする**。1ページ 24〜61 個。ページ切替は `Panel.setPage`（同じ位置で作り直し）。
- クリック判定は `onPlayerClick`（左クリック）時に `getPlayerFacingInfo` のレイとパネル平面の交点 → ボタン矩形で判定（`Panel.aim`）。
  ホバー説明は tick で `crosshairText` に表示。他プレイヤーには `setOtherEntitySetting(other, eId, "opacity", 0)` で非表示。
- 状態変更 → `Paint.touch(P)` で `panelDirty` → `Panel.refresh` が色・選択状態の変わったボタンだけ `updateMeshEntity`。
- パネル表示中は speedMultiplier/jumpAmount を 0。閉じる時にロック中でなければ既定値に戻す。
- メッシュ予算が足りない時は自動でショップUIにフォールバック。

## サブUI = ショップ API（05_ui.js、⚙詳細ボタン / Bキー）

- カテゴリー＝タブ: `hh1_tools` / `hh2_color` / `hh3_palette` / `hh4_texture`（ペイントUI）、`hh5_pose`（ポーズUI）。
- 全アイテムは **プレイヤー別**に `createShopItemForPlayer`（cost 0）。`P.uiCache` と比較して**変化したものだけ送る**。
- 表示中UIと別グループのアイテムは `hidden: true`（ペイントUIとポーズUIの切替）。
- 入力付きボタン: `userInput` の `color`（カラーピッカー）/`text`/`number`/`dropdown`。値は `onPlayerBoughtShopItem` の第5引数。
- 色見本は `image: "White Wool"` + `imageColour: "#rrggbb"`。選択中は `isSelected: true`。
- 状態を変えたら `Paint.touch(P)`（uiDirty/hudDirty）→ tick で `UI.flush` / `UI.hud`。
- HUD は `setClientOption(pid, "RightInfoText", CustomTextStyling[])`。

## 主要コールバック（07_main.js）
`onPlayerJoin` `onPlayerLeave` `tick` `onPlayerAltAction`（ホットバー右クリック）`onPlayerBoughtShopItem`（UIボタン）
`playerCommand`（/hh）`onPlayerChangeBlock`（建築禁止）`onPlayerDropItem`（ドロップ禁止）`onRespawnRequest` `onClose`
