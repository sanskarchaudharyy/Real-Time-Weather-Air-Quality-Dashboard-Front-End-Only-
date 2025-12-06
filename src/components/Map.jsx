import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function Map({ lat, lon, aqi }) {
  if (!lat || !lon) return null;

  return (
    <div className="map-card">
      <h2>Pollution Hotspots</h2>
      <MapContainer center={[lat, lon]} zoom={10} style={{ height: "300px", width: "100%" }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[lat, lon]}>
          <Popup>
            AQI: {aqi.main.aqi} <br />
            Status: {aqi.main.aqi === 1 ? "Good" : aqi.main.aqi === 5 ? "Very Poor" : "Moderate"}
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

export default Map;
