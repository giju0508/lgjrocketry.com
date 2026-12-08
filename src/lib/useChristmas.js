import { useEffect, useState, useSyncExternalStore } from "react";

const allowed = import.meta.env.VITE_CHRISTMAS_ENABLED !== "false";
const key = "lgj:christmas:disabledYear";
const day = 86400000;
// Korea uses UTC+9 year-round, regardless of the visitor's time zone.
const koreaTime = () => Date.now() + 9 * 3600000;

function season() {
  const date = new Date(koreaTime());
  return allowed && date.getUTCMonth() === 11 ? String(date.getUTCFullYear()) : null;
}

function subscribe(notify) {
  if (!allowed) return () => {};
  let timer;
  function refresh() {
    clearTimeout(timer);
    timer = setTimeout(refresh, day - (koreaTime() % day));
    notify();
  }
  refresh();
  document.addEventListener("visibilitychange", refresh);
  return () => {
    clearTimeout(timer);
    document.removeEventListener("visibilitychange", refresh);
  };
}

function readPreference() {
  try {
    return typeof window !== "undefined" && allowed ? localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}

export default function useChristmas() {
  const year = useSyncExternalStore(subscribe, season, () => null);
  const [disabledYear, setDisabledYear] = useState(readPreference);
  const enabled = year !== null && disabledYear !== year;

  useEffect(() => {
    if (!allowed) return;
    function sync(event) {
      if (event.key === key || event.key === null) setDisabledYear(readPreference());
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function toggle() {
    if (!year) return;
    setDisabledYear(enabled ? year : null);
    try {
      if (enabled) localStorage.setItem(key, year);
      else localStorage.removeItem(key);
    } catch {
      // Keep the current page usable when browser storage is blocked.
    }
  }

  return { available: year !== null, enabled, toggle };
}
