import axios from 'axios';

const API_KEY = '';
const BASE_URL = `https://api.openweathermap.org/data/2.5`;

// To use the "onecall" API with lat/lon as documented by OpenWeatherMap.
// The "q" parameter is NOT valid for the OneCall API; you must provide latitude and longitude.
// You can optionally use "exclude" and other params.

// Helper function: fetch coordinates for a city name using OpenWeather Geocoding API
export const fetchCoordsByCity = async (city) => {
  const geoUrl = `https://api.openweathermap.org/geo/1.0/direct`;
  try {
    const res = await axios.get(geoUrl, { params: { q: city, limit: 1, appid: API_KEY } });
    if (res.data && res.data.length > 0) {
      return { lat: res.data[0].lat, lon: res.data[0].lon };
    } else {
      throw new Error('City not found');
    }
  } catch (error) {
    console.error('Error fetching coordinates by city:', error);
    throw error;
  }
};

export const fetchWeatherByCoords = async (lat, lon, exclude = '') => {
  try {
    const res = await axios.get(`${BASE_URL}/weather`, {
      params: {
        lat,
        lon,
        exclude,
        units: 'metric',
        appid: API_KEY
      }
    });
    console.log('Weather by coordinates response:', res);
    return res.data;
  } catch (error) {
    console.error('Error fetching weather by coordinates:', error);
    throw error;
  }
};

// Usage example if you want to fetch by city name (combine helpers):
export const fetchWeatherByCity = async (city, exclude = '') => {
  try {
    const coords = await fetchCoordsByCity(city);
    return await fetchWeatherByCoords(coords.lat, coords.lon, exclude);
  } catch (error) {
    console.error('Error fetching weather by city:', error);
    throw error;
  }
};
