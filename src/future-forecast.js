export class FutureForecast {
    constructor() {
        this.container = document.querySelector('#forecast-details > .wrapper');
        this.addDayContainerModule = new AddDayContainer();
    }

    fetchFutureForecast(data) {
        this.addDayContainerModule.clearContainers();
        for(let i = 0; i < data.days.length; i++) {
            let rawDate = data.days[i].datetime;
            let formattedDate =  new Date(rawDate).toLocaleDateString('en-us', {
                month: 'short',
                day: 'numeric',
                timeZone: 'UTC'
            });

            let weather = data.days[i].conditions;
            let temp = data.days[i].temp;

            this.addDayContainerModule.appendDayContainer(formattedDate, weather, temp);
        }
    }

}

class AddDayContainer {
    constructor() {
        this.container = document.querySelector('#forecast-details > .wrapper');
    }

    appendDayContainer(day, weather, temp) {

        if(!this.container) {
            console.error('Container not found');
            return;
        };

        const containerForDay = this.addContainerForDay();
        const containerForDate = this.addContainerForDate(day);
        const containerForWeather = this.addContainerForWeather(weather);
        const containerForTemp = this.addContainerForTemp(temp);

        this.container.appendChild(containerForDay);
        containerForDay.appendChild(containerForDate);
        containerForDay.appendChild(containerForWeather);
        containerForDay.appendChild(containerForTemp);
    }

    addContainerForDay() {
        const day = document.createElement('div');
        day.classList.add('day');
        return day;
    }

    addContainerForDate(day) {
        const date = document.createElement('h1');
        date.classList.add('date');
        date.textContent = day;
        return date;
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

    clearContainers() {
        this.container.replaceChildren();
    }
}