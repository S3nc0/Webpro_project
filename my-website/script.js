"use strict";

const main = document.querySelector("#main");

function add(parent, tagName, text = "") {
  const element = document.createElement(tagName);
  element.textContent = text;
  parent.appendChild(element);
  return element;
}
