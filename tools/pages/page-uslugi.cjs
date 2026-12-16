/*
 * Страница «Услуги» (uslugi.html) — хаб услуг, цен, шагов оформления и FAQ.
 */
"use strict";

const {
  shell, icon, ARROW, badge, checkList, callout, priceTable, sectionHead,
  pageHero, ctaBand, faqSection, fmt, from, PRICE, IND_ROWS, GEN_ROWS, SITE,
} = require("./ui.cjs");

function catCard(o, i) {
  const delay = ["", "0.08s", "0.16s"][i % 3];
  return (
    '          <article class="catalog-card' + (o.mod ? " catalog-card--" + o.mod : "") + ' reveal"' + (delay ? ' style="--delay: ' + delay + '"' : "") + ">\n" +
    '            <div class="catalog-card__top">\n' +
    '              <span class="catalog-card__icon">' + icon(o.icon) + "</span>\n" +
    "              " + badge(o.badge, o.badgeKind) + "\n" +
    "            </div>\n" +
    "            <h3>" + o.title + "</h3>\n" +
    "            <p>" + o.text + "</p>\n" +
    '            <span class="catalog-card__price">' + o.price + "</span>\n" +
    '            <a class="catalog-card__more" href="' + o.href + '">Подробнее<span class="sr-only"> — ' + o.title + "</span> " + ARROW + "</a>\n" +
    "          </article>"
  );
}

function buildUslugi() {
  const cards = [
    {
      icon: "urn", title: "Индивидуальная кремация", badge: "Вариант А или Б", badgeKind: "pink",
      text: "Только ваш питомец в печи. Прах возвращается в урне вместе с актом о кремации.",
      price: from(PRICE.ind), href: "individualnaya-kremaciya.html",
    },
    {
      icon: "general", title: "Общая кремация", badge: "Вариант В", badgeKind: "sky", mod: "lavender",
      text: "Кремация вместе с телами других животных. Прах не возвращается, урна и видеоотчёт недоступны.",
      price: from(PRICE.gen), href: "obshchaya-kremaciya.html",
    },
    {
      icon: "video", title: "Видеоотчёт", badge: "Только при индивидуальной", badgeKind: "mint", mod: "mint",
      text: "Непрерывная видеозапись процесса кремации. Ссылка на запись хранится 3 месяца.",
      price: fmt(PRICE.video), href: "video-otchet.html",
    },
    {
      icon: "vet", title: "Вызов ветеринара", badge: "Отдельный заказ", badgeKind: "pink",
      text: "Выезд ветеринарного врача на дом: помощь специалиста или осмотр питомца.",
      price: fmt(PRICE.vet), href: "vyzov-veterinara.html",
    },
    {
      icon: "urnGoods", title: "Урны ручной работы", badge: "Товары для памяти", badgeKind: "lavender", mod: "lavender",
      text: "Керамика и дерево, спокойные цвета и индивидуально подобранная форма. Каждая — неповторима.",
      price: from(PRICE.urn), href: "tovary.html#urny",
    },
    {
      icon: "paw", title: "Слепок лапы или носа", badge: "Товары для памяти", badgeKind: "sky", mod: "sky",
      text: "Памятный слепок, изготовленный индивидуально. Лапа или нос — на выбор.",
      price: from(PRICE.cast), href: "tovary.html#slepok",
    },
  ];

  const steps = [
    ["Выберите услугу", "Отметьте один вариант кремации — индивидуальную или общую — и добавьте нужные дополнения: видеоотчёт, урну, слепок."],
    ["Укажите дату и питомца", "Назовите вес, вид и особые приметы питомца, адрес и удобное время выезда. От веса зависит тариф."],
    ["Проверьте договор", "Заявка к договору сформируется автоматически. Проверьте состав услуг, расчёт и свои данные."],
    ["Подтвердите согласия и код", "Отметьте четыре согласия и подпишите заявку кодом из SMS или письма — это простая электронная подпись."],
    ["Оплатите удобным способом", "Внесите 100% предоплату при оформлении или 50% сразу, а остаток — при передаче праха и акта."],
    ["Получите прах и документы", "Мы передадим урну с прахом и акт о кремации, а при выборе — видеоотчёт и слепок."],
  ];

  const faq = [
    ["Чем индивидуальная кремация отличается от общей?",
      "<p>При индивидуальной кремации в печи находится только ваш питомец. Прах возвращается вам в урне вместе с актом о кремации. При общей кремации тела кремируются совместно с другими животными, а прах не возвращается.</p>"],
    ["Можно ли вернуть прах при общей кремации?",
      "<p>Нет. При общей кремации прах захоранивается (утилизируется) в установленном порядке. Урна и видеоотчёт в этом варианте недоступны.</p>"],
    ["Сколько стоит кремация?",
      "<p>Стоимость зависит от вида и веса питомца: индивидуальная кремация — от " + fmt(PRICE.ind) + ", общая — от " + fmt(PRICE.gen) + ". Полные таблицы тарифов есть на этой странице и в разделе <a class=\"text-link\" href=\"ceny.html\">«Цены»</a>.</p>"],
    ["Что такое видеоотчёт и сколько он хранится?",
      "<p>Видеоотчёт — это непрерывная видеозапись процесса кремации: загрузка тела животного в пустую печь, кремация и извлечение праха. Услуга стоит " + fmt(PRICE.video) + " и доступна только при индивидуальной кремации. Ссылка на запись хранится 3 месяца.</p>"],
    ["Входит ли вызов ветеринара в стоимость кремации?",
      "<p>Нет. Вызов ветеринара — отдельная услуга стоимостью " + fmt(PRICE.vet) + ". Она оформляется отдельным заказом, не входит в договор на транспортировку и кремацию и не меняет раздел «Обстоятельства смерти» в заявке.</p>"],
    ["Как оплатить заказ?",
      "<p>Можно внести 100% предоплату при оформлении заказа или 50% сразу, а остаток — при передаче праха и акта. Чек или квитанция об оплате приходят в электронном виде.</p>"],
  ];

  const hero = pageHero({
    crumbs: [["Главная", "index.html"], ["Услуги"]],
    eyebrow: "Услуги и товары",
    title: "Забота, которая рядом в самый трудный момент",
    lead: "Мы берём на себя организацию проводов питомца: от бережной транспортировки до кремации и памяти о нём. Выберите вариант кремации, добавьте то, что важно именно вам, — а мы подскажем, если понадобится.",
    actions: [
      ["Оформить заказ " + ARROW, SITE.orderUrl, "btn--primary"],
      ["Позвонить специалисту", SITE.phoneHref, "btn--ghost"],
    ],
    meta: ["Работаем по договору", "Прозрачные цены", "Поможем выбрать по телефону"],
  });

  const main = [
    hero,
    "",
    '      <section class="page-section page-section--white" id="uslugi">',
    '        <div class="container">',
    "          " + sectionHead("Что мы предлагаем", "Услуги и товары", "Цены зависят от веса питомца и выбранного варианта. Нажмите на карточку, чтобы узнать подробности.", false).replace(/\n/g, "\n          "),
    '          <div class="catalog-grid">',
    cards.map(catCard).join("\n\n"),
    "          </div>",
    '          <p class="section-note">Курьерская доставка праха по адресу — <a class="text-link" href="tovary.html#dostavka">по запросу ' + ARROW + "</a></p>",
    "        </div>",
    "      </section>",
    "",
    '      <section class="page-section page-section--sky" id="ceny">',
    '        <div class="container">',
    "          " + sectionHead("Стоимость", "Цены на кремацию", "Стоимость зависит от вида и веса питомца. Актуальные тарифы — в таблицах ниже.", false).replace(/\n/g, "\n          "),
    '          <div class="tables-grid">',
    '            <div class="table-block reveal">',
    priceTable("Индивидуальная кремация", badge("Вариант А / Б", "pink"), IND_ROWS).replace(/^/gm, "              "),
    '              <a class="text-link" href="individualnaya-kremaciya.html">Подробнее об индивидуальной кремации ' + ARROW + "</a>",
    "            </div>",
    '            <div class="table-block reveal" style="--delay: 0.1s">',
    priceTable("Общая кремация", badge("Вариант В", "sky"), GEN_ROWS).replace(/^/gm, "              "),
    '              <a class="text-link" href="obshchaya-kremaciya.html">Подробнее об общей кремации ' + ARROW + "</a>",
    "            </div>",
    "          </div>",
    '          <div class="section-note reveal">',
    "            " + callout("<p><strong>Видеоотчёт</strong> (" + fmt(PRICE.video) + ") доступен только при индивидуальной кремации и оплачивается отдельно. <strong>При общей кремации</strong> прах не возвращается, урна и видеоотчёт недоступны.</p><p>Срочность, ночной выезд, расстояние до адреса и этаж без лифта могут изменить итоговую стоимость — её рассчитывает специалист.</p>", "pink").replace(/\n/g, "\n            "),
    "          </div>",
    '          <div class="section-more reveal">',
    '            <a class="btn btn--secondary" href="ceny.html">Полный прайс-лист ' + ARROW + "</a>",
    "          </div>",
    "        </div>",
    "      </section>",
    "",
    '      <section class="page-section" id="order">',
    '        <div class="container">',
    "          " + sectionHead("Как оформить", "Шесть шагов — и заказ оформлен", "Заявка и договор формируются автоматически: вам остаётся проверить данные и подтвердить заказ.", false).replace(/\n/g, "\n          "),
    '          <ol class="steps-grid steps-grid--wide reveal">',
    steps.map(([t, d]) => "            <li>\n              <h3>" + t + "</h3>\n              <p>" + d + "</p>\n            </li>").join("\n"),
    "          </ol>",
    '          <div class="section-note reveal">',
    "            " + callout("<p><strong>Личный кабинет создаётся автоматически</strong> после подтверждения заказа — регистрироваться не нужно. В нём можно следить за статусом заказа и хранить документы.</p>", "mint").replace(/\n/g, "\n            "),
    "          </div>",
    "        </div>",
    "      </section>",
    "",
    faqSection({
      id: "faq", bg: "soft", eyebrow: "Вопросы и ответы", title: "Частые вопросы об услугах",
      lead: "Собрали то, о чём спрашивают чаще всего. Если ответа на ваш вопрос нет — просто позвоните нам.",
      items: faq,
    }),
    "",
    ctaBand({
      title: "Не знаете, какой вариант выбрать?",
      text: "Позвоните нам — спокойно расскажем, чем отличаются варианты, и поможем оформить заказ. Или начните оформлять онлайн прямо сейчас.",
      primary: "Оформить заказ", primaryHref: SITE.orderUrl,
      secondary: "Позвонить: " + SITE.phoneLabel, secondaryHref: SITE.phoneHref,
    }),
  ].join("\n");

  return {
    file: "uslugi.html",
    html: shell({
      title: "Услуги и цены — кремация питомцев | Радужный мост",
      description: "Индивидуальная и общая кремация питомцев, видеоотчёт, вызов ветеринара, урны ручной работы и слепки. Цены по весу питомца и оформление заказа онлайн.",
      active: "uslugi", current: "uslugi.html",
      main: main,
    }),
  };
}

module.exports = { buildUslugi };
