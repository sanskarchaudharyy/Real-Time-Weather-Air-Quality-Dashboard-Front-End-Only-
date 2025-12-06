import { getAQIStatus } from "../utils/aqiStatus";

function AQICard({ aqi }) {
  if (!aqi) return null;

  const { label, color } = getAQIStatus(aqi.main.aqi);

  return (
    <div className="card" style={{ borderLeft: `10px solid ${color}` }}>
      <h2>Air Quality Index</h2>
      <h1>{aqi.main.aqi}</h1>
      <p>Status: {label}</p>
      <div className="pollutants">
        <p>PM2.5: {aqi.components.pm2_5}</p>
        <p>PM10: {aqi.components.pm10}</p>
        <p>NO₂: {aqi.components.no2}</p>
        <p>O₃: {aqi.components.o3}</p>
      </div>
    </div>
  );
}

export default AQICard;
