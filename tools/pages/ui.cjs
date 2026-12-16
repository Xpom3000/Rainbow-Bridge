/*
 * Общие строительные блоки внутренних страниц: иконки, шапка, подвал,
 * герой страницы, таблицы цен, CTA и т. д.
 */
"use strict";

const { NBSP, fmt, from, PRICE, IND_ROWS, GEN_ROWS, SITE } = require("./data.cjs");

/* ------------------------------------------------------------------ */
/*  Иконки (viewBox 0 0 64 64, контурные, в стиле лендинга)            */
/* ------------------------------------------------------------------ */
const ICONS = {
  urn: '<path d="M18 30h28l-2.5 21c-.3 3-3.4 5-11.5 5S20.8 54 20.5 51L18 30Z"/><path d="M16 28h32"/><path d="M32 28V16"/><circle cx="32" cy="13" r="3"/><path d="M32 13c-2.5-4-6-3.5-7-1 1.5 2.5 4 3.5 7 1Zm0 0c2.5-4 6-3.5 7-1-1.5 2.5-4 3.5-7 1Z"/><path d="M26 39h12"/>',
  general: '<path d="M19 47h27a9 9 0 0 0 0-18 12 12 0 0 0-23-3 10.5 10.5 0 0 0-4 21Z"/><path d="M24 38h14"/><path d="M27 43h8"/>',
  video: '<rect x="8" y="17" width="34" height="30" rx="4"/><path d="m42 27 14-8v26l-14-8"/><path d="m22 27 10 5-10 5v-10Z"/>',
  vet: '<path d="M20 10v12a9 9 0 0 0 18 0V10"/><path d="M16 10h8M34 10h8"/><path d="M29 35v3a11 11 0 0 0 22 0v-5"/><circle cx="51" cy="29" r="4.5"/>',
  paw: '<ellipse cx="32" cy="44" rx="13" ry="10"/><ellipse cx="17" cy="30" rx="5" ry="6.5" transform="rotate(-20 17 30)"/><ellipse cx="27" cy="21" rx="5" ry="6.5" transform="rotate(-8 27 21)"/><ellipse cx="37" cy="21" rx="5" ry="6.5" transform="rotate(8 37 21)"/><ellipse cx="47" cy="30" rx="5" ry="6.5" transform="rotate(20 47 30)"/>',
  urnGoods: '<path d="M26 16h12v6c5 4 8 9 8 16 0 8-6 14-14 14S18 46 18 38c0-7 3-12 8-16v-6Z"/><path d="M23 16h18"/><path d="M25 39h14"/><path d="M29 30c2-2 4-2 6 0"/>',
  pendant: '<circle cx="32" cy="10" r="5"/><path d="M32 15v7"/><path d="M20 34a12 12 0 0 1 24 0v10a12 12 0 0 1-24 0V34Z"/><path d="M25 38h14"/>',
  truck: '<path d="M9 41h46v-9l-7-2-6-9H22l-6 9-7 2v9Z"/><path d="M23 22h12l4 9H19l4-9Z"/><circle cx="20" cy="42" r="4"/><circle cx="44" cy="42" r="4"/><path d="M14 34h2M48 34h2"/>',
  heart: '<path d="M32 52 13 33a12 12 0 0 1 19-15 12 12 0 0 1 19 15L32 52Z"/><path d="M22 34h6l3-6 4 11 3-5h5"/>',
  leaf: '<path d="M50 14C30 14 16 24 16 40c0 5 3 10 3 10s5-14 25-24"/><path d="M19 50c4-14 14-24 28-30"/><path d="M19 50c-2-20 9-32 31-36 2 22-8 36-31 36Z"/>',
  home: '<path d="M10 30 32 12l22 18"/><path d="M15 28v24h34V28"/><path d="M27 52V38h10v14"/>',
  doc: '<path d="M18 10h20l10 10v34H18V10Z"/><path d="M38 10v10h10"/><path d="M25 32h16M25 40h16M25 24h7"/>',
  clock: '<circle cx="32" cy="32" r="21"/><path d="M32 20v13l8 5"/>',
  shield: '<path d="M32 9 12 17v14c0 13 8 21 20 25 12-4 20-12 20-25V17L32 9Z"/><path d="m22 32 7 7 13-14"/>',
  camera: '<rect x="10" y="20" width="44" height="32" rx="6"/><path d="M24 20l4-7h8l4 7"/><circle cx="32" cy="36" r="9"/>',
};

function icon(name) {
  const body = ICONS[name];
  if (!body) throw new Error("Неизвестная иконка: " + name);
  return (
    '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    body +
    "</svg>"
  );
}

/* ------------------------------------------------------------------ */
/*  Небольшие служебные SVG                                            */
/* ------------------------------------------------------------------ */
const ARROW =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';

const PHONE =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"/></svg>';

const INFO_ICON =
  '<svg class="callout__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5v.5"/></svg>';

const BRAND_MARK =
  '<span class="brand__mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18a10 10 0 0 1 20 0"/><path d="M5.5 18a6.5 6.5 0 0 1 13 0"/><path d="M9 18a3 3 0 0 1 6 0"/><circle cx="12" cy="7" r="1.4" fill="currentColor" stroke="none"/></svg></span>';

const PAW =
  '<svg class="footer__paw" viewBox="0 0 120 120" fill="currentColor" aria-hidden="true"><ellipse cx="60" cy="78" rx="24" ry="19"/><ellipse cx="33" cy="53" rx="9" ry="12" transform="rotate(-20 33 53)"/><ellipse cx="51" cy="38" rx="9" ry="12" transform="rotate(-8 51 38)"/><ellipse cx="71" cy="38" rx="9" ry="12" transform="rotate(8 71 38)"/><ellipse cx="89" cy="53" rx="9" ry="12" transform="rotate(20 89 53)"/></svg>';

/* ------------------------------------------------------------------ */
/*  Шапка и подвал                                                     */
/* ------------------------------------------------------------------ */
const NAV = [
  ["index.html#philosophy", "О нас", "home"],
  ["uslugi.html", "Услуги", "uslugi"],
  ["ceny.html", "Цены", "ceny"],
  ["tovary.html", "Товары", "tovary"],
  ["index.html#contacts", "Контакты", "contacts"],
];

const FOOTER_LINKS = [
  ["index.html", "Главная"],
  ["uslugi.html", "Услуги"],
  ["ceny.html", "Цены"],
  ["tovary.html", "Товары"],
  ["individualnaya-kremaciya.html", "Индивидуальная кремация"],
  ["obshchaya-kremaciya.html", "Общая кремация"],
  ["video-otchet.html", "Видеоотчёт"],
  ["vyzov-veterinara.html", "Вызов ветеринара"],
  ["index.html#contacts", "Контакты"],
];

function header(active) {
  const isHub = active === "uslugi" || active === "ceny" || active === "tovary";
  const links = NAV.map(([href, label, key]) => {
    let cur = "";
    if (key === active) cur = isHub ? ' aria-current="page"' : ' aria-current="true"';
    return '        <a href="' + href + '"' + cur + ">" + label + "</a>";
  }).join("\n");
  const ctaHref = active === "home" ? "uslugi.html" : SITE.orderUrl;
  return (
    '    <a class="skip-link" href="#main">Перейти к содержимому</a>\n\n' +
    '    <header class="hero__top">\n' +
    '      <div class="notice">\n' +
    "        <span>Приносим искренние соболезнования, если вы читаете это.</span>\n" +
    "      </div>\n" +
    '      <nav class="nav" aria-label="Основная навигация">\n' +
    '        <a class="brand" href="index.html">\n' +
    "          " + BRAND_MARK + "\n" +
    '          <span class="brand__name">Радужный мост<small>забота рядом</small></span>\n' +
    "        </a>\n" +
    '        <div class="nav__links">\n' + links + "\n        </div>\n" +
    '        <div class="nav__right">\n' +
    '          <a class="nav__phone" href="' + SITE.phoneHref + '" aria-label="Позвонить: ' + SITE.phoneLabel + '">\n' +
    "            " + PHONE + "\n" +
    "            <span>Позвонить</span>\n" +
    "          </a>\n" +
    '          <div class="nav__auth">\n' +
    '            <a class="btn btn--ghost btn--sm" href="' + SITE.loginUrl + '">Войти</a>\n' +
    '            <a class="btn btn--primary btn--sm" href="' + ctaHref + '" aria-label="Выбрать услуги"><span class="nav-cta__full">Выбрать услуги</span><span class="nav-cta__short">Услуги</span></a>\n' +
    "          </div>\n" +
    "        </div>\n" +
    "      </nav>\n" +
    "    </header>"
  );
}

function footer(current) {
  const links = FOOTER_LINKS.map(([href, label]) => {
    const cur = href === current ? ' aria-current="page"' : "";
    return '        <a href="' + href + '"' + cur + ">" + label + "</a>";
  }).join("\n");
  return (
    '    <footer class="footer">\n' +
    '      <div class="container">\n' +
    "        " + PAW + "\n" +
    '        <p class="footer__phrase">«Мы всегда рядом, когда это особенно нужно»</p>\n' +
    '        <nav class="footer__nav" aria-label="Навигация в подвале">\n' + links + "\n        </nav>\n" +
    '        <p class="footer__meta">\n' +
    "          © 2026 Радужный мост ·\n" +
    '          <a href="' + SITE.phoneHref + '">' + SITE.phoneLabel + "</a>\n" +
    "        </p>\n" +
    "      </div>\n" +
    "    </footer>"
  );
}

function stickyCall() {
  return (
    '    <nav class="sticky-call" aria-label="Быстрая связь">\n' +
    '      <a class="btn btn--primary" href="' + SITE.phoneHref + '">\n' +
    "        " + PHONE + "\n" +
    "        Вызвать специалиста\n" +
    "      </a>\n" +
    "    </nav>"
  );
}

function shell(o) {
  return (
    "<!doctype html>\n" +
    '<html lang="ru">\n' +
    "  <head>\n" +
    '    <meta charset="UTF-8" />\n' +
    '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
    '    <meta name="description" content="' + o.description + '" />\n' +
    '    <meta name="theme-color" content="#FDFBF7" />\n' +
    "    <title>" + o.title + "</title>\n\n" +
    '    <link rel="preconnect" href="https://fonts.googleapis.com" />\n' +
    '    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />\n' +
    '    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&display=swap" rel="stylesheet" />\n' +
    '    <link rel="stylesheet" href="assets/site.css" />\n' +
    '    <link rel="stylesheet" href="assets/pages.css" />\n' +
    "  </head>\n\n" +
    '  <body class="inner-page">\n' +
    header(o.active) + "\n\n" +
    '    <main id="main">\n' + o.main + "\n    </main>\n\n" +
    footer(o.current) + "\n\n" +
    stickyCall() + "\n\n" +
    '    <script src="assets/site.js"></script>\n' +
    "  </body>\n" +
    "</html>\n"
  );
}

/* ------------------------------------------------------------------ */
/*  Компоненты контента                                                */
/* ------------------------------------------------------------------ */
function crumbs(items) {
  const lis = items.map((item) => {
    if (item[1]) return '      <li><a href="' + item[1] + '">' + item[0] + "</a></li>";
    return '      <li><span aria-current="page">' + item[0] + "</span></li>";
  }).join("\n");
  return '    <nav class="breadcrumbs" aria-label="Хлебные крошки">\n      <ol>\n' + lis + "\n      </ol>\n    </nav>";
}

function badge(text, kind) {
  return '<span class="badge' + (kind ? " badge--" + kind : "") + '">' + text + "</span>";
}

function chip(text) {
  return '<span class="chip">' + text + "</span>";
}

function checkList(items, opts) {
  const cls = "check-list" + (opts && opts.no ? " check-list--no" : "");
  return '<ul class="' + cls + '">\n' + items.map((i) => "  <li>" + i + "</li>").join("\n") + "\n</ul>";
}

function callout(html, kind) {
  return (
    '<div class="callout' + (kind ? " callout--" + kind : "") + '">\n  ' + INFO_ICON + "\n" +
    "  <div>\n" + html + "\n  </div>\n</div>"
  );
}

function priceTable(caption, badgeHtml, rows) {
  const body = rows.map(([label, price]) => '        <tr><th scope="row">' + label + "</th><td>" + fmt(price) + "</td></tr>").join("\n");
  return (
    '<div class="table-wrap">\n' +
    '  <table class="price-table">\n' +
    "    <caption>" + caption + (badgeHtml || "") + "</caption>\n" +
    "    <thead>\n" +
    '      <tr><th scope="col">Вес питомца</th><th scope="col">Стоимость</th></tr>\n' +
    "    </thead>\n" +
    "    <tbody>\n" + body + "\n    </tbody>\n" +
    "  </table>\n" +
    "</div>"
  );
}

function sectionHead(eyebrow, title, lead, center, id) {
  return (
    '<div class="page-section__head reveal' + (center ? " page-section__head--center" : "") + '">\n' +
    (eyebrow ? '  <span class="eyebrow">' + eyebrow + "</span>\n" : "") +
    "  <h2" + (id ? ' id="' + id + '"' : "") + ">" + title + "</h2>\n" +
    (lead ? '  <p class="page-section__lead">' + lead + "</p>\n" : "") +
    "</div>"
  );
}

function pageHero(o) {
  const actions = o.actions && o.actions.length
    ? '\n      <div class="page-hero__actions">\n' +
      o.actions.map((a) => '        <a class="btn ' + (a[2] || "btn--primary") + '" href="' + a[1] + '">' + a[0] + "</a>").join("\n") +
      "\n      </div>"
    : "";
  const meta = o.meta && o.meta.length
    ? '\n      <div class="page-hero__meta">\n' + o.meta.map((m) => "        " + chip(m)).join("\n") + "\n      </div>"
    : "";
  const copy =
    (o.crumbs ? "    " + crumbs(o.crumbs) + "\n" : "") +
    (o.eyebrow ? '      <span class="eyebrow">' + o.eyebrow + "</span>\n" : "") +
    "      <h1>" + o.title + "</h1>\n" +
    '      <p class="page-hero__lead">' + o.lead + "</p>" + actions + meta;
  let inner;
  if (o.facts) {
    const f = o.facts;
    inner =
      '    <div class="page-hero__grid">\n' +
      '      <div class="page-hero__copy">\n' + copy + "\n      </div>\n" +
      '      <aside class="hero-facts" aria-label="' + (f.aria || "Кратко об услуге") + '">\n' +
      '        <span class="hero-facts__label">' + (f.label || "Стоимость") + "</span>\n" +
      '        <span class="hero-facts__price">' + f.price + "</span>\n" +
      "        <ul>\n" + f.items.map((i) => "          <li>" + i + "</li>").join("\n") + "\n        </ul>\n" +
      (f.note ? '        <p class="hero-facts__note">' + f.note + "</p>\n" : "") +
      "      </aside>\n" +
      "    </div>";
  } else {
    inner = copy.replace(/^    /gm, "    ");
  }
  return (
    '      <section class="page-hero">\n' +
    '        <div class="page-hero__wash" aria-hidden="true"></div>\n' +
    '        <div class="container page-hero__inner">\n' +
    inner + "\n" +
    "        </div>\n" +
    "      </section>"
  );
}

function ctaBand(o) {
  return (
    '      <section class="page-section">\n' +
    '        <div class="container">\n' +
    '          <div class="cta-band reveal">\n' +
    "            <div>\n" +
    "              <h2>" + o.title + "</h2>\n" +
    "              <p>" + o.text + "</p>\n" +
    "            </div>\n" +
    '            <div class="cta-band__actions">\n' +
    '              <a class="btn btn--primary" href="' + (o.primaryHref || SITE.orderUrl) + '">' + (o.primary || "Оформить заказ") + " " + ARROW + "</a>\n" +
    '              <a class="btn btn--secondary" href="' + (o.secondaryHref || "index.html#contacts") + '">' + (o.secondary || "Задать вопрос") + "</a>\n" +
    "            </div>\n" +
    "          </div>\n" +
    "        </div>\n" +
    "      </section>"
  );
}

function faqSection(o) {
  const items = o.items.map(([q, a]) =>
    "          <details>\n" +
    "            <summary>" + q + "</summary>\n" +
    '            <div class="faq__body">' + a + "</div>\n" +
    "          </details>"
  ).join("\n");
  return (
    '      <section class="page-section' + (o.bg ? " page-section--" + o.bg : "") + '"' + (o.id ? ' id="' + o.id + '"' : "") + ">\n" +
    '        <div class="container">\n' +
    "          " + sectionHead(o.eyebrow || "Вопросы и ответы", o.title || "Частые вопросы", o.lead || "", false).replace(/\n/g, "\n          ") + "\n" +
    '          <div class="faq reveal">\n' + items + "\n          </div>\n" +
    "        </div>\n" +
    "      </section>"
  );
}

function relatedSection(o) {
  const cards = o.cards.map((c) =>
    '          <a class="link-card" href="' + c.href + '">\n' +
    "            <h3>" + c.title + "</h3>\n" +
    "            <p>" + c.text + "</p>\n" +
    '            <span class="link-card__price">' + c.price + "</span>\n" +
    "          </a>"
  ).join("\n");
  return (
    '      <section class="page-section page-section--soft">\n' +
    '        <div class="container">\n' +
    "          " + sectionHead(o.eyebrow || "Смотрите также", o.title || "Другие услуги и товары", "", false).replace(/\n/g, "\n          ") + "\n" +
    '          <div class="related-grid reveal">\n' + cards + "\n          </div>\n" +
    "        </div>\n" +
    "      </section>"
  );
}

module.exports = {
  ICONS, icon, ARROW, PHONE, INFO_ICON, BRAND_MARK, PAW,
  header, footer, stickyCall, shell,
  crumbs, badge, chip, checkList, callout, priceTable, sectionHead, pageHero, ctaBand, faqSection, relatedSection,
  fmt, from, PRICE, IND_ROWS, GEN_ROWS, SITE, NBSP,
};
