import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
const b = await chromium.launch({ channel: "msedge" });
try {
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("request", (r) => {
    if (
      /^https?:/.test(r.url()) &&
      !r.url().startsWith("http://127.0.0.1:5180/xteink-converter/")
    )
      errors.push(r.url());
  });
  p.setDefaultTimeout(5000);
  const origin = "http://127.0.0.1:5180/xteink-converter";
  await p.goto(origin + "/es/x3/");
  await p.waitForSelector("canvas:visible");
  const langs = await p
    .locator("nav option")
    .evaluateAll((ns) => ns.map((n) => n.value));
  assert.equal(langs.length, 10);
  for (const l of langs) {
    await p.locator("nav select").selectOption(l);
    await p.waitForSelector('html[lang="' + l + '"]');
    assert.equal(
      await p.locator("canvas:visible").getAttribute("width"),
      "528",
    );
    assert.equal(await p.locator("link[hreflang]").count(), 11);
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      l,
    );
    for (const slug of [
      "",
      "x3/",
      "x4/",
      "x4-pro/",
      "x4-classic/",
      "crosspoint/",
      "dithering/",
    ]) {
      const html = await fs.readFile(
        "dist/" + l + "/" + slug + "index.html",
        "utf8",
      );
      assert(
        html.includes('href="' + "https://anderolivos.es/xteink-converter/" + l + "/" + slug + '"') &&
          html.includes("<h1>") &&
          !html.includes("undefined"),
        l + slug,
      );
    }
  }
  await p.goto(origin + "/ar/crosspoint/");
  await p.waitForSelector("canvas:visible");
  assert.equal(await p.locator("aside select").nth(1).inputValue(), "1");
  assert.deepEqual(errors, []);
  console.log("10 locales, 70 static pages, no external requests");
} finally {
  await b.close();
}
