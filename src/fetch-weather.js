export class FetchWeather {
    constructor() {
        this.apiKey = 'LBFJSZQRV6KEK72LBAR8ARCSP';
        this.apiURL = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/';
        this.locationInput = document.getElementById('location');
        this.locationBtn = document.getElementById('search-btn');
        this.getLocation = new GetLocation();
    }

    async fetchWeatherData() {
        this.locationInput.addEventListener('keypress', async (e) => {
            if(e.key === 'Enter') {
                console.log('Inside the Fetch Weather Data');
                const location = this.getLocation.getLocationInput();

                //test
                let data =  await this.fetchJSON(location);
                this.test(data);
            }
        });

        this.locationBtn.addEventListener('click', async (e) => {
            console.log('Inside the Fetch Weather Data');
            const location = this.getLocation.getLocationInput();

            //test
            let data =  await this.fetchJSON(location);
            this.test(data)
        });
    }

    async fetchJSON(location) {
        let temporaryLocation = await location;
        const apiEndpoint = `${this.apiURL}${temporaryLocation}?key=${this.apiKey}&include=days,hours,alerts,current&elements=tempmax,tempmin,temp,windspeed`;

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

    test(weatherData) { // for testing purpose only. I must create a function for this soon
        console.log("Full Data:", weatherData);
        console.log("Days Array:", weatherData.days);
        console.log("Current Temp:", weatherData.currentConditions?.temp);
    }
}

class GetLocation {
    constructor() {
        this.startOverlayPage = document.getElementById('start-overlay');
        this.locationInput = document.getElementById('location');
        this.locationBtn = document.getElementById('search-btn');
    }

    getLocationInput() {
        console.log('Input Entered'); // to be removed
        const value = this.locationInput.value;
        this.clearLocationInput();
        console.log(value); // to be removed
        return value;   
    }

    clearLocationInput() {
        this.locationInput.value = '';
    }

    
}