"use strict";
/*
 * Сквозная проверка многостраничного сайта «Радужный мост».
 * Запуск из папки Rainbow Bridge:  node tests/pages-browser.cjs
 * Проверяет: ссылки и якоря, дубли id, доступность (axe), переполнение по
 * ширине, размер шрифта, ошибки консоли, активный пункт меню, hash-переходы
 * в прототип (prototype.html#login, #catalog и т. д.).
 */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "C:/Users/garik/AppData/Local/Temp/rainbow-bridge-browser-tests/node_modules/playwright");
const AXE = process.env.AXE_SOURCE || "C:/Users/garik/AppData/Local/Temp/rainbow-bridge-browser-tests/node_modules/axe-core/axe.min.js";

const ROOT = path.resolve(__dirname, "..");
const PAGES = [
  "index.html",
  "uslugi.html",
  "individualnaya-kremaciya.html",
  "obshchaya-kremaciya.html",
  "video-otchet.html",
  "vyzov-veterinara.html",
  "tovary.html",
  "ceny.html",
];
const VIEWPORTS = [
  { name: "desktop", width: 1366, height: 900 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 360, height: 780 },
];
const KEY = "rainbowBridge.prototype.v1";
const fileUrl = (rel) => pathToFileURL(path.join(ROOT, rel)).href;

/* ------------------------------------------------------------------ */
/*  Статические проверки: id, ссылки, якоря, базовые требования        */
/* ------------------------------------------------------------------ */
const html = {};
for (const file of PAGES) {
  assert.ok(fs.existsSync(path.join(ROOT, file)), "missing page: " + file);
  html[file] = fs.readFileSync(path.join(ROOT, file), "utf8");
}
const ids = {};
for (const file of PAGES) {
  const list = [...html[file].matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dup = list.filter((id, i) => list.indexOf(id) !== i);
  assert.deepEqual([...new Set(dup)], [], "duplicate id in " + file);
  ids[file] = new Set(list);
}
const htmlLinkCount = {};
for (const file of PAGES) {
  const doc = html[file];
  assert.match(doc, /^<!doctype html>/i, file + ": doctype");
  assert.match(doc, /<html lang="ru">/, file + ": lang");
  assert.match(doc, /name="viewport"/, file + ": viewport");
  assert.equal((doc.match(/<h1[\s>]/g) || []).length, 1, file + ": one h1");
  assert.match(doc, /class="skip-link"/, file + ": skip link");
  assert.match(doc, /<main id="main">/, file + ": main landmark");
  assert.match(doc, /class="sticky-call"/, file + ": sticky call");
  assert.match(doc, /assets\/site\.js/, file + ": site.js");
  assert.match(doc, /assets\/pages\.css/, file + ": pages.css");
  assert.doesNotMatch(doc, /adguard/i, file + ": no adguard script");
  const titles = [...doc.matchAll(/<title>([^<]+)<\/title>/g)];
  assert.equal(titles.length, 1, file + ": one title");
  assert.ok(titles[0][1].length > 10, file + ": title text");
  assert.match(doc, /<meta\s+name="description"\s+content="[^"]{40,}"/, file + ": meta description");

  let internal = 0;
  for (const m of doc.matchAll(/href="([^"]+)"/g)) {
    const href = m[1];
    if (/^(https?:|mailto:|tel:)/.test(href) || href === "#") continue;
    internal++;
    const [target, anchor] = href.split("#");
    let targetFile = file;
    if (target) {
      assert.ok(fs.existsSync(path.join(ROOT, target)), file + ": broken link " + href);
      if (target === "prototype.html") continue;
      if (!target.endsWith(".html")) continue;
      targetFile = target;
      assert.ok(PAGES.includes(targetFile), file + ": link to unlisted page " + href);
    }
    if (anchor) {
      assert.ok(ids[targetFile].has(anchor), file + ": missing anchor " + href);
    }
  }
  htmlLinkCount[file] = internal;
}
/* Ключевые цены и формулировки на страницах (неразрывные пробелы → обычные) */
const plain = {};
for (const file of PAGES) plain[file] = html[file].replace(/\u00a0/g, " ");
for (const price of ["от 5 700 ₽", "от 3 500 ₽", "2 000 ₽", "5 000 ₽", "от 2 500 ₽", "от 6 000 ₽"]) {
  assert.ok(plain["index.html"].includes(price), "index price: " + price);
}
assert.ok(plain["individualnaya-kremaciya.html"].includes("от 5 700 ₽"));
assert.ok(plain["obshchaya-kremaciya.html"].includes("от 3 500 ₽"));
assert.ok(plain["obshchaya-kremaciya.html"].includes("прах не возвращается"));
assert.ok(plain["video-otchet.html"].includes("2 000 ₽"));
assert.ok(plain["video-otchet.html"].includes("только при индивидуальной кремации"));
assert.ok(plain["vyzov-veterinara.html"].includes("5 000 ₽"));
assert.ok(plain["vyzov-veterinara.html"].includes("отдельным заказом"));
assert.ok(plain["tovary.html"].includes("от 2 500 ₽") && plain["tovary.html"].includes("от 6 000 ₽"));
assert.ok(plain["tovary.html"].includes("Кулоны для праха") && plain["ceny.html"].includes("по запросу"));
for (const file of PAGES) {
  assert.ok(!/прощальн/i.test(html[file]), file + ": no farewell hall");
  assert.ok(!/Зарегистрир/i.test(html[file]), file + ": no sign-up");
}

/* ------------------------------------------------------------------ */
/*  Проверки в браузере                                                 */
/* ------------------------------------------------------------------ */
const failures = [];
const report = (line) => console.log(line);

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe",
    headless: true,
  });
  try {
    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        reducedMotion: "reduce",
      });
      await context.route("https://fonts.**", (route) => route.abort());
      await context.addInitScript({ path: AXE });
      for (const file of PAGES) {
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
        page.on("console", (m) => {
          if (m.type() === "error" && !/ERR_FAILED|net::/.test(m.text())) errors.push("console: " + m.text());
        });
        await page.goto(fileUrl(file), { waitUntil: "load" });
        await page.waitForTimeout(250);

        const info = await page.evaluate(() => {
          const de = document.documentElement;
          const body = getComputedStyle(document.body);
          const header = document.querySelector("header");
          const current = [...document.querySelectorAll("header [aria-current]")].map((a) => a.getAttribute("href"));
          const footerNav = document.querySelectorAll("footer .footer__nav a").length;
          const reveals = [...document.querySelectorAll(".reveal")];
          return {
            scrollW: de.scrollWidth,
            clientW: de.clientWidth,
            fontSize: parseFloat(body.fontSize),
            current,
            footerNav,
            revealCount: reveals.length,
          };
        });
        assert.ok(info.scrollW <= info.clientW + 1, `${file} [${vp.name}]: horizontal overflow ${info.scrollW} > ${info.clientW}`);
        assert.ok(info.fontSize >= 16, `${file} [${vp.name}]: base font ${info.fontSize}`);
        assert.equal(info.revealCount > 0, true, `${file}: reveal elements`);
        assert.equal(errors.length, 0, `${file} [${vp.name}]: ` + errors.join(" | "));
        const expectedCurrent = { index: null, uslugi: "uslugi.html", ceny: "ceny.html", tovary: "tovary.html" }[
          file.replace(".html", "")
        ];
        if (file === "index.html") {
          assert.deepEqual(info.current, [], "index: no active nav item");
        } else if (expectedCurrent) {
          assert.deepEqual(info.current, [expectedCurrent], `${file}: active nav`);
        } else {
          assert.deepEqual(info.current, ["uslugi.html"], `${file}: active nav section`);
        }
        assert.ok(info.footerNav >= 9, `${file}: footer nav links`);

        if (vp.name === "desktop" || vp.name === "mobile") {
          const axe = await page.evaluate(async () => {
            const result = await window.axe.run(document, {
              runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"] },
            });
            return result.violations.map((v) => ({
              id: v.id,
              impact: v.impact,
              nodes: v.nodes.slice(0, 3).map((n) => n.target.join(" ")),
            }));
          });
          if (axe.length) {
            failures.push(`${file} [${vp.name}] axe: ` + JSON.stringify(axe));
          }
        }
        report(`ok ${file} [${vp.name}] scrollW=${info.scrollW}/${info.clientW} links=${htmlLinkCount[file]} reveal=${info.revealCount}`);
        await page.close();
      }
      await context.close();
    }

    /* Hash-переходы прототипа */
    const context = await browser.newContext({ viewport: { width: 1366, height: 900 }, reducedMotion: "reduce" });
    await context.route("https://fonts.**", (route) => route.abort());
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const active = () => page.locator(".screen.active").getAttribute("data-screen");

    await page.goto(fileUrl("prototype.html") + "#login", { waitUntil: "load" });
    await page.waitForTimeout(250);
    assert.equal(await active(), "login", "prototype #login opens login screen");
    assert.equal(await page.evaluate(() => location.hash), "", "hash consumed after #login");

    await page.goto(fileUrl("prototype.html") + "#catalog", { waitUntil: "load" });
    await page.waitForTimeout(250);
    assert.equal(await active(), "catalog", "prototype #catalog opens catalog screen");
    assert.equal(await page.evaluate(() => location.hash), "", "hash consumed after #catalog");

    // Пользователь уже вошёл: #login должен вести в личный кабинет
    await page.evaluate((KEY) => {
      const state = JSON.parse(localStorage.getItem(KEY));
      state.user = { name: "Анна", email: "demo@rainbow-bridge.ru", createdAt: new Date().toISOString() };
      state.screen = "catalog";
      localStorage.setItem(KEY, JSON.stringify(state));
    }, KEY);
    const page2 = await context.newPage();
    await page2.goto(fileUrl("prototype.html") + "#login", { waitUntil: "load" });
    await page2.waitForTimeout(250);
    assert.equal(await page2.locator(".screen.active").getAttribute("data-screen"), "cabinet", "#login with user opens cabinet");
    await page2.close();

    // Без пользователя #cabinet ведёт на вход
    await page.evaluate((KEY) => {
      const state = JSON.parse(localStorage.getItem(KEY));
      state.user = null;
      state.screen = "landing";
      localStorage.setItem(KEY, JSON.stringify(state));
    }, KEY);
    const page3 = await context.newPage();
    await page3.goto(fileUrl("prototype.html") + "#cabinet", { waitUntil: "load" });
    await page3.waitForTimeout(250);
    assert.equal(await page3.locator(".screen.active").getAttribute("data-screen"), "login", "#cabinet without user opens login");
    await page3.close();

    // Переход по ссылке с внутренней страницы в прототип
    const page4 = await context.newPage();
    await page4.goto(fileUrl("uslugi.html"), { waitUntil: "load" });
    const orderHref = await page4.locator('a[href="prototype.html#catalog"]').first().getAttribute("href");
    assert.equal(orderHref, "prototype.html#catalog");
    await page4.close();

    assert.equal(errors.length, 0, "prototype pageerror: " + errors.join(" | "));
    report("ok prototype hash links: #login, #catalog, #cabinet, logged-in #login -> cabinet");
    await context.close();

    /* Переходы по ссылкам между страницами и якоря */
    const navCtx = await browser.newContext({ viewport: { width: 1366, height: 900 }, reducedMotion: "reduce" });
    await navCtx.route("https://fonts.**", (route) => route.abort());
    const nav = await navCtx.newPage();
    await nav.goto(fileUrl("index.html"), { waitUntil: "load" });
    await nav.locator(".hero__actions a.btn--primary").click();
    await nav.waitForLoadState("load");
    assert.ok(nav.url().endsWith("/uslugi.html"), "hero CTA goes to uslugi.html: " + nav.url());
    await nav.locator('header .nav__links a[href="ceny.html"]').click();
    await nav.waitForLoadState("load");
    assert.ok(nav.url().endsWith("/ceny.html"), "header nav goes to ceny.html");
    await nav.locator('footer .footer__nav a[href="tovary.html"]').click();
    await nav.waitForLoadState("load");
    assert.ok(nav.url().endsWith("/tovary.html"), "footer nav goes to tovary.html");
    await nav.locator('header .nav__auth a[href="prototype.html#login"]').click();
    await nav.waitForLoadState("load");
    await nav.waitForTimeout(200);
    assert.equal(await nav.locator(".screen.active").getAttribute("data-screen"), "login", "header login link opens prototype login");
    await nav.goto(fileUrl("index.html"), { waitUntil: "load" });
    const firstCardTitle = nav.locator(".service-card h3").first();
    await firstCardTitle.scrollIntoViewIfNeeded();
    const titleBox = await firstCardTitle.boundingBox();
    await nav.mouse.click(titleBox.x + titleBox.width / 2, titleBox.y + titleBox.height / 2);
    await nav.waitForURL(/individualnaya-kremaciya\.html$/, { timeout: 5000 });
    assert.ok(nav.url().endsWith("/individualnaya-kremaciya.html"), "service card overlay navigates to detail page");
    await nav.goto(fileUrl("tovary.html") + "#slepok", { waitUntil: "load" });
    await nav.waitForTimeout(300);
    const anchorTop = await nav.evaluate(() => Math.round(document.getElementById("slepok").getBoundingClientRect().top));
    assert.ok(anchorTop >= 0 && anchorTop < 90, "hash #slepok scrolls to product, top=" + anchorTop);
    await navCtx.close();
    report("ok navigation: hero CTA, header/footer links, login link, service card overlay, #slepok anchor (top=" + anchorTop + ")");

    if (failures.length) {
      console.error("\nAXE VIOLATIONS:\n" + failures.join("\n"));
      process.exitCode = 1;
    } else {
      console.log("\nPASS: multi-page site — links/anchors, ids, accessibility, overflow (1366/768/360), fonts, nav state, prototype hash links.");
    }
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
