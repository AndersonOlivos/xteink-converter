import test from "node:test";
import assert from "node:assert/strict";
import { devices, bmp, defaults, processPixels } from "./src/image";
test("profiles", () =>
  assert.deepEqual(
    devices.map((x) => [x.name, x.w, x.h, x.cross]),
    [
      ["X4", 480, 800, true],
      ["X3", 528, 792, true],
      ["X4 Pro", 480, 800, false],
      ["X4 Classic", 480, 800, false],
    ],
  ));
for (const { w, h, name } of devices)
  test(name, () => {
    const b = bmp({
        width: w,
        height: h,
        data: new Uint8ClampedArray(w * h * 4),
      } as ImageData),
      v = new DataView(b);
    assert.equal(b.byteLength, 54 + 3 * w * h);
    assert.deepEqual(
      [2, 10, 14, 18, 22, 30, 34].map((i) => v.getUint32(i, true)),
      [b.byteLength, 54, 40, w, h, 0, w * h * 3],
    );
    assert.deepEqual(
      [0, 26, 28].map((i) => v.getUint16(i, true)),
      [0x4d42, 1, 24],
    );
  });
test("BGR bottom up, padding", () =>
  assert.deepEqual(
    [
      ...new Uint8Array(
        bmp({
          width: 1,
          height: 2,
          data: Uint8ClampedArray.of(1, 2, 3, 255, 4, 5, 6, 255),
        } as ImageData),
        54,
      ),
    ],
    [6, 5, 4, 0, 3, 2, 1, 0],
  ));
test("grayscale", () => {
  let d = Uint8ClampedArray.of(255, 0, 0, 255, 0, 255, 0, 255, 0, 0, 255, 255);
  processPixels(d, 3, { ...defaults, method: 0 });
  assert.deepEqual([...d], [85, 85, 85, 255, 170, 170, 170, 255, 0, 0, 0, 255]);
});
test("distinct deterministic binary dithering", () => {
  function render(method: number) {
    let d = new Uint8ClampedArray(256).fill(110);
    processPixels(d, 8, { ...defaults, method, levels: 2 });
    return [...d.filter((_, i) => i % 4 === 0)]
      .map((x) => {
        assert(x === 0 || x === 255);
        return x / 255;
      })
      .join("");
  }
  const results = [0, 1, 2, 3].map(render);
  assert.equal(new Set(results).size, 4);
  assert.equal(results[0], "0".repeat(64));
  assert.deepEqual(results, [0, 1, 2, 3].map(render));
  assert.equal(results[3].slice(0, 4), "0001");
});

import { languages, translations } from "./src/lang";
import { page, route, path, topics } from "./src/pages";
test("localized metadata and navigation", () => {
  for (const lang of languages) {
    assert.equal(translations[lang].length, 49, lang);
    for (const [topic] of topics.entries()) {
      assert.deepEqual(route(path(lang, topic)), { lang, topic });
      const { head, content } = page(lang, topic, "https://example.org");
      assert.equal(head.match(/hreflang=/g)?.length, languages.length + 1);
      assert(!/undefined/.test(head + content));
    }
  }
});
import { tones } from "./src/editor";
test("auto raises dark midtones, lowers bright ones and stretches narrow ranges", () => {
  const pixels = (v: number) => new Uint8ClampedArray(400).fill(v);
  assert(tones(pixels(38)).brightness > 0);
  assert(tones(pixels(210)).brightness < 0);
  const d = pixels(80);
  d.fill(155, 200);
  assert(tones(d).contrast > 0);
  assert.equal(tones(pixels(128)).gamma, 1);
});
