import axios from 'axios';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY ;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEO_URL = 'https://api.openweathermap.org/geo/1.0';

const api = axios.create({
  baseURL: BASE_URL,
  params: { appid: API_KEY, units: 'metric' },
});

const geoApi = axios.create({
  baseURL: GEO_URL,
  params: { appid: API_KEY },
});

export const weatherService = {
  // Current weather by city name
  getCurrentWeather: async (city) => {
    const res = await api.get('/weather', { params: { q: city } });
    return res.data;
  },

  // Current weather by coordinates
  getCurrentWeatherByCoords: async (lat, lon) => {
    const res = await api.get('/weather', { params: { lat, lon } });
    return res.data;
  },

  // 5-day forecast by city
  getForecast: async (city) => {
    const res = await api.get('/forecast', { params: { q: city } });
    return res.data;
  },

  // 5-day forecast by coordinates
  getForecastByCoords: async (lat, lon) => {
    const res = await api.get('/forecast', { params: { lat, lon } });
    return res.data;
  },

  // City search suggestions
  searchCities: async (query) => {
    const res = await geoApi.get('/direct', { params: { q: query, limit: 5 } });
    return res.data;
  },

  // Weather icon URL
  getIconUrl: (iconCode, size = '2x') =>
    `https://openweathermap.org/img/wn/${iconCode}@${size}.png`,
};

// Process forecast: get one entry per day (midday)
export const processForecast = (forecastData) => {
  const daily = {};
  forecastData.list.forEach((item) => {
    const date = new Date(item.dt * 1000);
    const day = date.toISOString().split('T')[0];
    const hour = date.getHours();
    if (!daily[day] || Math.abs(hour - 12) < Math.abs(new Date(daily[day].dt * 1000).getHours() - 12)) {
      daily[day] = item;
    }
  });
  return Object.values(daily).slice(0, 5);
};

export default weatherService;
