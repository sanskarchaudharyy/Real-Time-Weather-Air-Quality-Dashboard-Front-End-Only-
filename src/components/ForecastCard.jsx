function ForecastCard({ item }) {
  const date = new Date(item.dt * 1000);

  return (
    <div className="forecast-item">
      <h4>{date.toDateString().slice(0, 10)}</h4>
      <img
        src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
        alt="icon"
      />
      <p>{item.main.temp}°C</p>
    </div>
  );
}

export default ForecastCard;
