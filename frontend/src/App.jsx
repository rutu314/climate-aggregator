import { useState } from "react";
import WeatherCard from "./WeatherCard";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
 

  const getWeather = async () => {
    if (!city) return;


    setWeather(null);

    try {
      const res = await fetch(`http://localhost:5000/weather?city=${city}`);
      const data = await res.json();

      setWeather(data);
    } catch (err) {
      alert("Backend not running!");
    }

    
  };

  return (
    <div className="container">
      <h1 className="title">🌤 Realtime Weather App</h1>

      <div className="search">
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={getWeather}>Search</button>
      </div>

     
      {/* Weather Card */}
      {weather && <WeatherCard data={weather} />}
    </div>
  );
}

export default App;
