export class FutureForecast {
    constructor() {
        this.container = document.querySelector('#forecast-details > .wrapper');
    }

    


}

class AddDayContainer {
    constructor() {
        this.container = document.querySelector('#forecast-details > .wrapper');
    }

    addContainerForDay() {
        const day = document.createElement('div');
        day.classList.add('day');
        return day;
    }

    addContainerForDate(day) {
        const date = document.createElement('h');
        date.classList.add('date');
        date.textContent = day;
        return day;
    }

    addContainerForWeather(weatherDetails) {
        const weather = document.createElement('p');
        weather.classList.add('weather');
        weather.textContent = weatherDetails;
        return weather;
    }

    addContainerForTemp(temperature) {
        const temp = document.createElement('p');
        temp.classList.add('temps');
        temp.textContent = temperature;
        return temp;
    }
}