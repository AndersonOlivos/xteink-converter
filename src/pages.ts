import { translations, languages, names, type Lang } from "./lang";
import { devices } from "./image";
export const base="/xteink-converter/"
export const topics = [
  "",
  "x4",
  "x3",
  "x4-pro",
  "x4-classic",
  "crosspoint",
  "dithering",
];
export const path = (lang: Lang, i: number) =>
  base + lang + "/" + (i ? topics[i] + "/" : "");
export function route(url: string) {
  const [, code, slug = ""] = url.slice(base.length-1).split("/");
  return {
    lang: languages.find((l) => l === code) ?? "es",
    topic: Math.max(0, topics.indexOf(slug)),
  };
}
export function page(lang: Lang, i: number, origin: string) {
  const t = translations[lang],
    d = devices[i - 1],
    dir = ["ar", "ur"].includes(lang) ? "rtl" : "ltr";
  const title =
    i === 6
      ? t[44]
      : t[38] +
        (d
          ? " " + d.name + " · " + d.w + " × " + d.h
          : i === 5
            ? " · CrossPoint"
            : "");
  const lead =
    i === 6 ? t[45] : i === 5 ? t[29] : d ? title + " px. " + t[46] : t[39];
  const url = origin + path(lang, i);
  const alt = languages
    .map(
      (l) =>
        '<link rel="alternate" hreflang="' +
        l +
        '" href="' +
        origin +
        path(l, i) +
        '">',
    )
    .join("");
  const schema = {
    "@context": "https://schema.org",
    "@type": i ? "WebPage" : "WebApplication",
    name: title,
    inLanguage: lang,
    url,
    description: lead,
    ...(i
      ? {}
      : {
          applicationCategory: "MultimediaApplication",
          operatingSystem: "Web",
          isAccessibleForFree: true,
        }),
  };
  const head = `<title>${title} | Xteink Converter</title><meta name="description" content="${lead}"><link rel="canonical" href="${url}">${alt}<link rel="alternate" hreflang="x-default" href="${origin + path("en", i)}"><meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${lead}"><meta property="og:image" content="${origin}${base}preview.png"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(schema)}</script>`;
  const guide = d
    ? `<h3>${t[0]} · ${t[41]}</h3><p>${i >= 3 ? t[37] : ""} ${t[i === 3 ? 30 : 31]}</p>${d.cross ? "<h3>CrossPoint</h3><p>" + t[29] + "</p>" : ""}`
    : i === 5
      ? "<p>X3 · 528 × 792 px<br>X4 · 480 × 800 px</p>"
      : i === 6
        ? "<p>" + t[46] + "</p>"
        : "<h3>" + t[5] + "</h3><p>" + t[46] + "</p>";
  const content = `<h1>${title}</h1><p>${lead}</p>${guide}<p>${t[36]}</p><h3>${t[0]}</h3><div>${["Xteink Converter", ...devices.map((d) => "Xteink " + d.name), "CrossPoint", t[44]].map((name, n) => (n === i ? "" : '<a href="' + path(lang, n) + '#guide">' + name + "</a>")).join("")}</div><h3>${t[47]}</h3><p>${t[20]} ${t[21]}</p><details><summary>${t[48]}</summary><div>${languages.map((l) => '<a lang="' + l + '" href="' + path(l, i) + '#guide">' + names[l] + "</a>").join("")}</div></details>`;
  return { head, content, dir };
}
