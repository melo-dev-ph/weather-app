export class FetchWeather {
    constructor() {
        this.apiKey = 'LBFJSZQRV6KEK72LBAR8ARCSP';
        this.apiURL = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/'
    }

    async fetchJSON() {
        let temporaryLocation = 'Valenzuela, Philippines';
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
    
}