import axios from "axios";

const API_KEY = '19046261cd1cee23f572b50e3f635d1d';

export const getCoordinates = async (city) => {
  const url = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`;
  const { data } = await axios.get(url);
  return data[0];
};

export const getWeather = async (lat, lon) => {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
  const { data } = await axios.get(url);
  return data;
};

export const getForecast = async (lat, lon) => {
  const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
  const { data } = await axios.get(url);
  return data;
};

export const getAirQuality = async (lat, lon) => {
  const url = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`;
  const { data } = await axios.get(url);
  return data.list[0];
};
