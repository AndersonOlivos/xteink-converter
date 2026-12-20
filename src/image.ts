export const devices = [
  { name: "X4", w: 480, h: 800, cross: true },
  { name: "X3", w: 528, h: 792, cross: true },
  { name: "X4 Pro", w: 480, h: 800, cross: false },
  { name: "X4 Classic", w: 480, h: 800, cross: false },
];
export const defaults = {
  zoom: 100,
  x: 0,
  y: 0,
  turn: 0,
  fit: false,
  black: false,
  brightness: 0,
  contrast: 0,
  gamma: 1,
  invert: false,
  method: 1,
  levels: 4,
};
export function frame(
  c: HTMLCanvasElement,
  img: HTMLImageElement | HTMLCanvasElement,
  p: typeof defaults,
) {
  const { width: w, height: h } = c,
    a = c.getContext("2d", { willReadFrequently: true })!;
  a.fillStyle = p.black ? "black" : "white";
  a.fillRect(0, 0, w, h);
  a.save();
  a.translate(w * (0.5 + p.x), h * (0.5 + p.y));
  a.rotate((p.turn * Math.PI) / 2);
  const { width: u, height: v } = img,
    s =
      ((p.fit ? Math.min : Math.max)(
        w / (p.turn % 2 ? v : u),
        h / (p.turn % 2 ? u : v),
      ) *
        p.zoom) /
      100;
  a.imageSmoothingQuality = "high";
  a.drawImage(img, (-u * s) / 2, (-v * s) / 2, u * s, v * s);
  a.restore();
}
const matrix = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export function processPixels(
  d: Uint8ClampedArray,
  w: number,
  p: typeof defaults,
) {
  const t = new Float32Array(d.length / 4),
    step = 255 / (p.levels - 1);
  for (let i = 0; i < t.length; i++) {
    let j = i * 4,
      g = (d[j] * 0.299 + d[j + 1] * 0.587 + d[j + 2] * 0.114) / 255;
    g =
      Math.min(
        1,
        Math.max(
          0,
          (g - 0.5) * (1 + p.contrast / 100) + 0.5 + p.brightness / 100,
        ),
      ) **
      (1 / p.gamma);
    t[i] = 255 * (p.invert ? 1 - g : g);
  }
  for (let i = 0; i < t.length; i++) {
    let x = i % w,
      y = Math.floor(i / w),
      g = t[i],
      q =
        step *
        Math.round(
          Math.min(
            p.levels - 1,
            Math.max(
              0,
              g / step +
                (p.method === 3
                  ? (matrix[(y % 4) * 4 + (x % 4)] - 7.5) / 16
                  : 0),
            ),
          ),
        );
    d.fill(q, i * 4, i * 4 + 3);
    let e = g - q;
    if (p.method === 1) {
      e /= 16;
      if (x < w - 1) {
        t[i + 1] += 7 * e;
        t[i + w + 1] += e;
      }
      if (x) t[i + w - 1] += 3 * e;
      t[i + w] += 5 * e;
    } else if (p.method === 2) {
      e /= 8;
      if (x < w - 1) {
        t[i + 1] += e;
        t[i + w + 1] += e;
      }
      if (x < w - 2) t[i + 2] += e;
      if (x) t[i + w - 1] += e;
      t[i + w] += e;
      t[i + 2 * w] += e;
    }
  }
}
export function bmp({ width: w, height: h, data }: ImageData) {
  const row = (3 * w + 3) & ~3,
    b = new ArrayBuffer(54 + row * h),
    v = new DataView(b),
    a = new Uint8Array(b);
  for (const [i, n] of [
    [0, 0x4d42],
    [26, 1],
    [28, 24],
  ])
    v.setUint16(i, n, true);
  for (const [i, n] of [
    [2, b.byteLength],
    [10, 54],
    [14, 40],
    [18, w],
    [22, h],
    [34, row * h],
  ])
    v.setUint32(i, n, true);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let i = (y * w + x) * 4,
        j = 54 + (h - y - 1) * row + x * 3;
      a[j] = data[i + 2];
      a[j + 1] = data[i + 1];
      a[j + 2] = data[i];
    }
  return b;
}
