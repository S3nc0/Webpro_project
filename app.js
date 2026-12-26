"use strict";

const express = require("express");
const data = require("./data");
const app = express();

app.use("/public", express.static(__dirname + "/my-website"));
app.use(express.json());

function findRow(params) {
  return data[params.name].find((row) => row.id === Number(params.id));
}

app.param("name", (req, res, next, name) => {
  if (!Object.hasOwn(data, name)) return next("route");
  next();
});

app.get("/api/:name", (req, res) => {
  res.json(data[req.params.name]);
});

app.post("/api/:name", (req, res) => {
  const rows = data[req.params.name];
  const id = Math.max(0, ...rows.map((row) => row.id)) + 1;
  const row = { id: id, ...req.body };
  rows.push(row);
  res.status(201).json(row);
});

app.get("/api/:name/:id", (req, res) => {
  const row = findRow(req.params);
  if (!row) return res.status(404).json({ message: "データが見つかりません" });
  res.json(row);
});

function sendPage(res) {
  res.sendFile(__dirname + "/my-website/index.html");
}

app.get("/", (req, res) => {
  sendPage(res);
});

app.use((req, res) => {
  res.status(404).send("ページが見つかりません");
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
