import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
const b = await chromium.launch({ channel: "msedge" });
try {
  for (const width of [1440, 390]) {
    const p = await b.newPage({
      viewport: { width, height: 900 },
      deviceScaleFactor: 0.5,
    });
    p.setDefaultTimeout(6000);
    p.on("pageerror", console.error);
    await p.goto("http://127.0.0.1:5180/xteink-converter/");
    await p.waitForSelector("canvas:visible");
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: width + ".png", fullPage: true });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await p.locator("input[type=file]").setInputFiles(width + ".png");
    await p.waitForSelector("text=Mueve la imagen");
    await p.locator("aside select").first().selectOption("1");
    await p.locator("aside select").nth(1).selectOption("1");
    for (let i = 0; i < 4; i++)
      await p.locator("aside select").last().selectOption(String(i));
    for (const ext of ["BMP", "PNG"]) {
      const pending = p.waitForEvent("download");
      await p.getByText("Descargar " + ext).click();
      const data = await fs.readFile(await (await pending).path());
      assert.deepEqual(
        ext === "BMP"
          ? [data.readInt32LE(18), data.readInt32LE(22)]
          : [data.readInt32BE(16), data.readInt32BE(20)],
        [528, 792],
      );
    }
    assert.equal(await p.locator('a[href="https://ko-fi.com/anderolivos"]').count(),2)
await p.locator("nav select").selectOption("en");
    await p.getByLabel("Toggle theme").click();
    await p.getByRole("button",{name:"Installation guide"}).click();
    await p.waitForSelector("dialog[open]");
    console.log(width, "OK");
  }
} finally {
  await b.close();
}

