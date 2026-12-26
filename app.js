"use strict";

const express = require("express");
const { rows, fields } = require("./data");
const app = express();

app.use("/public", express.static(__dirname + "/my-website"));
app.use(express.json());

function findRow(params) {
  return rows[params.name].find((row) => row.id === Number(params.id));
}

function readValues(name, body) {
  const values = {};
  for (const key in fields[name]) {
    const value = body[key];
    if (fields[name][key] === "number") {
      if (!Number.isInteger(value) || value < 0) return null;
      values[key] = value;
    } else if (fields[name][key] === "list") {
      if (!Array.isArray(value) || value.length === 0) return null;
      if (value.some((text) => typeof text !== "string" || text === "")) return null;
      values[key] = value;
    } else {
      if (typeof value !== "string" || value.trim() === "") return null;
      values[key] = value.trim();
    }
  }
  return values;
}

app.param("name", (req, res, next, name) => {
  if (!Object.hasOwn(rows, name)) return next("route");
  next();
});

app.get("/api/:name", (req, res) => {
  res.json(rows[req.params.name]);
});

app.post("/api/:name", (req, res) => {
  const values = readValues(req.params.name, req.body);
  if (!values) return res.status(400).json({ message: "入力内容に誤りがあります" });
  const list = rows[req.params.name];
  const id = Math.max(0, ...list.map((row) => row.id)) + 1;
  const row = { id: id, ...values };
  list.push(row);
  res.status(201).json(row);
});

app.get("/api/:name/:id", (req, res) => {
  const row = findRow(req.params);
  if (!row) return res.status(404).json({ message: "データが見つかりません" });
  res.json(row);
});

app.put("/api/:name/:id", (req, res) => {
  const row = findRow(req.params);
  if (!row) return res.status(404).json({ message: "データが見つかりません" });
  const values = readValues(req.params.name, req.body);
  if (!values) return res.status(400).json({ message: "入力内容に誤りがあります" });
  Object.assign(row, values);
  res.json(row);
});

app.delete("/api/:name/:id", (req, res) => {
  const row = findRow(req.params);
  if (!row) return res.status(404).json({ message: "データが見つかりません" });
  const list = rows[req.params.name];
  list.splice(list.indexOf(row), 1);
  res.json(row);
});

function sendPage(res) {
  res.sendFile(__dirname + "/my-website/index.html");
}

app.get("/", (req, res) => {
  sendPage(res);
});

app.get("/:name", (req, res) => {
  sendPage(res);
});

app.get(["/:name/create", "/:name/compare"], (req, res) => {
  sendPage(res);
});

app.get(["/:name/:id", "/:name/edit/:id", "/:name/delete/:id"], (req, res) => {
  if (!findRow(req.params)) return res.redirect(`/${req.params.name}`);
  sendPage(res);
});

app.use((req, res) => {
  res.status(404).send("ページが見つかりません");
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
