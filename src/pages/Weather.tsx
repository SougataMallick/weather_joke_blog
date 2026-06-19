import { useState } from "react";
import type { WeatherData } from "../typescript/WeatherData";



const Weather = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "d9aa8e8b8506f424938c0257b442fde1";

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();
      setWeather(data);
    } catch {
      setError("City not found");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-slate-800 rounded-xl p-6 shadow-lg">
        <h1 className="text-3xl font-bold text-center text-white mb-6">
          Weather App
        </h1>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-1 px-4 py-2 rounded-lg bg-slate-700 text-white outline-none border border-slate-600"
          />

          <button
            onClick={fetchWeather}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            Search
          </button>
        </div>

        {loading && (
          <p className="text-center text-blue-400">
            Loading...
          </p>
        )}

        {error && (
          <p className="text-center text-red-400">
            {error}
          </p>
        )}

        {weather && (
          <div className="text-center text-white mt-6">
            <h2 className="text-2xl font-semibold">
              {weather.name}
            </h2>

           

            <p className="text-5xl font-bold">
              {Math.round(weather.main.temp)}°C
            </p>

            <p className="text-lg mt-2 capitalize">
              {weather.weather[0].description}
            </p>

            <div className="mt-4 space-y-2 text-slate-300">
              <p>
                Feels Like: {Math.round(weather.main.feels_like)}°C
              </p>

              <p>
                Humidity: {weather.main.humidity}%
              </p>

              <p>
                Condition: {weather.weather[0].main}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;