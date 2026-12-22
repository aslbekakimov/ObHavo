import { useRef, useState } from "react";
import { findPlaces, getWeather, placeName } from "./api.js";
import { readStore, writeStore, clearStore } from "./cache.js";
import SearchForm from "./components/SearchForm.jsx";
import PlaceList from "./components/PlaceList.jsx";
import Weather from "./components/Weather.jsx";

export default function App() {
  const [places, setPlaces] = useState([]);
  const [weather, setWeather] = useState(null);
  const [status, setStatus] = useState("");
  const [history, setHistory] = useState(() => readStore("history") || []);
  const lastRequest = useRef(0); // eski javob yangisining ustiga yozilmasligi uchun

  async function search(query) {
    const id = ++lastRequest.current;
    setPlaces([]);
    if (query.length < 2) {
      setStatus("Kamida 2 ta harf kiriting.");
      return;
    }
    setStatus("Qidirilmoqda...");
    try {
      const found = await findPlaces(query);
      if (id !== lastRequest.current) return;
      if (found.length === 1) return showWeather(found[0]);
      setPlaces(found);
      setStatus(found.length ? "Kerakli joyni tanlang:" : "Shahar topilmadi. Inglizcha yozib ko'ring.");
    } catch {
      if (id === lastRequest.current) setStatus("Xatolik: internetni tekshiring.");
    }
  }

  async function showWeather(place) {
    const id = ++lastRequest.current;
    setPlaces([]);
    setStatus("Yuklanmoqda...");
    try {
      const { data, time, source } = await getWeather(place);
      if (id !== lastRequest.current) return;
      setWeather({ place, data });
      setStatus(`Manba: ${source} · olingan vaqt: ${new Date(time).toLocaleString("ru-RU")}`);
      const next = [place, ...history.filter((p) => p.id !== place.id)].slice(0, 5);
      setHistory(next);
      writeStore("history", next);
    } catch {
      if (id !== lastRequest.current) return;
      setWeather(null);
      setStatus("Ob-havoni olib bo'lmadi.");
    }
  }

  function clearCache() {
    clearStore();
    setHistory([]);
    setStatus("Kesh tozalandi.");
  }

  return (
    <main>
      <h1>🌤 Ob-havo ma'lumotnomasi</h1>
      <SearchForm onSearch={search} />
      <PlaceList places={places} label={placeName} onSelect={showWeather} />

      <div className="muted">Oxirgi qidiruvlar:</div>
      <PlaceList places={history} label={(p) => p.name} onSelect={showWeather} />
      <button type="button" onClick={clearCache}>Keshni tozalash</button>

      <p role="status">{status}</p>
      {weather && <Weather {...weather} />}
    </main>
  );
}
