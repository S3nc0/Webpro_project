"use strict";

const express = require("express");
const app = express();

app.use("/public", express.static(__dirname + "/my-website"));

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
