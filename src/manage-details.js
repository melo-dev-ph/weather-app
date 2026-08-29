export class ManageDetails {
    constructor() {
        this.countryTitle = document.querySelector('.country');
        this.temp = document.querySelector('.temp');

        this.windspeed = document.querySelector('.windspeed');

        this.humidity = document.querySelector('.humidity-percentage');

        this.cloudCover = document.querySelector('.cloud-cover-percentage');

        this.precipitation = document.querySelector('.precipitation-percentage');
    }

    manageDetails(location, temperature, humidityPercentage, cloudCoverPercentage, precipitationPercentage) {
        this.countryTitle.textContent = location;
        this.temp.textContent = temperature;
        this.humidity.textContent = humidityPercentage;
        this.cloudCover.textContent = cloudCoverPercentage;
        this.precipitation.textContent = precipitationPercentage;

    }
}