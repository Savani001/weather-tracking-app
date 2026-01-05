import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const apiKey = "f25eb17075a8859f278540454bd54d84";

  const getWeatherByCity = async () => {
    if (!city) {
      setError("Please enter a city name");
      return;
    }

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      const data = await res.json();

      if (data.cod !== 200) {
        setError("City not found");
        setWeather(null);
        return;
      }

      setWeather(data);
      setError("");
    } catch (err) {
      setError("Something went wrong");
    }
  };

  const getWeatherByLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`
      );
      const data = await res.json();

      setWeather(data);
      setError("");
    });
  };

  return (
    <div className="container">
      <h1>🌦 Weather App</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={getWeatherByCity}>Search</button>
      </div>

      <button className="location-btn" onClick={getWeatherByLocation}>
        📍 Use My Location
      </button>

      <div className="weather-card">
        {error && <p className="error">{error}</p>}

        {weather && (
          <>
            <h3>{weather.name}</h3>
            <p>🌡 Temperature: {weather.main.temp} °C</p>
            <p>🌥 Weather: {weather.weather[0].description}</p>
            <p>💧 Humidity: {weather.main.humidity}%</p>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
