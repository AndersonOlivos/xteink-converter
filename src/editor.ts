import { bmp, defaults, frame, processPixels } from "./image";
import { zipSync } from "fflate";
export async function decode(f: File) {
  if (!/^image\/(png|jpeg|webp)$/.test(f.type)) throw Error(f.name);
  const img = new Image(),
    url = URL.createObjectURL(f);
  try {
    img.src = url;
    await img.decode();
    return img;
  } finally {
    URL.revokeObjectURL(url);
  }
}
// Stretch the central 96% and gently steer midtones toward middle grey.
export function tones(data: Uint8ClampedArray) {
  const bins = new Uint32Array(256);
  for (let i = 0; i < data.length; i += 4)
    bins[
      Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2])
    ]++;
  function percentile(f: number) {
    let n = (data.length / 4) * f;
    for (let i = 0; i < 256; i++) {
      n -= bins[i];
      if (n <= 0) return i / 255;
    }
    return 1;
  }
  const low = percentile(0.02),
    high = percentile(0.98),
    mid = percentile(0.5);
  const scale = Math.min(2, 1 / Math.max(0.01, high - low));
  const brightness = Math.round(
    100 * Math.max(-0.25, Math.min(0.25, (0.5 - (low + high) / 2) * scale)),
  );
  const median = Math.min(
    0.99,
    Math.max(0.01, (mid - 0.5) * scale + 0.5 + brightness / 100),
  );
  return {
    brightness,
    contrast: Math.round((scale - 1) * 100),
    gamma:
      Math.round(
        10 * Math.max(0.7, Math.min(1.6, Math.log(median) / Math.log(0.5))),
      ) / 10,
  };
}
export async function batch(
  files: File[],
  w: number,
  h: number,
  p: typeof defaults,
  auto: boolean,
  png: boolean,
  progress: (n: number) => void,
) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  const entries: Record<string, Uint8Array> = {};
  for (const [i, file] of files.entries()) {
    progress(i + 1);
    const img = await decode(file);
    frame(canvas, img, p);
    const pixels = ctx.getImageData(0, 0, w, h);
    processPixels(pixels.data, w, auto ? { ...p, ...tones(pixels.data) } : p);
    const name =
      String(i + 1).padStart(3, "0") +
      "-" +
      file.name
        .replace(/\.[^.]*$/, "")
        .replace(/[^\p{L}\p{N} _-]/gu, "_")
        .slice(0, 80);
    if (png) {
      ctx.putImageData(pixels, 0, 0);
      const blob = await new Promise<Blob>((resolve, reject) =>
        canvas.toBlob((b) => (b ? resolve(b) : reject())),
      );
      entries[name + ".png"] = new Uint8Array(await blob.arrayBuffer());
    } else entries[name + ".bmp"] = new Uint8Array(bmp(pixels));
  }
  return new Blob([new Uint8Array(zipSync(entries, { level: 0 }))], {
    type: "application/zip",
  });
}
