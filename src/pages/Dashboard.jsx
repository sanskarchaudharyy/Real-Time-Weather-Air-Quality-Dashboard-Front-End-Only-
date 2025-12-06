import { useState } from "react";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import AQICard from "../components/AQICard";
import ForecastCard from "../components/ForecastCard";
import Map from "../components/Map";
import Loader from "../components/Loader";

import { getCoordinates, getWeather, getForecast, getAirQuality } from "../services/weatherAPI";

function Dashboard() {
  const [weather, setWeather] = useState(null);
  const [aqi, setAqi] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [theme, setTheme] = useState("light");
  const [loading, setLoading] = useState(false);

  const searchCity = async (city) => {
    setLoading(true);
    try {
      const loc = await getCoordinates(city);
      const w = await getWeather(loc.lat, loc.lon);
      const a = await getAirQuality(loc.lat, loc.lon);
      const f = await getForecast(loc.lat, loc.lon);

      setWeather(w);
      setAqi(a);
      setForecast(f.list.slice(0, 7));
    } catch (error) {
      alert("City not found!");
    }
    setLoading(false);
  };

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <div className={`dashboard ${theme}`}>
      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
      </button>

      <SearchBar onSearch={searchCity} />

      {loading && <Loader />}

      <div className="grid">
        <WeatherCard weather={weather} />
        <AQICard aqi={aqi} />
      </div>

      <h2>7-Day Forecast</h2>
      <div className="forecast-grid">
        {forecast.map((item, i) => (
          <ForecastCard key={i} item={item} />
        ))}
      </div>

      {weather && aqi && <Map lat={weather.coord.lat} lon={weather.coord.lon} aqi={aqi} />}
    </div>
  );
}

export default Dashboard;
