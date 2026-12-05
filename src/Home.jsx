
import axios from "axios";
import { useEffect, useState } from "react";
import "./App.css";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
function Home() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [city, setCity] = useState("Kathmandu");

  const [unit, setUnit] = useState(
    localStorage.getItem("unit") || "metric"
  );

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchWeather = async () => {
      setLoading(true);
      setError("");

      try {
        if (!API_KEY) {
          throw new Error("API key is missing.");
        }

        const [currentResponse, forecastResponse] = await Promise.all([
          axios.get(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=e0937d43f09c961c92783f3409a8313e&units=${unit}`
          ),

          axios.get(
            `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=e0937d43f09c961c92783f3409a8313e&units=${unit}`
          ),
        ]);

        if (active) {
          setWeather(currentResponse.data);
          setForecast(forecastResponse.data.list);
        }
      } catch (err) {
        if (active) {
          setError(
            err.message === "API key is missing."
              ? "Please add your OpenWeatherMap API key."
              : "We couldn't load the weather. Please check your city or API key."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchWeather();

    return () => {
      active = false;
    };
  }, [city, unit]);

  const handleUnitChange = () => {
    const newUnit = unit === "metric" ? "imperial" : "metric";

    setUnit(newUnit);
    localStorage.setItem("unit", newUnit);
  };

  const handleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";

    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const temperatureUnit = unit === "metric" ? "C" : "F";
  const speedUnit = unit === "metric" ? "m/s" : "mph";

  const now = new Date();

  const dateLabel = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const timeLabel = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  const toTime = (timestamp) =>
    timestamp
      ? new Date(timestamp * 1000).toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
        })
      : "--";

  const weatherIcon = weather?.weather?.[0]?.icon;
  const condition = weather?.weather?.[0]?.main || "Clear";
  const description = weather?.weather?.[0]?.description || "Clear sky";

  // Group forecast data by day
  const dailyForecast = Object.values(
    forecast.reduce((days, item) => {
      const date = item.dt_txt.split(" ")[0];

      if (!days[date]) {
        days[date] = [];
      }

      days[date].push(item);
      return days;
    }, {})
  )
    .map((day) => {
      const midday =
        day.find((item) => item.dt_txt.includes("12:00:00")) ||
        day[Math.floor(day.length / 2)];

      return midday;
    })
    .slice(0, 5);

  return (
    <div className={`app-shell ${theme}`}>
      <main className="weather-dashboard">

        {/* TOP HEADER */}
        <header className="topbar">
          <div className="brand">
            <div className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7.5 18.5h9a5 5 0 0 0 .7-9.94A6 6 0 0 0 5.7 10.3 4.2 4.2 0 0 0 7.5 18.5Z" />
                <path d="M12 2.5v2M4.5 5l1.4 1.4M19.5 5l-1.4 1.4" />
              </svg>
            </div>
            <span>Weatherly</span>
          </div>

          <div className="controls">
            <label className="city-select" htmlFor="city">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 21s6-5.2 6-11a6 6 0 1 0-12 0c0 5.8 6 11 6 11Z" />
                <circle cx="12" cy="10" r="2" />
              </svg>

              <select id="city" value={city} onChange={(e) => setCity(e.target.value)} >
                <option value="Kathmandu">Kathmandu</option>
                <option value="Palpa">Palpa</option>
                <option value="Birgunj">Birgunj</option>
                <option value="Lumbini">Lumbini</option>
                <option value="Dolakha">Dolakha</option>
              </select>
            </label>

            <button
              className="unit-button"
              type="button"
              onClick={handleUnitChange}
              aria-label="Change temperature unit"
            >
              <span className={unit === "metric" ? "active" : ""}>°C</span>
              <span className="unit-divider">/</span>
              <span className={unit === "imperial" ? "active" : ""}>°F</span>
            </button>

            <button
              className="theme-button"
              type="button"
              onClick={handleTheme}
              aria-label="Change theme"
            >
              {theme === "light" ? (
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24">
                  <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" />
                </svg>
              )}
            </button>
          </div>
        </header>

        {/* LOADING AND ERROR */}
        {loading ? (
          <div className="loading-state" aria-live="polite">
            <div className="loading-orbit" />
            <p>Loading weather...</p>
          </div>
        ) : error ? (
          <div className="error-state" role="alert">
            <strong>Something went wrong</strong>
            <p>{error}</p>
          </div>
        ) : weather && (
          <>
            {/* MAIN WEATHER DASHBOARD */}
            <div className="dashboard-content">

              {/* CURRENT WEATHER */}
              <section className="hero-card">
                <div className="hero-glow" />

                <div className="location-block">
                  <p className="eyebrow">CURRENT LOCATION</p>

                  <h1>{weather.name}</h1>

                  <p className="date-line">
                    {dateLabel} · {timeLabel}
                  </p>
                </div>

                <div className="condition-block">
                  <div className="weather-icon-large">
                    <img
                      src={`https://openweathermap.org/img/wn/${weatherIcon}@4x.png`}
                      alt={description}
                    />
                  </div>

                  <div>
                    <div className="temperature">
                      {Math.round(weather.main.temp)}
                      <span>°{temperatureUnit}</span>
                    </div>

                    <p className="condition">{condition}</p>

                    <p className="feels-like">
                      Feels like {Math.round(weather.main.feels_like)}°
                      {temperatureUnit}
                    </p>
                  </div>
                </div>
              </section>

              {/* WEATHER DETAILS */}
              <section
                className="details-grid"
                aria-label="Weather details"
              >
                <article className="detail-card">
                  <div className="detail-icon humidity-icon">
                    <svg viewBox="0 0 24 24">
                      <path d="M12 2.8S6.5 9.2 6.5 14a5.5 5.5 0 0 0 11 0C17.5 9.2 12 2.8 12 2.8Z" />
                    </svg>
                  </div>

                  <div>
                    <p>Humidity</p>
                    <strong>{weather.main.humidity}%</strong>
                  </div>
                </article>

                <article className="detail-card">
                  <div className="detail-icon wind-icon">
                    <svg viewBox="0 0 24 24">
                      <path d="M3 8h11.5a2.5 2.5 0 1 0-2.2-3.7M3 12h16a2.5 2.5 0 1 1-2.2 3.7M3 16h8" />
                    </svg>
                  </div>

                  <div>
                    <p>Wind Speed</p>
                    <strong>
                      {weather.wind.speed}
                      <small> {speedUnit}</small>
                    </strong>
                  </div>
                </article>

                <article className="detail-card">
                  <div className="detail-icon pressure-icon">
                    <svg viewBox="0 0 24 24">
                      <circle cx="12" cy="13" r="7" />
                      <path d="M12 13l3-3M9 3h6M12 3v3" />
                    </svg>
                  </div>

                  <div>
                    <p>Pressure</p>
                    <strong>
                      {weather.main.pressure}
                      <small> hPa</small>
                    </strong>
                  </div>
                </article>

                <article className="detail-card">
                  <div className="detail-icon visibility-icon">
                    <svg viewBox="0 0 24 24">
                      <path d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z" />
                      <circle cx="12" cy="12" r="2.5" />
                    </svg>
                  </div>

                  <div>
                    <p>Visibility</p>
                    <strong>
                      {(weather.visibility / 1000).toFixed(1)}
                      <small> km</small>
                    </strong>
                  </div>
                </article>
              </section>
            </div>

            {/* SUNRISE AND SUNSET */}
            <section className="sun-card">
              <div className="sun-heading">
                <div>
                  <p className="eyebrow">SUNLIGHT</p>
                  <h2>Sunrise & Sunset</h2>
                </div>

                <span className="daylight-status">Daylight</span>
              </div>

              <div className="sun-times">
                <div className="sun-time">
                  <div className="sun-mini sunrise">
                    ☀️
                  </div>

                  <div>
                    <p>Sunrise</p>
                    <strong>{toTime(weather.sys.sunrise)}</strong>
                  </div>
                </div>

                <div className="sun-progress">
                  <div className="progress-line">
                    <span className="progress-dot" />
                  </div>
                </div>

                <div className="sun-time sunset-time">
                  <div className="sun-mini sunset">
                    🌅
                  </div>

                  <div>
                    <p>Sunset</p>
                    <strong>{toTime(weather.sys.sunset)}</strong>
                  </div>
                </div>
              </div>
            </section>

            {/* FIVE DAY FORECAST */}
            <section className="forecast-section">
              <div className="forecast-heading">
                <div>
                  <p className="eyebrow">PLAN AHEAD</p>
                  <h2>5-Day Forecast</h2>
                </div>

                <span className="forecast-subtitle">
                  Upcoming weather
                </span>
              </div>

              <div className="forecast-grid">
                {dailyForecast.map((day, index) => (
                  <article className="forecast-card" key={day.dt}>
                    <p className="forecast-day">
                      {index === 0
                        ? "Today"
                        : new Date(day.dt * 1000).toLocaleDateString(
                            "en-US",
                            { weekday: "short" }
                          )}
                    </p>

                    <img
                      src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                      alt={day.weather[0].description}
                    />

                    <strong>
                      {Math.round(day.main.temp)}°
                    </strong>

                    <p className="forecast-condition">
                      {day.weather[0].main}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}

        <footer className="weather-footer">
          <p>Weatherly © {now.getFullYear()} · Your weather, at a glance.</p>
        </footer>

      </main>
    </div>
  );
}

export default Home;
