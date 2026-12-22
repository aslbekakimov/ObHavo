import { describe, placeName } from "../api.js";

export default function Weather({ place, data }) {
  const c = data.current;
  const d = data.daily;

  return (
    <>
      <div className="card">
        <h2>{placeName(place)}</h2>
        <div className="temp">{Math.round(c.temperature_2m)}°C</div>
        <div>{describe(c.weather_code)}</div>
        <p>
          His qilinadi: {Math.round(c.apparent_temperature)}°C · Namlik: {c.relative_humidity_2m}% ·
          Shamol: {c.wind_speed_10m} km/soat
        </p>
      </div>

      <h2>7 kunlik prognoz</h2>
      <div className="days">
        {d.time.map((date, i) => (
          <div className="day" key={date}>
            <strong>{date.slice(8, 10)}.{date.slice(5, 7)}</strong>
            <div>{describe(d.weather_code[i])}</div>
            <div>
              {Math.round(d.temperature_2m_max[i])}° / {Math.round(d.temperature_2m_min[i])}°
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
