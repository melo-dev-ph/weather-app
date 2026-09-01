import './style.css';
import './normalize.css';

import { FetchWeather, GetLocation } from './fetch-weather.js'
import { ToggleCelcius } from './toggle-celcius.js';


const fetchWeather = new FetchWeather();
const toggle = new ToggleCelcius();

fetchWeather.fetchWeatherData();
toggle.init()