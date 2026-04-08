import { useState, useCallback, useEffect } from 'react';
import {
  fetchWeatherByCity,
  fetchWeatherByCoords,
} from '../services/weatherService';

const useWeather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState('metric');
  const [locationLoading, setLocationLoading] = useState(false);

  /**
   * Search weather by city name
   */
  const searchByCity = useCallback(async (city) => {
    if (!city.trim()) {
      setError('Please enter a city name.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await fetchWeatherByCity(city.trim(), unit);
      setWeatherData(data);
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  }, [unit]);

  /**
   * Get weather by user's geolocation
   */
  const searchByLocation = useCallback(async () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setLocationLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const data = await fetchWeatherByCoords(latitude, longitude, unit);
          setWeatherData(data);
        } catch (err) {
          setError(err.message);
          setWeatherData(null);
        } finally {
          setLocationLoading(false);
        }
      },
      (geoError) => {
        setLocationLoading(false);
        if (geoError.code === 1) {
          setError('Location access denied. Please search by city name.');
        } else {
          setError('Unable to retrieve your location. Please search by city name.');
        }
      },
      { timeout: 10000 }
    );
  }, [unit]);

  /**
   * Toggle temperature unit
   */
  const toggleUnit = useCallback(() => {
    setUnit((prev) => (prev === 'metric' ? 'imperial' : 'metric'));
  }, []);

  /**
   * Clear error
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  /**
   * Re-fetch when unit changes if we have city data
   */
  useEffect(() => {
    if (weatherData?.name) {
      searchByCity(weatherData.name);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit]);

  /**
   * Auto-load user's location weather on mount
   */
  useEffect(() => {
    searchByLocation();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    weatherData,
    loading: loading || locationLoading,
    error,
    unit,
    searchByCity,
    searchByLocation,
    toggleUnit,
    clearError,
  };
};

export default useWeather;
