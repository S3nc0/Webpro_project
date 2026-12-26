"use strict";

const items = [
  { id: 1, name: "ロング ソード", type: ["攻撃力"], stats: "攻撃力 10", price: 350, sell: 245, desc: "攻撃力がわずかに上昇", source: "なし" },
  { id: 2, name: "ブーツ", type: ["ブーツ"], stats: "移動速度 25", price: 300, sell: 210, desc: "移動速度がわずかに上昇", source: "なし" },
  { id: 3, name: "体力ポーション", type: ["消費アイテム"], stats: "体力を15秒間で120回復", price: 50, sell: 20, desc: "消費して一定時間をかけて体力を回復", source: "なし" },
  { id: 4, name: "ヌルマジック マント", type: ["魔法防御"], stats: "魔法防御 20", price: 400, sell: 280, desc: "魔法防御がわずかに上昇", source: "なし" },
  { id: 5, name: "インフィニティ エッジ", type: ["攻撃力"], stats: "攻撃力 75，クリティカル率 25%，クリティカルダメージ 30%", price: 3500, sell: 2450, desc: "クリティカルが大きく強化", source: "B. F. ソード，ピッケル，アジリティ クローク" },
  { id: 6, name: "ラバドン デスキャップ", type: ["魔力"], stats: "魔力 130", price: 3500, sell: 2450, desc: "魔力が大きく上昇", source: "ムダニ デカイ ロッド，ムダニ デカイ ロッド" },
  { id: 7, name: "ドラン ブレード", type: ["体力", "攻撃力"], stats: "攻撃力 10，体力 80，オムニヴァンプ 2.5%", price: 450, sell: 180, desc: "物理攻撃系チャンピオン向けの初期アイテム", source: "なし" },
  { id: 8, name: "ドラン リング", type: ["体力", "魔力"], stats: "魔力 18，体力 90", price: 400, sell: 160, desc: "魔法攻撃系チャンピオン向けの初期アイテム", source: "なし" },
  { id: 9, name: "コントロール ワード", type: ["消費アイテム"], stats: "置いた場所のまわりを見張る", price: 75, sell: 30, desc: "一定範囲内のワードや見えない罠を無効化するのに使用", source: "なし" },
  { id: 10, name: "バーサーカー ブーツ", type: ["ブーツ"], stats: "攻撃速度 30%，移動速度 45", price: 1100, sell: 770, desc: "移動速度と攻撃速度が上昇", source: "ブーツ，ダガー，ダガー" },
  { id: 11, name: "ソーサラー シューズ", type: ["ブーツ"], stats: "魔法防御貫通 12，移動速度 45", price: 1100, sell: 770, desc: "移動速度と魔法ダメージが上昇", source: "ブーツ" },
  { id: 12, name: "マーキュリー ブーツ", type: ["ブーツ", "魔法防御"], stats: "魔法防御 20，移動速度 45，行動妨害耐性 30%", price: 1250, sell: 875, desc: "移動速度が上昇し，行動阻害の効果時間を短縮", source: "ブーツ，ヌルマジック マント" },
  { id: 13, name: "トリニティ フォース", type: ["体力", "攻撃力"], stats: "攻撃力 36，攻撃速度 30%，体力 333，スキルヘイスト 15", price: 3333, sell: 2333, desc: "圧倒的ダメージ", source: "シーン，ファージ，ハースバウンド アックス" },
  { id: 14, name: "クラーケン スレイヤー", type: ["攻撃力"], stats: "攻撃力 45，攻撃速度 40%，移動速度 4%", price: 3000, sell: 2100, desc: "攻撃力と攻撃速度が上昇", source: "レクトリクス，ハースバウンド アックス，リカーブ ボウ" },
  { id: 15, name: "ゾーニャの砂時計", type: ["物理防御", "魔力"], stats: "魔力 105，物理防御 50", price: 3250, sell: 2275, desc: "発動ですべての行動が不可になるが，一定時間無敵になる", source: "ムダニ デカイ ロッド，シーカー アームガード" },
  { id: 16, name: "スピリット ビサージュ", type: ["体力", "魔法防御"], stats: "体力 400，魔法防御 50，スキルヘイスト 10，基本体力自動回復 100%", price: 2700, sell: 1890, desc: "体力とすべての回復効果が増加", source: "スペクター カウル，キンドルジェム" },
  { id: 17, name: "バンシー ヴェール", type: ["魔法防御", "魔力"], stats: "魔力 105，魔法防御 40", price: 3000, sell: 2100, desc: "一定時間ごとに敵のスキルを無効化する", source: "ムダニ デカイ ロッド，ヴァーダント バリア" },
  { id: 18, name: "ソーンメイル", type: ["体力", "物理防御"], stats: "体力 150，物理防御 75", price: 2450, sell: 1715, desc: "体力と物理防御が上昇", source: "ブランブル ベスト，チェイン ベスト，ルビー クリスタル" },
  { id: 19, name: "ブラック クリーバー", type: ["体力", "攻撃力"], stats: "攻撃力 45，体力 400，スキルヘイスト 20", price: 3000, sell: 2100, desc: "敵チャンピオンに物理ダメージを与えると，その対象の物理防御が低下", source: "ファージ，キンドルジェム，ピッケル" },
  { id: 20, name: "ルインドキング ブレード", type: ["攻撃力"], stats: "攻撃力 40，攻撃速度 25%，ライフ スティール 10%", price: 3200, sell: 2240, desc: "対象の体力を元にしたダメージを与え，移動速度を吸収", source: "ヴァンパイア セプター，リカーブ ボウ，ピッケル" },
];

const characters = [
  { id: 1, name: "アーリ", title: "九尾の狐", role: ["メイジ", "アサシン"], hp: 590, attack: 53 },
  { id: 2, name: "ガレン", title: "デマーシアの勇士", role: ["ファイター", "タンク"], hp: 690, attack: 69 },
  { id: 3, name: "ジンクス", title: "暴走パンクガール", role: ["マークスマン"], hp: 610, attack: 59 },
  { id: 4, name: "ゼド", title: "影の頭領", role: ["アサシン"], hp: 654, attack: 63 },
  { id: 5, name: "レオナ", title: "暁光の戦士", role: ["タンク", "サポート"], hp: 646, attack: 60 },
  { id: 6, name: "ソラカ", title: "星の子", role: ["サポート", "メイジ"], hp: 605, attack: 50 },
  { id: 7, name: "ヤスオ", title: "赦されざる者", role: ["ファイター", "アサシン"], hp: 590, attack: 60 },
  { id: 8, name: "ラックス", title: "光の才女", role: ["メイジ", "サポート"], hp: 580, attack: 54 },
  { id: 9, name: "アッシュ", title: "氷の射手", role: ["マークスマン", "サポート"], hp: 610, attack: 59 },
  { id: 10, name: "スレッシュ", title: "縛鎖の看守", role: ["サポート", "タンク"], hp: 620, attack: 54 },
  { id: 11, name: "マルファイト", title: "モノリスの欠片", role: ["タンク", "メイジ"], hp: 665, attack: 62 },
  { id: 12, name: "カタリナ", title: "凶兆の刃", role: ["アサシン", "メイジ"], hp: 672, attack: 58 },
  { id: 13, name: "ダリウス", title: "ノクサスの戦斧", role: ["ファイター", "タンク"], hp: 652, attack: 64 },
  { id: 14, name: "エズリアル", title: "光の冒険心", role: ["マークスマン", "メイジ"], hp: 600, attack: 60 },
  { id: 15, name: "アカリ", title: "主なき暗殺者", role: ["アサシン"], hp: 600, attack: 62 },
  { id: 16, name: "ブラウム", title: "フレヨルドの漢気", role: ["タンク", "サポート"], hp: 610, attack: 55 },
];

const players = [
  { id: 1, name: "さくら餅", tier: "チャレンジャー", division: "なし", lp: 1240 },
  { id: 2, name: "ゆずポン", tier: "グランドマスター", division: "なし", lp: 720 },
  { id: 3, name: "たこ焼き職人", tier: "マスター", division: "なし", lp: 310 },
  { id: 4, name: "ねむねむ", tier: "ダイヤモンド", division: "I", lp: 74 },
  { id: 5, name: "ぽてと", tier: "エメラルド", division: "II", lp: 56 },
  { id: 6, name: "まっちゃ", tier: "ゴールド", division: "II", lp: 67 },
  { id: 7, name: "みかん箱", tier: "チャレンジャー", division: "なし", lp: 1015 },
  { id: 8, name: "もちもち", tier: "マスター", division: "なし", lp: 85 },
  { id: 9, name: "こはる", tier: "ダイヤモンド", division: "III", lp: 20 },
  { id: 10, name: "かぐら", tier: "エメラルド", division: "IV", lp: 8 },
  { id: 11, name: "ゆきだるま", tier: "プラチナ", division: "I", lp: 91 },
  { id: 12, name: "おにぎり", tier: "プラチナ", division: "III", lp: 43 },
  { id: 13, name: "しろくま", tier: "ゴールド", division: "IV", lp: 12 },
  { id: 14, name: "ラムネ", tier: "シルバー", division: "I", lp: 38 },
  { id: 15, name: "だいふく", tier: "ブロンズ", division: "II", lp: 50 },
  { id: 16, name: "ころっけ", tier: "アイアン", division: "III", lp: 29 },
];

const fields = {
  items: { name: "text", type: "list", stats: "text", price: "number", sell: "number", desc: "text", source: "text" },
  characters: { name: "text", title: "text", role: "list", hp: "number", attack: "number" },
  players: { name: "text", tier: "text", division: "text", lp: "number" },
};

module.exports = { rows: { items, characters, players }, fields };
