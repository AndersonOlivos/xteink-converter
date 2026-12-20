import { Legal } from "./legal";
import { track, view, methodEvent } from "./analytics";
import { Privacy } from "./privacy";
import { batch, decode, tones } from "./editor";
import { extra } from "./extra";
import { createPortal } from "react-dom";
import React, { useState, useRef, useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  BookOpen,
  Moon,
  Sun,
  Upload,
  Smartphone,
  Crop,
  SlidersHorizontal,
  RotateCcw,
  RotateCw,
  Download,
  LockKeyhole,
  Grid3x3,
  Maximize,
  Minimize,
  X,
  Move,
} from "lucide-react";
import "@fontsource-variable/inter";
import "./style.css";
import { translations, names, languages, type Lang } from "./lang";
import { route, page, path } from "./pages";
const initial = route(location.pathname);
const handle = import.meta.env.VITE_KOFI_HANDLE || "";
const support = /^[a-z0-9_]{2,40}$/i.test(handle)
  ? "https://ko-fi.com/" + handle
  : null;
import { bmp, devices, defaults, frame, processPixels } from "./image";
import { landscape } from "./sample";
const sample = landscape();
function App() {
  const [lang, L] = useState<Lang>(initial.lang),
    t = translations[lang],
    u = extra(lang),
    [files, F] = useState<File[]>([]),
    [index, J] = useState(0),
    [auto, Auto] = useState(false),
    [progress, Progress] = useState(0),
    [failed, Fail] = useState(""),
    [topic, Topic] = useState(initial.topic),
    compare = useRef<HTMLDialogElement>(null),
    [dark, D] = useState(false),
    [id, I] = useState(
      initial.topic >= 1 && initial.topic <= 4 ? initial.topic - 1 : 0,
    ),
    [cross, C] = useState(initial.topic === 5),
    [saved, S] = useState(false),
    [p, P] = useState(defaults),
    [orig, O] = useState(false),
    [img, A] = useState<HTMLImageElement | HTMLCanvasElement>(sample),
    [err, E] = useState(0),
    [over, B] = useState(false);
  const { name, w, h } = devices[id],
    out = useRef<HTMLCanvasElement>(null),
    raw = useRef<HTMLCanvasElement>(null),
    file = useRef<HTMLInputElement>(null),
    dialog = useRef<HTMLDialogElement>(null),
    ticket = useRef(0);
  const set = (q: Partial<typeof p>) => P((old) => ({ ...old, ...q }));
  useLayoutEffect(() => {
    const origin = new URL(
      document.querySelector<HTMLLinkElement>("link[rel=canonical]")!.href,
    ).origin;
    const data = page(lang, topic, origin);
    document.documentElement.lang = lang;
    document.documentElement.dir = data.dir;
    document.documentElement.classList.toggle("darkmode", dark);
    const guide = document.getElementById("guide")!;
    if (guide.innerHTML !== data.content) guide.innerHTML = data.content;
    const meta = new DOMParser().parseFromString(
      "<head>" + data.head + "</head>",
      "text/html",
    );
    document.head
      .querySelectorAll(
        'title,meta[name=description],meta[property],meta[name="twitter:card"],link[rel=canonical],link[rel=alternate],script[type="application/ld+json"]',
      )
      .forEach((el) => el.remove());
    document.head.append(...Array.from(meta.head.children));
    view();
  }, [lang, dark, topic]);
  React.useEffect(() => {
    function sync() {
      const r = route(location.pathname);
      Topic(r.topic);
      L(r.lang);
      if (location.hash === "#guide")
        requestAnimationFrame(() =>
          document.getElementById("guide")?.scrollIntoView(),
        );
    }
    function follow(e: MouseEvent) {
      const a = (e.target as Element).closest("a");
      if (
        a?.dataset.model !== undefined &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.shiftKey &&
        !e.altKey &&
        e.button === 0
      ) {
        I(Number(a.dataset.model));
        C(false);
        document
          .querySelector<HTMLElement>(".reader")
          ?.focus({ preventScroll: true });
        return;
      }
      if (
        !a ||
        a.origin !== location.origin ||
        a.hash !== "#guide" ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        e.altKey ||
        e.button !== 0
      )
        return;
      e.preventDefault();
      dialog.current?.close();
      history.pushState(null, "", a.href);
      sync();
    }
    document.addEventListener("click", follow);
    window.addEventListener("popstate", sync);
    sync();
    return () => {
      document.removeEventListener("click", follow);
      window.removeEventListener("popstate", sync);
    };
  }, []);
  useLayoutEffect(() => {
    frame(raw.current!, img, p);
    const pixels = raw.current!.getContext("2d")!.getImageData(0, 0, w, h);
    if (auto) {
      const q = tones(pixels.data);
      if (
        q.brightness !== p.brightness ||
        q.contrast !== p.contrast ||
        q.gamma !== p.gamma
      )
        set(q);
      processPixels(pixels.data, w, { ...p, ...q });
    } else processPixels(pixels.data, w, p);
    out.current!.getContext("2d")!.putImageData(pixels, 0, 0);
  }, [w, h, p, img, auto]);
  async function load(list: File[], i = 0, reset = true) {
    if (!list.length || progress) return;
    const n = ++ticket.current;
    try {
      const img = await decode(list[i]);
      if (n !== ticket.current) return;
      A(img);
      F(list);
      J(i);
      E(0);
      Fail("");
      if (reset) {
        track(list.length > 1 ? "batch_import" : "image_import");
        P(defaults);
        Auto(false);
        O(false);
      }
    } catch {
      if (n === ticket.current) {
        E(25);
        Fail(list[i].name);
      }
    }
  }
  function showCompare() {
    const modal = compare.current!;
    modal.querySelectorAll("canvas").forEach((canvas, method) => {
      const pixels = raw.current!.getContext("2d")!.getImageData(0, 0, w, h);
      processPixels(pixels.data, w, { ...p, method });
      canvas.getContext("2d")!.putImageData(pixels, 0, 0);
    });
    modal.showModal();
  }
  async function archive(png: boolean) {
    E(0);
    Fail("");
    let current = 0;
    try {
      const blob = await batch(files, w, h, p, auto, png, (n) => {
        current = n;
        Progress(n);
      });
      download(blob, "Xteink-" + name + ".zip");
    } catch {
      E(35);
      Fail(files[current - 1]?.name || "");
    } finally {
      Progress(0);
    }
  }
  function download(blob: Blob | null, filename: string) {
    if (!blob) return E(35);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    S(true);
    track(
      filename.endsWith(".zip")
        ? "download_zip"
        : filename.endsWith(".png")
          ? "download_png"
          : "download_bmp",
      name,
    );
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  }
  function save(png = false) {
    const single = (blob: Blob | null) =>
      download(blob, "sleep." + (png ? "png" : "bmp"));
    const c = out.current!;
    try {
      if (png) c.toBlob(single);
      else
        single(
          new Blob([bmp(c.getContext("2d")!.getImageData(0, 0, w, h))], {
            type: "image/bmp",
          }),
        );
    } catch {
      E(35);
    }
  }
  function slider(
    key: "brightness" | "contrast" | "gamma" | "zoom",
    label: string,
    min = -100,
    max = 100,
    step = 1,
  ) {
    return (
      <label className="block my-4">
        {label}
        <output>
          {p[key]}
          {key === "zoom" ? "%" : ""}
        </output>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={p[key]}
          style={{
            background:
              "linear-gradient(to right,var(--ink) " +
              (100 * (p[key] - min)) / (max - min) +
              "%,var(--line) 0)",
          }}
          onChange={(e) => {
            if (key !== "zoom") Auto(false);
            set({ [key]: +e.target.value });
            O(false);
          }}
        />
      </label>
    );
  }
  const move = (x: number, y: number) =>
    P((o) => ({
      ...o,
      x: Math.max(-0.49, Math.min(0.49, o.x + x)),
      y: Math.max(-0.49, Math.min(0.49, o.y + y)),
    }));
  const last = useRef([0, 0]);
  return (
    <div
      className={dark ? "app darkmode" : "app"}
      onDragOver={(e) => {
        e.preventDefault();
        B(true);
      }}
      onDrop={(e) => {
        e.preventDefault();
        B(false);
        load(Array.from(e.dataTransfer.files));
      }}
      onDragLeave={(e) => {
        if (!e.relatedTarget) B(false);
      }}
    >
      <header>
        <nav>
          <img width="34" src={import.meta.env.BASE_URL + "mark.svg"} alt="" />
          <div className="brand" dir="ltr">
            Xteink <span>Converter</span>
          </div>
          <button onClick={() => dialog.current?.showModal()} aria-label={t[0]}>
            <BookOpen />
            <span className="hidden sm:inline">{t[0]}</span>
          </button>
          <select
            aria-label={t[48]}
            value={lang}
            onChange={(e) => {
              const l = e.target.value as Lang;
              history.replaceState(null, "", path(l, topic) + location.hash);
              L(l);
              track("language_selected", l);
            }}
          >
            {languages.map((l) => (
              <option key={l} value={l}>
                {names[l]}
              </option>
            ))}
          </select>
          <button aria-label={t[23]} onClick={() => D(!dark)}>
            {dark ? <Sun /> : <Moon />}
          </button>
        </nav>
      </header>
      <main>
        <aside>
          <input
            hidden
            type="file"
            multiple
            accept="image/png,image/jpeg,image/webp"
            ref={file}
            onChange={(e) => {
              load(Array.from(e.target.files || []));
              e.target.value = "";
            }}
          />
          <button
            className={"upload " + (over ? "active" : "")}
            onClick={() => file.current?.click()}
          >
            <Upload size={23} />
            <div>
              {t[1]} <span>{t[2]}</span>
            </div>
            <small>JPG · PNG · WebP</small>
            <small>{u[8]}</small>
          </button>
          {files.length > 1 && (
            <div className="batch">
              <label>
                {u[2]} · {index + 1}/{files.length}
                <select
                  value={index}
                  disabled={!!progress}
                  onChange={(e) => load(files, +e.target.value, false)}
                >
                  {files.map((f, i) => (
                    <option value={i} key={i}>
                      {i + 1}. {f.name}
                    </option>
                  ))}
                </select>
              </label>
              <small>{u[3]}</small>
              <button
                className="bordered"
                aria-label={t[26] + " · " + files[index].name}
                disabled={!!progress}
                onClick={() => {
                  const rest = files.filter((_, i) => i !== index);
                  load(rest, Math.min(index, rest.length - 1), false);
                }}
              >
                <X />
                {files[index].name}
              </button>
            </div>
          )}
          {err > 0 && (
            <p role="alert">
              {t[err]} {failed}
            </p>
          )}
          <section>
            <h2>
              <Smartphone />
              {t[3]}
            </h2>
            <label>
              {t[4]}
              <select
                value={id}
                onChange={(e) => {
                  I(+e.target.value);
                  track("device_selected", devices[+e.target.value].name);
                  C(false);
                }}
              >
                {devices.map((d, i) => (
                  <option key={i} value={i}>
                    Xteink {d.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t[41]}
              <select
                disabled={!devices[id].cross}
                value={+cross}
                onChange={(e) => {
                  C(!!+e.target.value);
                  track(
                    "firmware_selected",
                    +e.target.value ? "CrossPoint" : "stock",
                  );
                }}
              >
                <option value="0">{t[10]}</option>
                {devices[id].cross && <option value="1">CrossPoint</option>}
              </select>
            </label>
            {id >= 2 && <small>{t[37]}</small>}
          </section>
          <section>
            <h2>
              <Crop />
              {t[5]}
            </h2>
            <div className="seg">
              {[false, true].map((v, i) => (
                <button
                  key={i}
                  aria-pressed={p.fit === v}
                  onClick={() => set({ fit: v, x: 0, y: 0, zoom: 100 })}
                >
                  {i ? <Minimize /> : <Maximize />}
                  {t[6 + i]}
                </button>
              ))}
            </div>
            {slider("zoom", t[42], 25, 300)}
            <div className="flex items-center gap-2">
              <button
                className="bordered mr-auto"
                onClick={() => set({ turn: p.turn + 1, x: 0, y: 0 })}
              >
                <RotateCw />
                {t[8]}
              </button>
              {t[9]}
              {[false, true].map((v, i) => (
                <button
                  key={i}
                  aria-label={t[33 - i]}
                  className="swatch"
                  aria-pressed={p.black === v}
                  style={{ background: v ? "black" : "white" }}
                  onClick={() => set({ black: v })}
                />
              ))}
            </div>
          </section>
        </aside>
        <article>
          <div className="seg">
            {[true, false].map((v, i) => (
              <button key={i} aria-pressed={orig === v} onClick={() => O(v)}>
                {t[10 + i]}
              </button>
            ))}
          </div>
          <div
            className="reader"
            style={{ aspectRatio: w + "/" + h }}
            tabIndex={0}
            role="group"
            aria-label={t[24]}
            title={t[24]}
            onKeyDown={(e) => {
              if (e.key.startsWith("Arrow")) {
                e.preventDefault();
                move(
                  e.key === "ArrowLeft"
                    ? -0.02
                    : e.key === "ArrowRight"
                      ? 0.02
                      : 0,
                  e.key === "ArrowUp"
                    ? -0.02
                    : e.key === "ArrowDown"
                      ? 0.02
                      : 0,
                );
              }
            }}
            onPointerDown={(e) => {
              last.current = [e.clientX, e.clientY];
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              let a = e.currentTarget;
              if (a.hasPointerCapture(e.pointerId)) {
                move(
                  (e.clientX - last.current[0]) / a.clientWidth,
                  (e.clientY - last.current[1]) / a.clientHeight,
                );
                last.current = [e.clientX, e.clientY];
              }
            }}
          >
            <canvas hidden={!orig} ref={raw} width={w} height={h} />
            <canvas hidden={orig} ref={out} width={w} height={h} />
            <b>XTEINK</b>
          </div>
          <div className="meta">
            Xteink {name} <span>·</span> {w} × {h} px
          </div>
          <small className="flex gap-2 items-center">
            <Move />
            {img === sample ? t[28] : t[24]}
          </small>
        </article>
        <aside className="right">
          <section>
            <h2>
              <SlidersHorizontal />
              {t[12]}
              <button
                className="mini"
                aria-pressed={auto}
                onClick={() => {
                  Auto(!auto);
                  if (!auto) track("auto_adjust");
                  O(false);
                  if (auto) set({ brightness: 0, contrast: 0, gamma: 1 });
                }}
              >
                {u[0]}
              </button>
              <button
                className="ml-auto"
                title={t[22]}
                aria-label={t[22]}
                onClick={() => {
                  Auto(false);
                  P(defaults);
                  O(false);
                }}
              >
                <RotateCcw />
              </button>
            </h2>
            {slider("brightness", t[13])}
            {slider("contrast", t[14])}
            {slider("gamma", t[43], 0.1, 3, 0.1)}
            <button
              role="switch"
              aria-checked={p.invert}
              className="w-full justify-between"
              onClick={() => set({ invert: !p.invert })}
            >
              {t[15]}
              <i />
            </button>
          </section>
          <section>
            <h2>
              <Grid3x3 />
              {t[16]}
              <button className="mini ml-auto" onClick={showCompare}>
                {u[1]}
              </button>
            </h2>
            <select
              aria-label={t[16]}
              value={p.method}
              onChange={(e) => {
                set({ method: +e.target.value });
                methodEvent(+e.target.value);
                O(false);
              }}
            >
              {[t[17], "Floyd-Steinberg", "Atkinson", "Bayer"].map((m, i) => (
                <option key={i} value={i}>
                  {m}
                </option>
              ))}
            </select>
            <div className="seg">
              {[2, 4].map((v) => (
                <button
                  key={v}
                  aria-pressed={p.levels === v}
                  onClick={() => set({ levels: v })}
                >
                  <em
                    style={{
                      background:
                        v === 2
                          ? "linear-gradient(90deg,black 50%,white 50%)"
                          : "linear-gradient(90deg,black 25%,#555 25% 50%,#aaa 50% 75%,white 75%)",
                    }}
                  />
                  {v} {t[27]}
                </button>
              ))}
            </div>
          </section>
          <div className="exports">
            <button onClick={() => save()}>
              <Download />
              {t[18]}
            </button>
            <button className="bordered" onClick={() => save(true)}>
              {t[19]}
            </button>
            {files.length > 1 && (
              <div className="zip" aria-live="polite">
                {progress ? (
                  <span>
                    {u[2]} {progress}/{files.length}
                  </span>
                ) : (
                  ["BMP", "PNG"].map((fmt, i) => (
                    <button
                      className="bordered"
                      key={fmt}
                      onClick={() => archive(!!i)}
                    >
                      {fmt} ZIP
                    </button>
                  ))
                )}
              </div>
            )}
            <small>BMP · 24 bit · {t[34]}</small>
            {saved && support && (
              <a
                href={support}
                onClick={() => track("support_click")}
                rel="noreferrer"
                target="_blank"
              >
                ♡ {t[40]}
              </a>
            )}
          </div>
        </aside>
      </main>
      <div className="notice">
        <LockKeyhole />
        {t[20]}
        <span className="ml-auto">{t[21]}</span>
      </div>
      <dialog
        aria-label={u[1] + " · " + t[16]}
        className="comparison"
        ref={compare}
      >
        <button
          className="float-right"
          aria-label={t[26]}
          onClick={() => compare.current?.close()}
        >
          <X />
        </button>
        <h2>
          {u[1]} · {t[16]}
        </h2>
        <div>
          {[t[17], "Floyd-Steinberg", "Atkinson", "Bayer"].map((m, method) => (
            <button
              key={m}
              aria-pressed={p.method === method}
              onClick={() => {
                set({ method });
                methodEvent(method);
                O(false);
                compare.current?.close();
              }}
            >
              <canvas width={w} height={h} />
              {m}
            </button>
          ))}
        </div>
      </dialog>
      {createPortal(
        <footer>
          <div>
            <strong>© {new Date().getFullYear()} Xteink Converter</strong>
            <a href="#root">{u[7]}</a>
            <small>{t[21]}</small>
            {support && (
              <a
                href={support}
                onClick={() => track("support_click")}
                rel="noreferrer"
                target="_blank"
              >
                {t[40]}
              </a>
            )}
          </div>
          <div>
            <strong>{t[0]}</strong>
            {[
              ...devices.map((d) => "Xteink " + d.name),
              "CrossPoint",
              t[44],
            ].map((label, i) => (
              <a key={i} href={path(lang, i + 1) + "#guide"}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <strong>{t[47]}</strong>
            <Privacy lang={lang} />
            <Legal lang={lang} />
          </div>
          <div>
            <strong>{u[6]}</strong>
            {[
              ["WhatsApp", "https://wa.me/?text="],
              ["Telegram", "https://t.me/share/url?url="],
              ["Reddit", "https://www.reddit.com/submit?url="],
            ].map(([label, url]) => (
              <a
                key={label}
                target="_blank"
                rel="noreferrer"
                href={
                  url +
                  encodeURIComponent(
                    "https://anderolivos.es" + path(lang, topic),
                  )
                }
              >
                {label}
              </a>
            ))}
          </div>
        </footer>,
        document.getElementById("bottom")!,
      )}
      <dialog aria-label={t[0]} ref={dialog}>
        <button
          className="float-right"
          aria-label={t[26]}
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <h2>{t[0]}</h2>
        <strong>
          Xteink {name} · {cross ? "CrossPoint" : t[10]}
        </strong>
        <p>{t[cross ? 29 : id === 2 ? 30 : 31]}</p>
        <p>{t[36]}</p>
        <a
          className="underline"
          href={path(lang, cross ? 5 : id + 1) + "#guide"}
        >
          {t[0]} · {cross ? "CrossPoint" : name}
        </a>
        <small>{t[21]}</small>
      </dialog>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
