import axios from 'axios';

const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const weatherApi = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

/**
 * Fetch weather data by city name
 * @param {string} city - City name
 * @param {string} units - Units: 'metric' | 'imperial' | 'standard'
 * @returns {Promise<Object>} Weather data
 */
export const fetchWeatherByCity = async (city, units = 'metric') => {
  try {
    const response = await weatherApi.get('/weather', {
      params: {
        q: city,
        appid: API_KEY,
        units,
      },
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      const status = error.response.status;
      if (status === 404) {
        throw new Error(`City "${city}" not found. Please check the spelling and try again.`);
      } else if (status === 401) {
        throw new Error('Invalid API key. Please check your configuration.');
      } else if (status === 429) {
        throw new Error('Too many requests. Please wait a moment and try again.');
      } else {
        throw new Error(`Weather data unavailable (${status}). Please try again later.`);
      }
    } else if (error.code === 'ECONNABORTED') {
      throw new Error('Request timed out. Please check your connection and try again.');
    } else {
      throw new Error('Network error. Please check your internet connection.');
    }
  }
};

/**
 * Fetch weather data by geographic coordinates
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @param {string} units - Units: 'metric' | 'imperial' | 'standard'
 * @returns {Promise<Object>} Weather data
 */
export const fetchWeatherByCoords = async (lat, lon, units = 'metric') => {
  try {
    const response = await weatherApi.get('/weather', {
      params: {
        lat,
        lon,
        appid: API_KEY,
        units,
      },
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(`Could not fetch location weather (${error.response.status}).`);
    }
    throw new Error('Unable to fetch weather for your location.');
  }
};

/**
 * Get OpenWeatherMap icon URL
 * @param {string} iconCode - Icon code from API
 * @param {string} size - Icon size: '2x' | '4x'
 * @returns {string} Icon URL
 */
export const getWeatherIconUrl = (iconCode, size = '4x') => {
  return `https://openweathermap.org/img/wn/${iconCode}@${size}.png`;
};
