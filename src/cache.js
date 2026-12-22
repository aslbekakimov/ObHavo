export function readStore(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}

export function writeStore(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* xotira yopiq yoki to'la */ }
}

export function clearStore() {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith("cache:") || k === "history")
      .forEach((k) => localStorage.removeItem(k));
  } catch { /* xotira yopiq */ }
}

// Avval keshni tekshiradi, eskirgan bo'lsa API'ga murojaat qiladi.
// Internet bo'lmasa, eski keshni qaytaradi.
export async function cachedFetch(url, ttl) {
  const key = "cache:" + url;
  const saved = readStore(key);
  if (saved && Date.now() - saved.time < ttl) {
    return { ...saved, source: "kesh" };
  }
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Server xatosi: " + response.status);
    const data = await response.json();
    const time = Date.now();
    writeStore(key, { data, time });
    return { data, time, source: "API" };
  } catch (error) {
    if (saved) return { ...saved, source: "eski kesh (aloqa yo'q)" };
    throw error;
  }
}
