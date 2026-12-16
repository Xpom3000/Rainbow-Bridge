/*
 * Общие данные каталога «Радужный мост» для генератора внутренних страниц.
 * Единый источник цен: при изменении тарифа правится только этот файл.
 */
"use strict";

const NBSP = "\u00A0";

function fmt(value) {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP) + NBSP + "₽";
}

function from(value) {
  return "от" + NBSP + fmt(value);
}

const PRICE = {
  ind: 5700,
  gen: 3500,
  video: 2000,
  urn: 2500,
  cast: 6000,
  vet: 5000,
};

const IND_ROWS = [
  ["Животные до 2 кг", 5700],
  ["Кошки", 6500],
  ["Собаки до 10 кг", 6700],
  ["Собаки до 20 кг", 7200],
  ["Собаки до 30 кг", 8000],
  ["Собаки до 40 кг", 8900],
  ["Собаки до 50 кг", 9900],
  ["Собаки до 60 кг", 10900],
];

const GEN_ROWS = [
  ["Животные до 2 кг", 3500],
  ["Кошки", 3700],
  ["Собаки до 10 кг", 3900],
  ["Собаки до 20 кг", 4300],
  ["Собаки до 30 кг", 4900],
  ["Собаки до 40 кг", 5500],
  ["Собаки до 50 кг", 5700],
  ["Собаки до 60 кг", 6500],
];

const SITE = {
  phoneHref: "tel:+70000000000",
  phoneLabel: "+7 (000) 000-00-00",
  orderUrl: "prototype.html#catalog",
  loginUrl: "prototype.html#login",
};

module.exports = { NBSP, fmt, from, PRICE, IND_ROWS, GEN_ROWS, SITE };
