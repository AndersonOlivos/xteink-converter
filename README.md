# Xteink Converter

[Open the converter](https://anderolivos.es/xteink-converter/en/) · [X3 wallpaper converter](https://anderolivos.es/xteink-converter/en/x3/) · [X4 wallpaper converter](https://anderolivos.es/xteink-converter/en/x4/) · [CrossPoint setup](https://anderolivos.es/xteink-converter/en/crosspoint/#guide)

Turn a photo or illustration into an e-ink sleep screen. Crop it to your reader, compare four dithering methods and download an uncompressed BMP. The browser processes your images locally. No account or image upload is required.

![Xteink Converter with a dithered mountain landscape](public/preview.png)

## Make a wallpaper

1. Select your Xteink model and firmware. Drop a JPEG, PNG or WebP file into the editor.
2. Choose **Fill** to cover the screen or **Fit** to keep the whole picture. Drag the preview or focus it and use the arrow keys to reposition the image.
3. Start with **Auto** for portraits. Compare Floyd-Steinberg, Atkinson, ordered Bayer and no dithering. Try two tones for line art or four for photos.
4. Save the BMP for your reader or a PNG for sharing. Select multiple images to download a ZIP. Batch mode shares framing settings and computes automatic tones separately for each image.

## Device profiles

| Reader | Portrait pixels | Firmware presets | Resolution source |
| --- | --- | --- | --- |
| X3 | 528 × 792 | Stock, CrossPoint | CrossPoint guide |
| X4 | 480 × 800 | Stock, CrossPoint | CrossPoint guide |
| X4 Pro | 480 × 800 | Stock | Community estimate |
| X4 Classic (V2) | 480 × 800 | Stock | Community estimate |

For CrossPoint, place `sleep.bmp` in the microSD root or multiple BMPs in `/.sleep/`. Select **Settings → Display → Sleep Screen → Custom**. Unzip batch downloads first. For stock firmware, see the installation guide in the editor.

The [CrossPoint user guide](https://github.com/crosspoint-reader/crosspoint-reader/blob/develop/USER_GUIDE.md) documents the X3 and X4 dimensions. The [Pro](https://www.xteink.com/products/xteink-x4-pro-pocket-ereader) and [Classic](https://www.xteink.com/products/xteink-x4-classic-pocket-ereader) profiles follow [community reports](https://epubtoxtc.com/blog/xteink-wallpaper-sleep-screen.html). Physical output depends on the panel and firmware. Hardware testing is still needed. PXC and transparent sleep overlays are outside this release.

## Local development

Use Node.js 22 LTS and npm. The app is served under `/xteink-converter/`.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. To test the static production build, run these commands in order.

```sh
npm test
npm run build
npm run preview
```

Visit [the local preview](http://127.0.0.1:5180/xteink-converter/). For the browser suite, copy .env.example to .env.local before building if you have no local configuration. In another terminal, with Microsoft Edge installed, run the browser checks against that preview.

```sh
node check.mjs
node editor-check.mjs
node languages.mjs
node analytics-check.mjs
```

The tests cover device dimensions, BMP headers, row padding and orientation, grayscale, dithering, auto adjustments, downloads, ZIP contents, localization and consent. The analytics test intercepts tracker traffic with a local stub. Very large batches may exceed browser memory.

## How it works

- **React and TypeScript** manage editing state, accessible controls and the device preview. Tailwind CSS and local Inter fonts provide the interface.
- **src/image.ts** draws at native resolution on Canvas, applies luminance, contrast, brightness and gamma, then quantizes to two or four gray levels. BMP export writes a 14-byte file header, a 40-byte DIB header and bottom-up 24-bit BGR rows aligned to four bytes.
- **src/editor.ts** handles decoding, histogram adjustments and ZIP creation with fflate.
- **src/pages.ts and vite.config.js** generate seven static entry points per language, alternate links, structured data and a sitemap. The editor runs in the browser.
- **src/choice.ts and src/analytics.ts** control optional analytics. The hosted app remembers consent or refusal for six months. Umami runs only on the production origin after opt-in. Events exclude photos and filenames.

## Running your own copy

Set `SITE_URL` to your own origin and review the base path, sharing URLs, legal text and contact details before publishing. The public source omits the production environment file, site verification files and hosting credentials. Optional settings are `VITE_KOFI_HANDLE` and `VITE_UMAMI_ID`. Review the production hostname guard before connecting your own analytics. Keep secrets out of all Vite client variables.

## Feedback

When reporting a display issue, include your model, firmware version, export format and a reproducible example you have permission to share.

An independent project by [Anderson Olivos](https://anderolivos.es/en). Unaffiliated with Xteink and CrossPoint. [Support development on Ko-fi](https://ko-fi.com/anderolivos).

