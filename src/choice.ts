import { useEffect, useState } from "react";
import { consent } from "./analytics";
const key = "xteink-converter.analytics.v1";
type Choice = { allowed: boolean; expires: number };
function read(): Choice | null {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? "null");
    if (
      typeof value?.allowed === "boolean" &&
      Number.isSafeInteger(value.expires) &&
      value.expires > Date.now()
    )
      return value;
    if (value) localStorage.removeItem(key);
  } catch {
    /* Storage may be disabled. */
  }
  return null;
}
function sixMonths() {
  const d = new Date(),
    day = d.getUTCDate();
  d.setUTCMonth(d.getUTCMonth() + 6, 1);
  const end = new Date(d);
  end.setUTCMonth(end.getUTCMonth() + 1, 0);
  d.setUTCDate(Math.min(day, end.getUTCDate()));
  return d.getTime();
}
export function useChoice() {
  const [choice, set] = useState(read);
  function apply(c: Choice | null) {
    consent(c?.allowed === true, c?.expires);
    set(c);
  }
  useEffect(() => {
    consent(choice?.allowed === true, choice?.expires);
    const sync = (e: StorageEvent) => {
      if (e.key === key || e.key === null) apply(read());
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  useEffect(() => {
    if (!choice) return;
    let timer: number;
    function check() {
      clearTimeout(timer);
      const left = choice!.expires - Date.now();
      if (left <= 0) apply(read());
      else timer = window.setTimeout(check, Math.min(left, 86400000));
    }
    check();
    window.addEventListener("pageshow", check);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pageshow", check);
    };
  }, [choice]);
  function choose(allowed: boolean) {
    const c = { allowed, expires: sixMonths() };
    try {
      localStorage.setItem(key, JSON.stringify(c));
    } catch {
      try {
        localStorage.removeItem(key);
      } catch {
        /* Memory only. */
      }
    }
    apply(c);
  }
  return { choice, choose };
}
