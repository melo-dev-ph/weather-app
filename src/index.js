import './style.css';
import './normalize.css';

import { FetchWeather, GetLocation } from './fetch-weather.js'


const fetchWeather = new FetchWeather();

fetchWeather.fetchWeatherData();