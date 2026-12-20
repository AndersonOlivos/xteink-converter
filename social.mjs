import { chromium } from "playwright";
const browser = await chromium.launch({ channel: "msedge" });
try {
  const p = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await p.goto("http://127.0.0.1:5180/xteink-converter/en/");
  await p.waitForSelector("canvas:visible");
  await p.addStyleTag({
    content: `header,aside,footer,#guide,article>*:not(.reader){display:none!important}
main{display:flex;margin:0;padding:0;height:630px;align-items:center;justify-content:center;gap:100px}
main:before{content:'Xteink\\A Converter';white-space:pre;font-size:98px;font-weight:720;line-height:1;letter-spacing:-6px}
article{width:420px;height:560px}.reader{height:410px}`,
  });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: "public/preview.png" });
} finally {
  await browser.close();
}
