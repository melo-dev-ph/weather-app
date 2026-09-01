import { HideOverlay } from "./hide-overlay.js";
import { ManageDetails } from "./manage-details.js";
import { FutureForecast } from "./future-forecast.js"
import { ToggleCelcius } from './toggle-celcius.js';

export class FetchWeather {
    constructor() {
        this.apiKey = 'LBFJSZQRV6KEK72LBAR8ARCSP';
        this.apiURL = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/';
        this.locationInput = document.querySelectorAll('.input');
        this.locationBtn = document.querySelectorAll('.btn');
        this.getLocation = new GetLocation();
        this.hideOverlayModule = new HideOverlay();
        this.manageDetailsModule = new ManageDetails();
        this.futureForecast = new FutureForecast();
        this.toggleCelcius = new ToggleCelcius();
    }

    async fetchWeatherData() {
        this.locationInput.forEach((input) => {
                input.addEventListener('keypress', async (e) => {
                if(e.key === 'Enter') {
                    this.appendWeatherDetails();
                }
            });
        })

        this.locationBtn.forEach((btn) => {
                btn.addEventListener('click', async (e) => {
                this.appendWeatherDetails();
            });
        })
    }

    async fetchJSON(location) {
        let temporaryLocation = await location;
        const apiEndpoint = `${this.apiURL}${temporaryLocation}?key=${this.apiKey}&include=days,hours,alerts,current&elements=tempmax,tempmin,temp,windspeed,cloudcover,precip,datetime,temp,icon,conditions`;

        try {
            const response = await fetch(apiEndpoint);

            if(!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const weatherData = await response.json();
            return weatherData;

        } catch (error) {
            console.error(error);
        }
    }

    async appendWeatherDetails() {
        console.log('Inside the Fetch Weather Data');
        const location = this.getLocation.getLocationInput();
        this.toggleCelcius.switchToDefault();

        let data =  await this.fetchJSON(location);
        this.hideOverlayModule.hideOverlay();
        this.manageWeatherDetails(data);
        this.futureForecast.fetchFutureForecast(data);
        this.test(data);
    }

    manageWeatherDetails(weatherData) { // for testing purpose only. I must create a function for this soon
        this.manageDetailsModule.manageDetails(weatherData.address, weatherData.currentConditions.temp, weatherData.currentConditions.windspeed, weatherData.currentConditions.cloudcover, weatherData.currentConditions.precip);
    }

    test(weatherData) { // for testing purpose only. I must create a function for this soon
        console.log("Full Data:", weatherData);
        console.log("Address: ", weatherData.currentConditions.temp);
        console.log("Days Array:", weatherData.days);
        console.log("Current Temp:", weatherData.currentConditions?.temp);
    }
}

class GetLocation {
    constructor() {
        this.locationInput = document.querySelectorAll('.input');
    }

    getLocationInput() {
        console.log('Input Entered'); // to be removed
        let finalValue = '';

        this.locationInput.forEach((input) => {
            if(input.value.trim() !== ''){
                finalValue = input.value.trim();
            }
        })
        
        this.clearLocationInput();
        console.log(finalValue); // to be removed
        return finalValue;   
    }

    clearLocationInput() {
        this.locationInput.forEach((input) => {
            input.value = '';
        })
    }

    
}