export class ToggleCelcius {
    constructor() {
        this.toggleBtn = document.getElementById('toggle-btn');
        this.tempSign = document.getElementById('temp-sign')
    }

    init() {
        this.toggleTemp();
    }

    switchToDefault() {
        this.switchToFahrenheit();
    }

    toggleTemp() {
        this.toggleBtn.addEventListener('click', () => {
            if(this.toggleBtn.textContent === 'F') {
                this.switchToCelcius();
            } else {
                this.switchToFahrenheit();
            }
        })
    }

    switchToCelcius() {
        this.toggleBtn.textContent = 'C';
        this.tempSign.textContent = 'C';
        this.calculateToCelcius();
        
    }

    switchToFahrenheit() {
        this.toggleBtn.textContent = 'F';
        this.tempSign.textContent = 'F';
        this.calculateToFahrenheit();
    }

    calculateToCelcius() {
        const temps = document.querySelectorAll('.temps');
        const avTemp = document.querySelector('.temp');
        temps.forEach((temp) => {
            const tempValue = parseFloat(temp.textContent);
            
            if(tempValue || 0) {
                let value = (tempValue - 32) * 5/9;
                temp.textContent = value.toFixed(2);
            } else {
                console.error('Something is wrong in calculateToCelcius');
            }
        })
        const avTempValue = parseFloat(avTemp.textContent);
        let avTempRoundedValue = (avTempValue - 32) * 5/9;
        avTemp.textContent = avTempRoundedValue.toFixed(2);
    }

    calculateToFahrenheit() {
        const temps = document.querySelectorAll('.temps');
        const avTemp = document.querySelector('.temp');
        temps.forEach((temp) => {
            const tempValue = parseFloat(temp.textContent);
            
            if(tempValue || 0) {
                let value = (tempValue * 9/5) + 32;
                temp.textContent = value.toFixed(2);
            } else {
                console.error('Something is wrong in calculateToFahrenheit');
            }
        })
        const avTempValue = parseFloat(avTemp.textContent);
        let avTempRoundedValue = (avTempValue * 9/5) + 32;
        avTemp.textContent = avTempRoundedValue.toFixed(2);
    }
}