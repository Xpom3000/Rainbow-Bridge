/*
 * Генератор внутренних страниц многостраничного сайта «Радужный мост».
 * Запуск из папки Rainbow Bridge:  node tools/build-pages.cjs
 * Лендинг index.html и интерактивный прототип prototype.html ведутся отдельно.
 */
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");

const { buildUslugi } = require("./pages/page-uslugi.cjs");
const { buildIndividual, buildGeneral } = require("./pages/page-cremation.cjs");
const { buildVideo, buildVet } = require("./pages/page-addons.cjs");
const { buildTovary, buildCeny } = require("./pages/page-goods.cjs");

const pages = [
  buildUslugi(),
  buildIndividual(),
  buildGeneral(),
  buildVideo(),
  buildVet(),
  buildTovary(),
  buildCeny(),
];

for (const page of pages) {
  const target = path.join(ROOT, page.file);
  fs.writeFileSync(target, page.html, "utf8");
  console.log(page.file + " — " + page.html.length + " символов");
}
