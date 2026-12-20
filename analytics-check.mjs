import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
const b = await chromium.launch({ channel: "msedge" });
try {
  for (const host of ["http://127.0.0.1:5180", "https://anderolivos.es"]) {
    const p = await b.newPage();
    p.setDefaultTimeout(5000);
    let scripts = 0;
    const unknown = [];
    const root = host + "/xteink-converter/";
    await p.route("**/*", (r) => {
      const url = r.request().url();
      if (url === "https://cloud.umami.is/script.js") {
        scripts++;
        return r.fulfill({
          contentType: "application/javascript",
          body: "window.sent=[];window.umami={track:o=>window.sent.push(o)}",
        });
      }
      if (url.startsWith(root)) {
        const file = new URL(url).pathname.slice("/xteink-converter/".length);
        return r.fulfill({ path: "dist/" + file + (!file || file.endsWith("/") ? "index.html" : "") });
      }
      unknown.push(url);
      return r.abort();
    });
    await p.clock.setFixedTime(new Date("2026-08-31T12:00:00Z"));
    await p.goto(root + "?private=secret");
    const bar = p.locator("#consent");
    const box = p.locator("#privacy input");
    await bar.waitFor();
    assert.equal(scripts, 0);
    if (host.startsWith("http:")) {
      const titles = new Set();
      for (const width of [390, 1440]) {
        await p.setViewportSize({ width, height: 844 });
        for (const lang of await p
          .locator("nav option")
          .evaluateAll((nodes) => nodes.map((n) => n.value))) {
          await p.locator("nav select").selectOption(lang);
          await p.waitForSelector('html[lang="' + lang + '"]');
          titles.add(await bar.locator("strong").innerText());
          assert(await bar.evaluate((el) => el.scrollWidth <= el.clientWidth));
          const sizes = await p
            .locator(".decisions button")
            .evaluateAll((ns) =>
              ns.map((n) => [n.offsetWidth, n.offsetHeight]),
            );
          assert.deepEqual(sizes[0], sizes[1]);
        }
      }
      assert.equal(titles.size, 10);
    }
    await p.locator(".decisions button").first().click();
    await p.reload();
    await p.waitForSelector("article canvas:visible");
    assert.equal(await bar.count(), 0);
    assert.equal(scripts, 0);
    await p.locator("footer>div>.policyLink").click();
    assert(!(await box.isChecked()));
    await box.check();
    await p.keyboard.press("Escape");
    await p.reload();
    await p.waitForSelector("article canvas:visible");
    assert.equal(await bar.count(), 0);
    if (host.startsWith("http:")) {
      assert.equal(scripts, 0);
      await p.clock.setFixedTime(new Date("2027-02-28T11:59:59Z"));
      await p.reload();
      await p.waitForSelector("article canvas:visible");
      assert.equal(await bar.count(), 0);
      await p.clock.setFixedTime(new Date("2027-02-28T12:00:00Z"));
      await p.reload();
      await bar.waitFor();
      await p.locator(".decisions button").last().click();
      assert.equal(scripts, 0);
      console.log("10 languages, two widths, both choices and expiry OK");
      continue;
    }
    await p.waitForFunction(() => window.sent?.length === 1);

    await p.locator("input[type=file]").setInputFiles({
      name: "secret.png",
      mimeType: "image/png",
      buffer: await fs.readFile("public/preview.png"),
    });
    await p.waitForFunction(() =>
      window.sent.some((o) => o.name === "image_import"),
    );
    await p.locator("aside select").first().selectOption("1");
    await p.locator("nav select").selectOption("en");
    await p.getByText("Download BMP", { exact: true }).click();
    const sent = await p.evaluate(() => window.sent);
    assert(!JSON.stringify(sent).includes("secret"));
    assert(
      sent.every((o) => o.website && o.website === sent[0].website),
    );
    assert(sent.some((o) => o.name === "download_bmp"));
    assert(sent.some((o) => o.name === "device_selected"));
    await p.locator("footer>div>.policyLink").click();
    await box.uncheck();
    await p.keyboard.press("Escape");
    await p.locator("nav select").selectOption("es");
    assert.equal(await p.evaluate(() => window.sent.length), sent.length);
    assert.deepEqual(unknown, []);
    assert.equal(scripts, 2);
    console.log(
      "OK",
      sent.map((x) => x.name || x.url),
    );
  }
} finally {
  await b.close();
}

