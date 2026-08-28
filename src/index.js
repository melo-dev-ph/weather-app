import './style.css';

import { FetchWeather } from './fetch-weather.js'

const fetchWeather = new FetchWeather();
const weatherData =  await fetchWeather.fetchJSON();

console.log(weatherData);
console.log(weatherData.currentConditions.temp);
console.log(weatherData.days[1]);