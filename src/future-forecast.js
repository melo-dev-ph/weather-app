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
            let icon = data.days[i].icon;

            this.addDayContainerModule.appendDayContainer(formattedDate, weather, temp, icon);
        }
    }

}

class AddDayContainer {
    constructor() {
        this.container = document.querySelector('#forecast-details > .wrapper');
    }

    appendDayContainer(day, weather, temp, data) {
        if(!this.container) {
            console.error('Contaisner not found');
            return;
        };

        const containerForDay = this.addContainerForDay();
        const containerForDate = this.addContainerForDate(day);
        const containerForIcon = this.addContainerForIcon(data);
        const containerForWeather = this.addContainerForWeather(weather);
        const containerForTemp = this.addContainerForTemp(temp);

        this.container.appendChild(containerForDay);
        containerForDay.appendChild(containerForDate);
        containerForDay.appendChild(containerForIcon);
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

    addContainerForIcon(weatherData) {
        const weatherIcon = document.createElement('img');
        const iconCode = weatherData;
        weatherIcon.src = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/main/PNG/1st%20Set%20-%20Color/${iconCode}.png`;
        return weatherIcon;
    }

    clearContainers() {
        this.container.replaceChildren();
    }
}