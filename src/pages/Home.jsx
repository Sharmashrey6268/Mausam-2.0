import React, { useState, useCallback } from 'react';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';
import ForecastCard from '../components/ForecastCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import LocationSelector from '../components/LocationSelector';
import WeatherBackground from '../components/WeatherBackground';
import { weatherService, processForecast } from '../services/weatherApi';
import { MapPin, Sparkles } from 'lucide-react';

const POPULAR_CITIES = ['Tokyo', 'London', 'New York', 'Paris', 'Sydney', 'Dubai'];

const Home = ({ unit }) => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastQuery, setLastQuery] = useState('');

  const fetchWeather = useCallback(async (query) => {
    setLoading(true);
    setError(null);
    setLastQuery(query);
    try {
      const [currentData, forecastData] = await Promise.all([
        weatherService.getCurrentWeather(query),
        weatherService.getForecast(query),
      ]);
      setWeather(currentData);
      setForecast(processForecast(forecastData));
    } catch (err) {
      const msg = err?.response?.data?.message;
      setError(msg === 'city not found'
        ? `Could not find "${query}". Please check the city name.`
        : err?.response?.status === 401
          ? 'Invalid API key. Please add your OpenWeatherMap API key in the .env file.'
          : 'Failed to fetch weather data. Please try again.');
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleGeolocate = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }
    setLoading(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const [currentData, forecastData] = await Promise.all([
            weatherService.getCurrentWeatherByCoords(coords.latitude, coords.longitude),
            weatherService.getForecastByCoords(coords.latitude, coords.longitude),
          ]);
          setWeather(currentData);
          setForecast(processForecast(forecastData));
          setLastQuery(currentData.name);
        } catch {
          setError('Failed to fetch weather for your location.');
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError('Location access denied. Please enable location permissions.');
        setLoading(false);
      }
    );
  }, []);

  const weatherCondition = weather?.weather?.[0]?.main;

  return (
    <div className="min-h-screen relative">
      <WeatherBackground condition={weatherCondition} />

      <div className="relative z-10 pt-28 pb-16 px-4 md:px-8 max-w-5xl mx-auto">

        {/* Hero headline */}
        {!weather && !loading && !error && (
          <div className="text-center mb-12 animate-fadeIn">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-lavender-faint border border-lavender/20 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-lavender-light" strokeWidth={1.5} />
              <span className="text-lavender-light text-xs font-mono tracking-wider uppercase">Real-time weather</span>
            </div>
            <h1 className="font-display font-800 text-5xl md:text-6xl lg:text-7xl tracking-tight mb-4">
              <span className="text-frost">Know the</span>
              <br />
              <span className="gradient-text">atmosphere.</span>
            </h1>
            <p className="text-frost-dim text-lg font-body max-w-md mx-auto leading-relaxed">
              Precise forecasts, real-time data, and beautiful visualizations for any city on Earth.
            </p>
          </div>
        )}

        {/* Search */}
        <div className="mb-6">
          <SearchBar onSearch={fetchWeather} onGeolocate={handleGeolocate} isLoading={loading} />
        </div>

        {/* Popular cities */}
        {!weather && !loading && !error && (
          <div className="flex flex-wrap gap-2 justify-center mb-10 animate-fadeIn" style={{ animationDelay: '0.2s', opacity: 0 }}>
            {POPULAR_CITIES.map((city) => (
              <button
                key={city}
                onClick={() => fetchWeather(city)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full
                  bg-glass border border-glass-border
                  text-frost-dim text-xs font-body
                  hover:border-lavender/30 hover:text-frost hover:bg-glass-hover
                  transition-all duration-200 group"
              >
                <MapPin className="w-3 h-3 group-hover:text-peach transition-colors" strokeWidth={1.5} />
                {city}
              </button>
            ))}
          </div>
        )}

        {/* Location Selector */}
        <div className="mb-6">
          <LocationSelector onSearch={fetchWeather} />
        </div>

        {/* Loading */}
        {loading && <Loader />}

        {/* Error */}
        {!loading && error && (
          <ErrorMessage message={error} onRetry={() => lastQuery && fetchWeather(lastQuery)} />
        )}

        {/* Weather Results */}
        {!loading && !error && weather && (
          <div className="space-y-6">
            {/* Current Weather */}
            <WeatherCard data={weather} unit={unit} />

            {/* 5-Day Forecast */}
            {forecast.length > 0 && (
              <div className="animate-slideUp" style={{ animationDelay: '0.15s' }}>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-1 h-5 bg-gradient-to-b from-lavender to-peach rounded-full" />
                  <h2 className="font-display font-600 text-frost text-lg">5-Day Forecast</h2>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {forecast.map((day, i) => (
                    <ForecastCard key={day.dt} day={day} unit={unit} index={i} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
