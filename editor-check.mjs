import { chromium } from "playwright";
import { unzipSync } from "fflate";
import fs from "node:fs/promises";
import assert from "node:assert/strict";
const b = await chromium.launch({ channel: "msedge" });
try {
  for (const width of [1440, 390]) {
    const p = await b.newPage({
      viewport: { width, height: 900 },
      deviceScaleFactor: 0.5,
    });
    p.setDefaultTimeout(5000);
    p.on("pageerror", console.error);
    await p.goto("http://127.0.0.1:5180/xteink-converter/es/");
    await p.waitForSelector("article canvas:visible");
    await p
      .locator("input[type=file]")
      .setInputFiles(["public/preview.png", "public/preview.png"]);
    await p.waitForSelector(".batch");
    await p.getByText("Automático", { exact: true }).click();
    await p.getByText("Comparar", { exact: true }).click();
    assert.equal(await p.locator("dialog[open] canvas").count(), 4);
    await p
      .locator("dialog[open] button")
      .filter({ hasText: "Atkinson" })
      .click();
    await p.locator(".batch select").selectOption("1");
    await p.waitForFunction(() =>
      document.querySelector(".batch label").textContent.includes("2/2"),
    );
    for (const ext of ["BMP", "PNG"]) {
      const dl = p.waitForEvent("download");
      await p.getByText(ext + " ZIP", { exact: true }).click();
      const zip = unzipSync(await fs.readFile(await (await dl).path()));
      assert.equal(Object.keys(zip).length, 2);
      for (const bytes of Object.values(zip)) {
        const data = Buffer.from(bytes);
        assert.deepEqual(
          ext === "BMP"
            ? [data.readInt32LE(18), data.readInt32LE(22)]
            : [data.readInt32BE(16), data.readInt32BE(20)],
          [480, 800],
        );
      }
    }
    await p.locator("#guide a").filter({ hasText: "CrossPoint" }).click();
    await p.waitForFunction(
      () =>
        document
          .querySelector("#guide h1")
          .textContent.includes("CrossPoint") &&
        document.querySelector("#guide").getBoundingClientRect().top < 100,
    );
    assert((await p.locator("#guide h1").boundingBox()).y > 60);
    assert.equal((await p.locator("header").boundingBox()).y, 0);
    await p.locator('footer a[href="#root"]').click();
    assert.equal(await p.locator(".batch option").count(), 2);
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    console.log(width, "ok");
  }
} finally {
  await b.close();
}
