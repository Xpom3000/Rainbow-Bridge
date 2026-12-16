/*
 * Страницы «Товары» (tovary.html) и «Цены» (ceny.html).
 */
"use strict";

const {
  shell, icon, ARROW, badge, chip, checkList, callout, priceTable, sectionHead,
  pageHero, ctaBand, faqSection, relatedSection, fmt, from, PRICE, IND_ROWS, GEN_ROWS, SITE,
} = require("./ui.cjs");
const { panel, ind } = require("./page-cremation.cjs");

function productDetail(o) {
  return (
    '          <article class="product-detail' + (o.flip ? " product-detail--flip" : "") + ' reveal" id="' + o.id + '">\n' +
    '            <div class="product-detail__visual' + (o.mod ? " product-detail__visual--" + o.mod : "") + '" aria-hidden="true">\n' +
    "              " + icon(o.icon) + "\n" +
    "            </div>\n" +
    '            <div class="product-detail__body">\n' +
    '              <div class="product-detail__top">\n' +
    '                <span class="eyebrow">' + o.eyebrow + "</span>\n" +
    "                " + badge(o.badge, o.badgeKind) + "\n" +
    "              </div>\n" +
    "              <h2>" + o.title + "</h2>\n" +
    "              <p>" + o.text + "</p>\n" +
    ind(checkList(o.items), 14) + "\n" +
    '              <div class="product-detail__foot">\n' +
    '                <span class="product-detail__price">' + o.price + "</span>\n" +
    '                <a class="text-link" href="' + o.href + '">' + o.link + " " + ARROW + "</a>\n" +
    "              </div>\n" +
    "            </div>\n" +
    "          </article>"
  );
}

function simpleTable(caption, badgeHtml, colLabel, rows) {
  const body = rows.map(([name, note, price]) =>
    '        <tr><th scope="row">' + name + (note ? '<span class="price-table__note">' + note + "</span>" : "") + "</th><td>" + price + "</td></tr>"
  ).join("\n");
  return (
    '<div class="table-wrap">\n' +
    '  <table class="price-table">\n' +
    "    <caption>" + caption + (badgeHtml || "") + "</caption>\n" +
    "    <thead>\n" +
    '      <tr><th scope="col">' + colLabel + '</th><th scope="col">Стоимость</th></tr>\n' +
    "    </thead>\n" +
    "    <tbody>\n" + body + "\n    </tbody>\n" +
    "  </table>\n" +
    "</div>"
  );
}

/* ------------------------------------------------------------------ */
/*  Товары для памяти                                                  */
/* ------------------------------------------------------------------ */
function buildTovary() {
  const hero = pageHero({
    crumbs: [["Главная", "index.html"], ["Товары"]],
    eyebrow: "Товары для памяти",
    title: "Вещи, которые хранят память",
    lead: "Урны ручной работы, слепок лапы или носа, кулоны для праха и бережная доставка — то, что помогает сохранить память о друге рядом. Всё это можно добавить к заказу на кремацию.",
    actions: [
      ["Оформить заказ " + ARROW, SITE.orderUrl, "btn--primary"],
      ["Позвонить специалисту", SITE.phoneHref, "btn--ghost"],
    ],
    meta: ["Урны — " + from(PRICE.urn), "Слепок — " + from(PRICE.cast), "Кулоны и доставка — по запросу"],
  });

  const products = [
    {
      id: "urny", icon: "urnGoods", badge: from(PRICE.urn), badgeKind: "pink",
      eyebrow: "Товары для памяти", title: "Урны ручной работы",
      text: "Керамика и дерево, спокойные цвета и индивидуально подобранная форма. Каждая урна сделана вручную и неповторима — как и память о вашем питомце.",
      items: [
        "Ручная работа: керамика и дерево",
        "Спокойные пастельные цвета",
        "Форма, подобранная индивидуально",
        "Стандартная урна уже входит в тариф индивидуальной кремации — урну ручной работы можно выбрать дополнительно",
        "Недоступно при общей кремации: прах не возвращается",
      ],
      price: from(PRICE.urn), link: "Выбрать урну при оформлении", href: SITE.orderUrl,
    },
    {
      id: "slepok", icon: "paw", mod: "mint", flip: true, badge: from(PRICE.cast), badgeKind: "mint",
      eyebrow: "Товары для памяти", title: "Слепок лапы или носа",
      text: "Индивидуальный слепок лапы или носа питомца — тактильная память, которую можно держать в руках. Лапу или нос можно выбрать по желанию.",
      items: [
        "Лапа или нос — на выбор",
        "Изготавливается индивидуально",
        "Можно добавить к заказу на кремацию",
        "Стоимость — " + from(PRICE.cast),
      ],
      price: from(PRICE.cast), link: "Добавить слепок к заказу", href: SITE.orderUrl,
    },
    {
      id: "kulony", icon: "pendant", mod: "lavender", badge: "По запросу", badgeKind: "lavender",
      eyebrow: "Товары для памяти", title: "Кулоны для праха",
      text: "Небольшое украшение, в котором частичка любимца всегда остаётся рядом с сердцем.",
      items: [
        "Только при индивидуальной кремации — прах возвращается",
        "Стоимость — по запросу",
        "Подберём вариант вместе с вами",
      ],
      price: "По запросу", link: "Узнать стоимость по телефону", href: SITE.phoneHref,
    },
    {
      id: "dostavka", icon: "truck", flip: true, badge: "По запросу", badgeKind: "sky",
      eyebrow: "Дополнительная услуга", title: "Доставка праха",
      text: "Курьер бережно привезёт урну с прахом по вашему адресу — если нет сил и возможности забрать её лично.",
      items: [
        "Курьером по вашему адресу",
        "Доступно при индивидуальной кремации",
        "Стоимость — по запросу, зависит от адреса",
        "Можно добавить при оформлении заказа",
      ],
      price: "По запросу", link: "Обсудить доставку", href: "index.html#contacts",
    },
  ];

  const orderSection =
    '      <section class="page-section page-section--sky">\n' +
    '        <div class="container">\n' +
    "          " + sectionHead("Как заказать", "Как добавить товары к заказу", "", false).replace(/\n/g, "\n          ") + "\n" +
    '          <div class="split">\n' +
    panel({
      title: "Вместе с заказом на кремацию",
      items: [
        "Урну ручной работы, слепок или доставку праха можно отметить в каталоге при оформлении заказа",
        "Слепок лапы или носа доступен при любом варианте кремации",
        "Урна ручной работы и доставка праха — только при индивидуальной кремации, когда прах возвращается",
      ],
    }) + "\n" +
    panel({
      title: "Кулоны и доставка",
      mod: "soft",
      html:
        "<p>Кулоны для праха и доставку праха мы рассчитываем индивидуально — по запросу. Позвоните нам или оставьте заявку: подскажем варианты и стоимость.</p>\n" +
        '            <p><a class="text-link" href="' + SITE.phoneHref + '">Позвонить: ' + SITE.phoneLabel + " " + ARROW + "</a></p>\n" +
        '            <p><a class="text-link" href="index.html#contacts">Перейти к контактам ' + ARROW + "</a></p>",
    }) + "\n" +
    "          </div>\n" +
    '          <div class="section-note reveal">\n' +
    "            " + ind(callout("<p>Цены на урны ручной работы и слепки указаны «от» — итоговая стоимость зависит от выбранного варианта. Доставка праха и кулоны рассчитываются по запросу.</p>", "sky"), 12) + "\n" +
    "          </div>\n" +
    "        </div>\n" +
    "      </section>";

  const related = relatedSection({
    cards: [
      { title: "Индивидуальная кремация", text: "Только ваш питомец в печи. Прах возвращается в урне вместе с актом о кремации.", price: from(PRICE.ind), href: "individualnaya-kremaciya.html" },
      { title: "Общая кремация", text: "Кремация вместе с другими питомцами. Прах не возвращается.", price: from(PRICE.gen), href: "obshchaya-kremaciya.html" },
      { title: "Услуги и цены", text: "Все услуги, тарифы по весу питомца и шаги оформления заказа.", price: "К услугам", href: "uslugi.html" },
      { title: "Все цены", text: "Таблицы тарифов по весу, дополнительные услуги и порядок оплаты.", price: "Полный прайс-лист", href: "ceny.html" },
    ],
  });

  const cta = ctaBand({
    title: "Добавить что-то к заказу?",
    text: "Отметьте урну, слепок или доставку в каталоге при оформлении кремации. Если нужен кулон или остались вопросы — просто позвоните.",
    primary: "Оформить заказ", primaryHref: SITE.orderUrl,
    secondary: "Позвонить: " + SITE.phoneLabel, secondaryHref: SITE.phoneHref,
  });

  return {
    file: "tovary.html",
    html: shell({
      title: "Товары для памяти — урны, слепки, кулоны | Радужный мост",
      description: "Урны ручной работы от 2 500 ₽, слепок лапы или носа от 6 000 ₽, кулоны для праха и доставка праха по запросу. Бережно сохраним память о питомце.",
      active: "tovary", current: "tovary.html",
      main: [
        hero,
        '      <section class="page-section page-section--white" id="tovary">\n        <div class="container">\n' +
          products.map(productDetail).join("\n") + "\n        </div>\n      </section>",
        orderSection, related, cta,
      ].join("\n\n"),
    }),
  };
}

/* ------------------------------------------------------------------ */
/*  Цены                                                               */
/* ------------------------------------------------------------------ */
function buildCeny() {
  const hero = pageHero({
    crumbs: [["Главная", "index.html"], ["Цены"]],
    eyebrow: "Стоимость",
    title: "Прозрачные цены без скрытых доплат",
    lead: "Стоимость кремации зависит от вида и веса питомца, а дополнительные услуги оплачиваются только при желании. Все актуальные тарифы собраны на этой странице.",
    actions: [
      ["Оформить заказ " + ARROW, SITE.orderUrl, "btn--primary"],
      ["Позвонить специалисту", SITE.phoneHref, "btn--ghost"],
    ],
    meta: ["Один вариант кремации на выбор", "Видеоотчёт — " + fmt(PRICE.video), "Оплата 100% или 50%"],
  });

  const cremation =
    '      <section class="page-section page-section--white" id="kremaciya">\n' +
    '        <div class="container">\n' +
    "          " + sectionHead("Кремация", "Тарифы по весу питомца", "Цены зависят от вида и веса животного. В таблицах указана стоимость услуги для каждого варианта кремации.", false).replace(/\n/g, "\n          ") + "\n" +
    '          <div class="tables-grid">\n' +
    '            <div class="table-block reveal">\n' +
    ind(priceTable("Индивидуальная кремация", badge("Вариант А / Б", "pink"), IND_ROWS), 14) + "\n" +
    '              <a class="text-link" href="individualnaya-kremaciya.html">Подробнее об индивидуальной кремации ' + ARROW + "</a>\n" +
    "            </div>\n" +
    '            <div class="table-block reveal" style="--delay: 0.1s">\n' +
    ind(priceTable("Общая кремация", badge("Вариант В", "sky"), GEN_ROWS), 14) + "\n" +
    '              <a class="text-link" href="obshchaya-kremaciya.html">Подробнее об общей кремации ' + ARROW + "</a>\n" +
    "            </div>\n" +
    "          </div>\n" +
    '          <div class="section-note reveal">\n' +
    "            " + ind(callout("<p><strong>Индивидуальная кремация</strong> — в печи только ваш питомец, прах возвращается в урне вместе с актом о кремации. <strong>Общая кремация</strong> — прах не возвращается, урна и видеоотчёт недоступны.</p><p>Срочный или ночной выезд, расстояние до адреса и этаж без лифта могут изменить итоговую стоимость — её рассчитывает специалист.</p>", "pink"), 12) + "\n" +
    "          </div>\n" +
    "        </div>\n" +
    "      </section>";

  const extras =
    '      <section class="page-section page-section--sky" id="dop">\n' +
    '        <div class="container">\n' +
    "          " + sectionHead("Дополнительно", "Дополнительные услуги и товары", "Эти позиции не входят в тариф кремации и оплачиваются отдельно.", false).replace(/\n/g, "\n          ") + "\n" +
    '          <div class="tables-grid">\n' +
    '            <div class="table-block reveal">\n' +
    ind(simpleTable("Дополнительные услуги", badge("К кремации", "mint"), "Услуга", [
      ["Видеоотчёт", "Только при индивидуальной кремации, хранится 3 месяца", fmt(PRICE.video)],
      ["Урна ручной работы", "Недоступна при общей кремации", from(PRICE.urn)],
      ["Слепок лапы или носа", "Индивидуальная работа", from(PRICE.cast)],
      ["Доставка праха", "Курьером по адресу, при индивидуальной кремации", "по запросу"],
    ]), 14) + "\n" +
    '              <a class="text-link" href="video-otchet.html">Подробнее о видеоотчёте ' + ARROW + "</a>\n" +
    "            </div>\n" +
    '            <div class="table-block reveal" style="--delay: 0.1s">\n' +
    ind(simpleTable("Отдельная услуга", badge("Отдельный заказ", "pink"), "Услуга", [
      ["Вызов ветеринара", "Не входит в договор на транспортировку и кремацию", fmt(PRICE.vet)],
    ]), 14) + "\n" +
    '              <a class="text-link" href="vyzov-veterinara.html">Подробнее о вызове ветеринара ' + ARROW + "</a>\n" +
    '              <div class="table-gap">\n' +
    ind(simpleTable("Товары для памяти", badge("По запросу", "lavender"), "Товар", [
      ["Кулоны для праха", "Только при индивидуальной кремации", "по запросу"],
    ]), 16) + "\n" +
    "              </div>\n" +
    '              <a class="text-link" href="tovary.html">Все товары для памяти ' + ARROW + "</a>\n" +
    "            </div>\n" +
    "          </div>\n" +
    '          <div class="section-note reveal">\n' +
    "            " + ind(callout("<p><strong>Вызов ветеринара</strong> оформляется отдельным заказом и не входит в договор на транспортировку и кремацию. <strong>Доставка праха</strong> и <strong>кулоны для праха</strong> рассчитываются индивидуально — по запросу.</p>", "mint"), 12) + "\n" +
    "          </div>\n" +
    "        </div>\n" +
    "      </section>";

  const payCards = [
    { icon: "doc", title: "100% предоплата", text: "Внесите всю сумму при оформлении заказа — и мы сразу начнём подготовку." },
    { icon: "clock", title: "50% + 50%", text: "Внесите половину суммы при оформлении, а остаток — при передаче праха и акта." },
    { icon: "shield", title: "Электронный чек", text: "Чек или квитанция об оплате придут на указанный e-mail или телефон. Оплата — переводом на счёт или безналичным способом." },
  ];

  const pay =
    '      <section class="page-section page-section--white" id="oplata">\n' +
    '        <div class="container">\n' +
    "          " + sectionHead("Оплата", "Как оплатить заказ", "Выберите удобный порядок оплаты — он фиксируется в заявке к договору.", false).replace(/\n/g, "\n          ") + "\n" +
    '          <div class="info-grid">\n' +
    payCards.map((c) =>
      '            <article class="info-card reveal">\n' +
      '              <span class="info-card__icon">' + icon(c.icon) + "</span>\n" +
      "              <h3>" + c.title + "</h3>\n" +
      "              <p>" + c.text + "</p>\n" +
      "            </article>"
    ).join("\n") + "\n" +
    "          </div>\n" +
    '          <div class="section-note reveal">\n' +
    "            " + ind(callout("<p>Оплата производится переводом на счёт исполнителя или иными безналичными способами. Порядок оплаты и итоговая стоимость подтверждаются в заявке к договору.</p>", "sky"), 12) + "\n" +
    "          </div>\n" +
    "        </div>\n" +
    "      </section>";

  const faq = faqSection({
    bg: "soft", eyebrow: "Вопросы и ответы", title: "Частые вопросы о ценах и оплате",
    items: [
      ["От чего зависит цена кремации?",
        "<p>От вида и веса питомца, а также от выбранного варианта кремации: индивидуальная — от " + fmt(PRICE.ind) + ", общая — от " + fmt(PRICE.gen) + ".</p>"],
      ["Входит ли видеоотчёт в стоимость?",
        "<p>Нет. Видеоотчёт стоит " + fmt(PRICE.video) + " и доступен только при индивидуальной кремации.</p>"],
      ["Можно ли оплатить частями?",
        "<p>Да. Можно внести 100% предоплату при оформлении или 50% сразу, а остаток — при передаче праха и акта.</p>"],
      ["Входит ли вызов ветеринара в стоимость кремации?",
        "<p>Нет. Это отдельная услуга стоимостью " + fmt(PRICE.vet) + " — она оформляется отдельным заказом и не входит в договор на транспортировку и кремацию.</p>"],
      ["Что может увеличить итоговую стоимость?",
        "<p>Срочный или ночной выезд, расстояние до адреса и этаж без лифта. Такие надбавки рассчитывает специалист.</p>"],
    ],
  });

  const related = relatedSection({
    cards: [
      { title: "Услуги и товары", text: "Все услуги с описаниями, цены по весу и шаги оформления заказа.", price: "К услугам", href: "uslugi.html" },
      { title: "Индивидуальная кремация", text: "Только ваш питомец в печи. Прах возвращается в урне вместе с актом о кремации.", price: from(PRICE.ind), href: "individualnaya-kremaciya.html" },
      { title: "Общая кремация", text: "Кремация вместе с другими питомцами. Прах не возвращается.", price: from(PRICE.gen), href: "obshchaya-kremaciya.html" },
      { title: "Товары для памяти", text: "Урны ручной работы, слепок лапы или носа, кулоны для праха.", price: from(PRICE.urn), href: "tovary.html" },
    ],
  });

  const cta = ctaBand({
    title: "Готовы оформить заказ?",
    text: "Выберите услугу в каталоге — стоимость по весу питомца и состав заказа сформируются автоматически.",
    primary: "Оформить заказ", primaryHref: SITE.orderUrl,
    secondary: "Позвонить: " + SITE.phoneLabel, secondaryHref: SITE.phoneHref,
  });

  return {
    file: "ceny.html",
    html: shell({
      title: "Цены на кремацию питомцев и дополнительные услуги | Радужный мост",
      description: "Актуальные цены: индивидуальная кремация от 5 700 ₽, общая кремация от 3 500 ₽, видеоотчёт 2 000 ₽, урны от 2 500 ₽, слепок от 6 000 ₽, вызов ветеринара 5 000 ₽.",
      active: "ceny", current: "ceny.html",
      main: [hero, cremation, extras, pay, faq, related, cta].join("\n\n"),
    }),
  };
}

module.exports = { buildTovary, buildCeny };
