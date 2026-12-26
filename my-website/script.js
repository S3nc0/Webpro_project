"use strict";

const systems = {
  items: {
    label: "アイテム",
    fields: [
      { key: "name", label: "名前", inList: true },
      { key: "type", label: "種類", inList: true, filter: true, multi: true, options: ["攻撃力", "魔力", "体力", "物理防御", "魔法防御", "ブーツ", "消費アイテム"] },
      { key: "stats", label: "性能", inList: true },
      { key: "price", label: "価格 (G)", inList: true, number: true },
      { key: "sell", label: "売値 (G)", inList: true, number: true },
      { key: "desc", label: "説明", inList: false },
      { key: "source", label: "素材", inList: false },
    ],
  },
  characters: {
    label: "キャラクター",
    fields: [
      { key: "name", label: "名前", inList: true },
      { key: "title", label: "称号", inList: true },
      { key: "role", label: "役割", inList: true, filter: true, multi: true, options: ["ファイター", "タンク", "メイジ", "アサシン", "マークスマン", "サポート"] },
      { key: "hp", label: "体力", inList: true, number: true },
      { key: "attack", label: "攻撃力", inList: true, number: true },
    ],
  },
  players: {
    label: "プレイヤー",
    fields: [
      { key: "name", label: "名前", inList: true },
      { key: "tier", label: "ティア", inList: true, filter: true, options: ["アイアン", "ブロンズ", "シルバー", "ゴールド", "プラチナ", "エメラルド", "ダイヤモンド", "マスター", "グランドマスター", "チャレンジャー"] },
      { key: "division", label: "ディビジョン", inList: true, options: ["IV", "III", "II", "I", "なし"] },
      { key: "lp", label: "LP", inList: true, number: true },
    ],
  },
};

const PAGE_SIZE = 10;

const main = document.querySelector("#main");

function add(parent, tagName, text = "") {
  const element = document.createElement(tagName);
  element.textContent = text;
  parent.appendChild(element);
  return element;
}

function format(value) {
  return Array.isArray(value) ? value.join("，") : value;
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

function makeUrl(changes) {
  const params = new URLSearchParams(location.search);
  for (const key in changes) {
    if (changes[key] === "") params.delete(key);
    else params.set(key, changes[key]);
  }
  const query = params.toString();
  return location.pathname + (query ? "?" + query : "");
}

function readIds() {
  const ids = new URLSearchParams(location.search).get("ids");
  return ids ? ids.split(",").map(Number) : [];
}

function request(method, url, body) {
  const params = {
    method: method,
    headers: { "Content-Type": "application/json" },
  };
  if (body) params.body = JSON.stringify(body);
  return fetch(url, params)
    .catch(() => {
      throw new Error("サーバに接続できません");
    })
    .then((response) => {
      return response.json().then((result) => {
        if (!response.ok) throw new Error(result.message);
        return result;
      });
    });
}

function showError(error) {
  let p = document.querySelector("#error");
  if (!p) {
    p = add(main, "p");
    p.id = "error";
  }
  p.textContent = "エラー：" + error.message;
  p.scrollIntoView();
}

function compareText(a, b) {
  return String(format(a)).localeCompare(String(format(b)), "ja");
}

function compareRows(system, field, a, b) {
  if (field.key === "tier" && a.tier === b.tier) {
    const division = system.fields.find((field) => field.key === "division");
    return compareRows(system, division, a, b) || a.lp - b.lp;
  }
  if (field.number) return a[field.key] - b[field.key];
  if (field.options && !field.multi) {
    return field.options.indexOf(a[field.key]) - field.options.indexOf(b[field.key]);
  }
  return compareText(a[field.key], b[field.key]);
}

function selectRows(system, rows, params) {
  const word = (params.get("q") || "").trim().toLowerCase();
  const textFields = system.fields.filter((field) => !field.number);
  let result = rows.filter((row) => {
    return textFields.some((field) => String(format(row[field.key])).toLowerCase().includes(word));
  });

  const filter = params.get("filter");
  const filterField = system.fields.find((field) => field.filter);
  if (filter) result = result.filter((row) => [].concat(row[filterField.key]).includes(filter));

  const sortField = system.fields.find((field) => field.key === params.get("sort"));
  if (sortField) {
    const direction = params.get("order") === "desc" ? -1 : 1;
    result.sort((a, b) => compareRows(system, sortField, a, b) * direction);
  }
  return result;
}

function showSearch(params) {
  const form = add(main, "form");
  const input = add(add(form, "label", "検索："), "input");
  input.type = "search";
  input.value = params.get("q") || "";
  add(form, "button", "検索");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    go(makeUrl({ q: input.value.trim(), page: "" }));
  });
}

function showFilter(system, params) {
  const field = system.fields.find((field) => field.filter);
  const p = add(main, "p", field.label + "：");
  for (const option of ["すべて", ...field.options]) {
    const value = option === "すべて" ? "" : option;
    const button = addButton(p, option, () => go(makeUrl({ filter: value, page: "" })));
    button.disabled = value === (params.get("filter") || "");
  }
}

function addSelect(tr, row) {
  const input = add(add(tr, "td"), "input");
  input.type = "checkbox";
  input.ariaLabel = row.name + "を選択";
  input.checked = readIds().includes(row.id);
  input.addEventListener("change", () => {
    const ids = readIds().filter((id) => id !== row.id);
    if (input.checked) ids.push(row.id);
    history.replaceState(null, "", makeUrl({ ids: ids.join(",") }));
  });
}

function showPages(page, lastPage) {
  const p = add(main, "p");
  addButton(p, "←", () => go(makeUrl({ page: page - 1 }))).disabled = page === 1;
  add(p, "span", ` ${page} / ${lastPage} ページ `);
  addButton(p, "→", () => go(makeUrl({ page: page + 1 }))).disabled = page === lastPage;
}

function showList(name, rows) {
  const system = systems[name];
  const params = new URLSearchParams(location.search);
  const selected = selectRows(system, rows, params);
  add(main, "h2", system.label + "一覧");
  addButton(main, "追加", () => go(`/${name}/create`));
  showSearch(params);
  showFilter(system, params);
  add(main, "p", `全 ${rows.length} 件中 ${selected.length} 件`);
  if (selected.length === 0) {
    add(main, "p", "条件に合うデータがありません．");
    return;
  }

  addButton(main, "比較する", () => {
    const ids = readIds();
    if (ids.length < 2 || ids.length > 4) {
      showError(new Error("比較するデータを2〜4件選んでください"));
      return;
    }
    go(`/${name}/compare?ids=${ids.join(",")}`);
  });

  const lastPage = Math.ceil(selected.length / PAGE_SIZE);
  const page = Math.min(Math.max(parseInt(params.get("page")) || 1, 1), lastPage);
  const pageRows = selected.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const table = add(main, "table");
  table.border = "1";
  const listFields = system.fields.filter((field) => field.inList);

  const headRow = add(add(table, "thead"), "tr");
  add(headRow, "th", "選択");
  for (const field of listFields) {
    const isSorted = params.get("sort") === field.key;
    const isDesc = params.get("order") === "desc";
    const mark = isSorted ? (isDesc ? " ▼" : " ▲") : "";
    const order = isSorted && !isDesc ? "desc" : "";
    addButton(add(headRow, "th"), field.label + mark, () => go(makeUrl({ sort: field.key, order: order, page: "" })));
  }

  const tbody = add(table, "tbody");
  for (const row of pageRows) {
    const tr = add(tbody, "tr");
    addSelect(tr, row);
    for (const field of listFields) {
      if (field.key === "name") {
        addLink(add(tr, "td"), row.name, `/${name}/${row.id}`);
      } else {
        add(tr, "td", format(row[field.key]));
      }
    }
  }
  if (lastPage > 1) showPages(page, lastPage);
}

function showCompare(name, rows) {
  const system = systems[name];
  const ids = readIds();
  const selected = rows.filter((row) => ids.includes(row.id));
  if (selected.length < 2 || selected.length > 4) return go(`/${name}`);
  add(main, "h2", system.label + "の比較");

  const table = add(main, "table");
  table.border = "1";
  for (const field of system.fields) {
    const tr = add(table, "tr");
    add(tr, "th", field.label);
    for (const row of selected) {
      add(tr, "td", format(row[field.key]));
    }
  }
  addButton(add(main, "p"), "一覧に戻る", () => go(`/${name}`));
}

function showDetail(name, row) {
  const system = systems[name];
  add(main, "h2", row.name);

  const table = add(main, "table");
  table.border = "1";
  for (const field of system.fields) {
    const tr = add(table, "tr");
    add(tr, "th", field.label);
    add(tr, "td", format(row[field.key]));
  }

  const p = add(main, "p");
  addButton(p, "一覧に戻る", () => go(`/${name}`));
  addButton(p, "編集", () => go(`/${name}/edit/${row.id}`));
  addButton(p, "削除", () => go(`/${name}/delete/${row.id}`));
}

function addCheckboxes(form, field, checked) {
  const fieldset = add(form, "fieldset");
  add(fieldset, "legend", field.label + "（2つ以上選べます）");
  for (const option of field.options) {
    const label = add(fieldset, "label");
    const input = add(label, "input");
    input.type = "checkbox";
    input.name = field.key;
    input.value = option;
    input.checked = checked.includes(option);
    label.append(option);
  }
}

function showForm(name, row) {
  const system = systems[name];
  add(main, "h2", row ? `${row.name}を編集` : `${system.label}を追加`);

  const form = add(main, "form");
  for (const field of system.fields) {
    if (field.multi) {
      addCheckboxes(form, field, row ? row[field.key] : []);
      continue;
    }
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
      if (field.multi) {
        values[field.key] = new FormData(form).getAll(field.key);
        if (values[field.key].length === 0) {
          showError(new Error(`${field.label}を1つ以上選んでください`));
          return;
        }
        continue;
      }
      const value = form.elements[field.key].value;
      values[field.key] = field.number ? Number(value) : value;
    }
    if (row) {
      request("PUT", `/api/${name}/${row.id}`, values)
        .then(() => go(`/${name}/${row.id}`))
        .catch(showError);
    } else {
      request("POST", `/api/${name}`, values)
        .then(() => go(`/${name}`))
        .catch(showError);
    }
  });
}

function showDelete(name, row) {
  add(main, "h2", `${row.name}を削除しますか？`);
  add(main, "p", "一度消したデータは，元に戻せません．");
  addButton(main, "削除する", () => {
    request("DELETE", `/api/${name}/${row.id}`)
      .then(() => go(`/${name}`))
      .catch(showError);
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
      .then((rows) => showList(name, rows))
      .catch(showError);
    return;
  }
  if (second === "create") return showForm(name);
  if (second === "compare") {
    request("GET", `/api/${name}`)
      .then((rows) => showCompare(name, rows))
      .catch(showError);
    return;
  }

  const isAction = second === "edit" || second === "delete";
  const id = Number(isAction ? third : second);
  request("GET", `/api/${name}/${id}`)
    .then((row) => {
      if (second === "edit") return showForm(name, row);
      if (second === "delete") return showDelete(name, row);
      showDetail(name, row);
    })
    .catch(showError);
}

show();
