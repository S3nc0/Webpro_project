"use strict";

const items = [
  { id: 1, name: "ロング ソード", type: "攻撃力", stats: "攻撃力 10", price: 350, sell: 245 },
  { id: 2, name: "ブーツ", type: "ブーツ", stats: "移動速度 25", price: 300, sell: 210 },
  { id: 3, name: "体力ポーション", type: "消費アイテム", stats: "体力を15秒間で120回復", price: 50, sell: 20 },
  { id: 4, name: "ヌルマジック マント", type: "魔法防御", stats: "魔法防御 20", price: 400, sell: 280 },
  { id: 5, name: "インフィニティ エッジ", type: "攻撃力", stats: "攻撃力 75，クリティカル率 25%，クリティカルダメージ 30%", price: 3500, sell: 2450 },
  { id: 6, name: "ラバドン デスキャップ", type: "魔力", stats: "魔力 130", price: 3500, sell: 2450 },
];

const characters = [
  { id: 1, name: "アーリ", title: "九尾の狐", role: "メイジ", hp: 590, attack: 53 },
  { id: 2, name: "ガレン", title: "デマーシアの勇士", role: "ファイター", hp: 690, attack: 69 },
  { id: 3, name: "ジンクス", title: "暴走パンクガール", role: "マークスマン", hp: 610, attack: 59 },
  { id: 4, name: "ゼド", title: "影の頭領", role: "アサシン", hp: 654, attack: 63 },
  { id: 5, name: "レオナ", title: "暁光の戦士", role: "タンク", hp: 646, attack: 60 },
  { id: 6, name: "ソラカ", title: "星の子", role: "サポート", hp: 605, attack: 50 },
];

const players = [
  { id: 1, name: "さくら餅", tier: "チャレンジャー", division: "なし", lp: 1240 },
  { id: 2, name: "ゆずポン", tier: "グランドマスター", division: "なし", lp: 720 },
  { id: 3, name: "たこ焼き職人", tier: "マスター", division: "なし", lp: 310 },
  { id: 4, name: "ねむねむ", tier: "ダイヤモンド", division: "I", lp: 74 },
  { id: 5, name: "ぽてと", tier: "エメラルド", division: "II", lp: 56 },
  { id: 6, name: "まっちゃ", tier: "ゴールド", division: "II", lp: 67 },
];

const systems = {
  items: {
    label: "アイテム",
    data: items,
    fields: [
      { key: "name", label: "名前", inList: true },
      { key: "type", label: "種類", inList: true, options: ["攻撃力", "魔力", "体力", "物理防御", "魔法防御", "ブーツ", "消費アイテム"] },
      { key: "stats", label: "性能", inList: false },
      { key: "price", label: "価格 (G)", inList: true, number: true },
      { key: "sell", label: "売値 (G)", inList: false, number: true },
    ],
  },
  characters: {
    label: "キャラクター",
    data: characters,
    fields: [
      { key: "name", label: "名前", inList: true },
      { key: "title", label: "称号", inList: true },
      { key: "role", label: "役割", inList: true, options: ["ファイター", "タンク", "メイジ", "アサシン", "マークスマン", "サポート"] },
      { key: "hp", label: "体力", inList: false, number: true },
      { key: "attack", label: "攻撃力", inList: false, number: true },
    ],
  },
  players: {
    label: "プレイヤー",
    data: players,
    fields: [
      { key: "name", label: "名前", inList: true },
      { key: "tier", label: "ティア", inList: true, options: ["アイアン", "ブロンズ", "シルバー", "ゴールド", "プラチナ", "エメラルド", "ダイヤモンド", "マスター", "グランドマスター", "チャレンジャー"] },
      { key: "division", label: "ディビジョン", inList: true, options: ["IV", "III", "II", "I", "なし"] },
      { key: "lp", label: "LP", inList: true, number: true },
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

function addLink(parent, text, url) {
  const a = add(parent, "a", text);
  a.href = url;
  return a;
}

function addButton(parent, text, onClick) {
  const button = add(parent, "button", text);
  button.type = "button";
  button.addEventListener("click", onClick);
  return button;
}

function go(url) {
  location.href = url;
}

function request(method, url, body) {
  const params = {
    method: method,
    headers: { "Content-Type": "application/json" },
  };
  if (body) params.body = JSON.stringify(body);
  return fetch(url, params)
    .then((response) => {
      return response.json().then((result) => {
        if (!response.ok) throw new Error(result.message);
        return result;
      });
    });
}

function showList(name, rows) {
  const system = systems[name];
  add(main, "h2", system.label + "一覧");
  addButton(main, "追加", () => go(`/${name}/create`));
  add(main, "p", `全 ${rows.length} 件`);

  const table = add(main, "table");
  table.border = "1";
  const listFields = system.fields.filter((field) => field.inList);

  const headRow = add(add(table, "thead"), "tr");
  for (const field of listFields) {
    add(headRow, "th", field.label);
  }

  const tbody = add(table, "tbody");
  for (const row of rows) {
    const tr = add(tbody, "tr");
    for (const field of listFields) {
      if (field.key === "name") {
        addLink(add(tr, "td"), row.name, `/${name}/${row.id}`);
      } else {
        add(tr, "td", row[field.key]);
      }
    }
  }
}

function showDetail(name, row) {
  const system = systems[name];
  add(main, "h2", row.name);

  const table = add(main, "table");
  table.border = "1";
  for (const field of system.fields) {
    const tr = add(table, "tr");
    add(tr, "th", field.label);
    add(tr, "td", row[field.key]);
  }

  const p = add(main, "p");
  addButton(p, "一覧に戻る", () => go(`/${name}`));
  addButton(p, "編集", () => go(`/${name}/edit/${row.id}`));
  addButton(p, "削除", () => go(`/${name}/delete/${row.id}`));
}

function showForm(name, row) {
  const system = systems[name];
  add(main, "h2", row ? `${row.name}を編集` : `${system.label}を追加`);

  const form = add(main, "form");
  for (const field of system.fields) {
    const label = add(add(form, "p"), "label", field.label + "：");
    let input;
    if (field.options) {
      input = add(label, "select");
      for (const option of field.options) {
        add(input, "option", option);
      }
    } else {
      input = add(label, "input");
      input.type = field.number ? "number" : "text";
      input.required = true;
      if (field.number) input.min = "0";
    }
    input.name = field.key;
    if (row) input.value = row[field.key];
  }

  add(form, "button", row ? "更新" : "登録");
  addButton(form, "キャンセル", () => go(row ? `/${name}/${row.id}` : `/${name}`));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = {};
    for (const field of system.fields) {
      const value = form.elements[field.key].value;
      values[field.key] = field.number ? Number(value) : value;
    }
    if (row) {
      Object.assign(row, values);
      go(`/${name}/${row.id}`);
    } else {
      const id = Math.max(0, ...system.data.map((r) => r.id)) + 1;
      system.data.push({ id: id, ...values });
      go(`/${name}`);
    }
  });
}

function showDelete(name, row) {
  const system = systems[name];
  add(main, "h2", `${row.name}を削除しますか？`);
  add(main, "p", "一度消したデータは，元に戻せません．");
  addButton(main, "削除する", () => {
    system.data.splice(system.data.indexOf(row), 1);
    go(`/${name}`);
  });
  addButton(main, "キャンセル", () => go(`/${name}/${row.id}`));
}

function showTop() {
  add(main, "p", "見たいデータを選んでください．");
  const ul = add(main, "ul");
  for (const name in systems) {
    addLink(add(ul, "li"), systems[name].label + "一覧", `/${name}`);
  }
}

function show() {
  main.textContent = "";
  const [, name, second, third] = location.pathname.split("/");

  if (!Object.hasOwn(systems, name || "")) return showTop();
  if (!second) {
    request("GET", `/api/${name}`)
      .then((rows) => showList(name, rows));
    return;
  }
  if (second === "create") return showForm(name);

  const isAction = second === "edit" || second === "delete";
  const id = Number(isAction ? third : second);
  const row = systems[name].data.find((r) => r.id === id);
  if (!row) return go(`/${name}`);

  if (second === "edit") return showForm(name, row);
  if (second === "delete") return showDelete(name, row);
  showDetail(name, row);
}

show();
