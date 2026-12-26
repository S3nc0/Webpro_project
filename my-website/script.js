"use strict";

const items = [
  { id: 1, name: "ロング ソード", type: "攻撃力", stats: "攻撃力 10", price: 350, sell: 245 },
  { id: 2, name: "ブーツ", type: "ブーツ", stats: "移動速度 25", price: 300, sell: 210 },
  { id: 3, name: "体力ポーション", type: "消費アイテム", stats: "体力を15秒間で120回復", price: 50, sell: 20 },
  { id: 4, name: "ヌルマジック マント", type: "魔法防御", stats: "魔法防御 20", price: 400, sell: 280 },
  { id: 5, name: "インフィニティ エッジ", type: "攻撃力", stats: "攻撃力 75，クリティカル率 25%，クリティカルダメージ 30%", price: 3500, sell: 2450 },
  { id: 6, name: "ラバドン デスキャップ", type: "魔力", stats: "魔力 130", price: 3500, sell: 2450 },
];

const systems = {
  items: {
    label: "アイテム",
    data: items,
    fields: [
      { key: "name", label: "名前" },
      { key: "type", label: "種類" },
      { key: "price", label: "価格 (G)" },
    ],
  },
};

const main = document.querySelector("#main");

function add(parent, tagName, text = "") {
  const element = document.createElement(tagName);
  element.textContent = text;
  parent.appendChild(element);
  return element;
}

function showList(name) {
  const system = systems[name];
  add(main, "h2", system.label + "一覧");
  add(main, "p", `全 ${system.data.length} 件`);

  const table = add(main, "table");
  table.border = "1";
  const listFields = system.fields;

  const headRow = add(add(table, "thead"), "tr");
  for (const field of listFields) {
    add(headRow, "th", field.label);
  }

  const tbody = add(table, "tbody");
  for (const row of system.data) {
    const tr = add(tbody, "tr");
    for (const field of listFields) {
      add(tr, "td", row[field.key]);
    }
  }
}

function show() {
  main.textContent = "";
  showList("items");
}

show();
