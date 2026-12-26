"use strict";

const items = [
  { id: 1, name: "ロング ソード", type: ["攻撃力"], stats: "攻撃力 10", price: 350, sell: 245, desc: "攻撃力がわずかに上昇", source: "なし" },
  { id: 2, name: "ブーツ", type: ["ブーツ"], stats: "移動速度 25", price: 300, sell: 210, desc: "移動速度がわずかに上昇", source: "なし" },
  { id: 3, name: "体力ポーション", type: ["消費アイテム"], stats: "体力を15秒間で120回復", price: 50, sell: 20, desc: "消費して一定時間をかけて体力を回復", source: "なし" },
  { id: 4, name: "ヌルマジック マント", type: ["魔法防御"], stats: "魔法防御 20", price: 400, sell: 280, desc: "魔法防御がわずかに上昇", source: "なし" },
  { id: 5, name: "インフィニティ エッジ", type: ["攻撃力"], stats: "攻撃力 75，クリティカル率 25%，クリティカルダメージ 30%", price: 3500, sell: 2450, desc: "クリティカルが大きく強化", source: "B. F. ソード，ピッケル，アジリティ クローク" },
  { id: 6, name: "ラバドン デスキャップ", type: ["魔力"], stats: "魔力 130", price: 3500, sell: 2450, desc: "魔力が大きく上昇", source: "ムダニ デカイ ロッド，ムダニ デカイ ロッド" },
];

const characters = [
  { id: 1, name: "アーリ", title: "九尾の狐", role: ["メイジ", "アサシン"], hp: 590, attack: 53 },
  { id: 2, name: "ガレン", title: "デマーシアの勇士", role: ["ファイター", "タンク"], hp: 690, attack: 69 },
  { id: 3, name: "ジンクス", title: "暴走パンクガール", role: ["マークスマン"], hp: 610, attack: 59 },
  { id: 4, name: "ゼド", title: "影の頭領", role: ["アサシン"], hp: 654, attack: 63 },
  { id: 5, name: "レオナ", title: "暁光の戦士", role: ["タンク", "サポート"], hp: 646, attack: 60 },
  { id: 6, name: "ソラカ", title: "星の子", role: ["サポート", "メイジ"], hp: 605, attack: 50 },
];

const players = [
  { id: 1, name: "さくら餅", tier: "チャレンジャー", division: "なし", lp: 1240 },
  { id: 2, name: "ゆずポン", tier: "グランドマスター", division: "なし", lp: 720 },
  { id: 3, name: "たこ焼き職人", tier: "マスター", division: "なし", lp: 310 },
  { id: 4, name: "ねむねむ", tier: "ダイヤモンド", division: "I", lp: 74 },
  { id: 5, name: "ぽてと", tier: "エメラルド", division: "II", lp: 56 },
  { id: 6, name: "まっちゃ", tier: "ゴールド", division: "II", lp: 67 },
];

const fields = {
  items: { name: "text", type: "list", stats: "text", price: "number", sell: "number", desc: "text", source: "text" },
  characters: { name: "text", title: "text", role: "list", hp: "number", attack: "number" },
  players: { name: "text", tier: "text", division: "text", lp: "number" },
};

module.exports = { rows: { items, characters, players }, fields };
