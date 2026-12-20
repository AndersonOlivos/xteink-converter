import { base, path, route } from "./pages";
const website = import.meta.env.VITE_UMAMI_ID || "";
export const live =
  Boolean(website) && import.meta.env.PROD &&
  location.origin === "https://anderolivos.es" &&
  location.pathname.startsWith(base);
type EventName =
  | "image_import"
  | "batch_import"
  | "download_bmp"
  | "download_png"
  | "download_zip"
  | "support_click"
  | "device_selected"
  | "firmware_selected"
  | "language_selected"
  | "dithering_selected"
  | "auto_adjust";
declare global {
  interface Window {
    umami?: { track: (payload: Record<string, unknown>) => Promise<unknown> };
  }
}
let enabled = false,
  script: HTMLScriptElement | undefined,
  last = "";
let until = 0;
export function consent(on: boolean, expires = 0) {
  until = expires;
  enabled = on && live;
  last = "";
  if (!enabled) return;
  if (window.umami) {
    view();
    return;
  }
  if (script) return;
  script = document.createElement("script");
  script.defer = true;
  script.src = "https://cloud.umami.is/script.js";
  script.dataset.websiteId = website;
  script.dataset.autoTrack = "false";
  script.referrerPolicy = "no-referrer";
  script.onload = view;
  script.onerror = () => {
    script?.remove();
    script = undefined;
  };
  document.head.append(script);
}
function send(name?: EventName, data?: Record<string, string>) {
  if (
    Date.now() >= until ||
    !enabled ||
    !window.umami ||
    !location.pathname.startsWith(base)
  )
    return;
  const { lang, topic } = route(location.pathname);
  const url = path(lang, topic);
  if (!name && url === last) return;
  try {
    let referrer = "";
    if (!last && document.referrer) {
      const r = new URL(document.referrer);
      if (r.origin !== location.origin && /^https?:$/.test(r.protocol))
        referrer = r.origin;
    }
    if (!name) last = url;
    void Promise.resolve(
      window.umami.track({
        website,
        url,
        hostname: location.hostname,
        language: navigator.language,
        screen: screen.width + "x" + screen.height,
        title: document.title,
        referrer,
        ...(name ? { name, data: { ...data, language: lang } } : {}),
      }),
    ).catch(() => {});
  } catch {
    /* Statistics must never interrupt editing. */
  }
}
export function view() {
  send();
}
export function track(name: EventName, value?: string) {
  send(name, value ? { value } : undefined);
}
export function methodEvent(i: number) {
  track(
    "dithering_selected",
    ["none", "floyd-steinberg", "atkinson", "bayer"][i],
  );
}
