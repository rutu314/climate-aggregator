function WeatherCard({ data }) {
  if (data.error) {
    return <p className="error">{data.error}</p>;
  }

  return (
    <div className="card fade-up">
      <h2 className="location">{data.city}</h2>

      {/* Floating Weather Icon */}
      <div className="weather-icon">
        <img
          src={`https://openweathermap.org/img/wn/${data.icon}@2x.png`}
          alt="weather icon"
        />
      </div>

      <p className="weather-item">
        <span className="icon">🌡</span> Temperature:{" "}
        <b>{data.temp}°C</b>
      </p>

      <p className="weather-item">
        <span className="icon">💧</span> Humidity:{" "}
        <b>{data.humidity}%</b>
      </p>

      <p className="weather-item">
        <span className="icon">🌬</span> Wind:{" "}
        <b>{data.wind} km/h</b>
      </p>

      <p className="weather-item">
        <span className="icon">🌈</span> Condition:{" "}
        <b>{data.condition}</b>
      </p>
    </div>
  );
}

export default WeatherCard;
