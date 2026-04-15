/**
 * Utilidades para manipulación del DOM
 * 
 * SPDX-License-Identifier: MIT
 */

const dom = {
    // Referencias a elementos del DOM
    elements: {
        cityInput: document.getElementById('cityInput'),
        searchBtn: document.getElementById('searchBtn'),
        loading: document.getElementById('loading'),
        error: document.getElementById('error'),
        weatherContainer: document.getElementById('weatherContainer'),
        singleCityView: document.getElementById('singleCityView'),
        multipleCityView: document.getElementById('multipleCityView'),
        backToMultipleBtn: document.getElementById('backToMultipleBtn'),
        cityName: document.getElementById('cityName'),
        date: document.getElementById('date'),
        temperature: document.getElementById('temperature'),
        description: document.getElementById('description'),
        humidity: document.getElementById('humidity'),
        windSpeed: document.getElementById('windSpeed'),
        feelsLike: document.getElementById('feelsLike'),
        pressure: document.getElementById('pressure'),
        hourlyForecast: document.getElementById('hourlyForecast'),
        dailyForecast: document.getElementById('dailyForecast')
    },

    /**
     * Muestra el indicador de carga
     */
    showLoading() {
        this.hideError();
        this.hideWeatherContainer();
        this.elements.loading.classList.remove('hidden');
    },

    /**
     * Oculta el indicador de carga
     */
    hideLoading() {
        this.elements.loading.classList.add('hidden');
    },

    /**
     * Muestra un mensaje de error
     * @param {string} message - Mensaje de error
     */
    showError(message) {
        this.hideLoading();
        this.hideWeatherContainer();
        this.elements.error.textContent = message;
        this.elements.error.classList.remove('hidden');
    },

    /**
     * Oculta el mensaje de error
     */
    hideError() {
        this.elements.error.classList.add('hidden');
    },

    /**
     * Muestra el contenedor de clima
     */
    showWeatherContainer() {
        this.hideLoading();
        this.hideError();
        this.elements.weatherContainer.classList.remove('hidden');
    },

    /**
     * Oculta el contenedor de clima
     */
    hideWeatherContainer() {
        this.elements.weatherContainer.classList.add('hidden');
    },

    /**
     * Actualiza la interfaz con los datos del clima
     * @param {Object} cityData - Datos de la ciudad
     * @param {Object} weatherData - Datos meteorológicos
     */
    displayWeather(cityData, weatherData) {
        // Alternar vistas: mostrar individual, ocultar múltiple
        this.elements.singleCityView.classList.remove('hidden', 'view-animate');
        this.elements.multipleCityView.classList.add('hidden');
        this.elements.weatherContainer.classList.remove('multiple');
        
        // Forzar reinicio de animación
        void this.elements.singleCityView.offsetWidth;
        this.elements.singleCityView.classList.add('view-animate');

        // Mostrar botón de volver si hay resultados múltiples en memoria
        if (this.elements.multipleCityView.children.length > 0) {
            this.elements.backToMultipleBtn.classList.remove('hidden');
        } else {
            this.elements.backToMultipleBtn.classList.add('hidden');
        }

        this.updateWeatherVisuals(weatherData.current.weather_code);

        // Actualizar nombre de la ciudad
        const displayName = (cityData.country && cityData.name !== cityData.country)
            ? `${cityData.name}, ${cityData.country}` 
            : cityData.name;
        this.elements.cityName.textContent = displayName;

        // Actualizar fecha
        this.elements.date.textContent = formatter.getCurrentDate();

        // Actualizar temperatura
        this.elements.temperature.textContent = 
            formatter.formatTemperature(weatherData.current.temperature_2m);

        // En la vista principal podrías añadir un icono grande aquí también
        // Actualizar descripción del clima
        this.elements.description.textContent = 
            formatter.getWeatherDescription(weatherData.current.weather_code);

        // Actualizar humedad
        this.elements.humidity.textContent = 
            formatter.formatHumidity(weatherData.current.relative_humidity_2m);

        // Actualizar velocidad del viento
        this.elements.windSpeed.textContent = 
            formatter.formatWindSpeed(weatherData.current.wind_speed_10m);

        // Actualizar sensación térmica
        this.elements.feelsLike.textContent = 
            formatter.formatTemperature(weatherData.current.apparent_temperature);

        // Actualizar presión
        this.elements.pressure.textContent = 
            formatter.formatPressure(weatherData.current.pressure_msl);

        // Renderizar pronósticos adicionales
        this.renderHourly(weatherData.hourly);
        this.renderDaily(weatherData.daily);

        // Mostrar contenedor
        this.showWeatherContainer();
    },

    /**
     * Renderiza el pronóstico por horas (próximas 24 horas)
     * @param {Object} hourly - Datos por hora de la API
     */
    renderHourly(hourly) {
        this.elements.hourlyForecast.innerHTML = '';
        if (!hourly || !hourly.time) return;

        // Mostramos las primeras 24 entradas (un día completo)
        for (let i = 0; i < 24; i++) {
            const item = document.createElement('div');
            item.className = 'hourly-item';
            item.innerHTML = `
                <span class="hour">${formatter.formatHour(hourly.time[i])}</span>
                <span class="forecast-icon">${formatter.getWeatherIcon(hourly.weather_code[i])}</span>
                <span class="temp">${formatter.formatTemperature(hourly.temperature_2m[i])}</span>
                <span class="desc">${formatter.getWeatherDescription(hourly.weather_code[i])}</span>
            `;
            this.elements.hourlyForecast.appendChild(item);
        }
    },

    /**
     * Renderiza el pronóstico de 7 días
     * @param {Object} daily - Datos diarios de la API
     */
    renderDaily(daily) {
        this.elements.dailyForecast.innerHTML = '';
        if (!daily || !daily.time) return;

        for (let i = 0; i < daily.time.length; i++) {
            const item = document.createElement('div');
            item.className = 'daily-item';
            item.innerHTML = `
                <span class="day-name">${formatter.getShortDay(daily.time[i])}</span>
                <span class="forecast-icon">${formatter.getWeatherIcon(daily.weather_code[i])}</span>
                <span class="day-desc">${formatter.getWeatherDescription(daily.weather_code[i])}</span>
                <div class="day-temps">
                    <span class="max">${formatter.formatTemperature(daily.temperature_2m_max[i])}</span>
                    <span class="min">${formatter.formatTemperature(daily.temperature_2m_min[i])}</span>
                </div>
            `;
            this.elements.dailyForecast.appendChild(item);
        }
    },

    /**
     * Limpia el input de búsqueda
     */
    clearInput() {
        this.elements.cityInput.value = '';
    },

    /**
     * Obtiene el valor del input
     * @returns {string} Valor del input
     */
    getCityInput() {
        return this.elements.cityInput.value.trim();
    },

    /**
     * Actualiza los efectos visuales (nubes/lluvia) según el código de clima
     * @param {number} code - Código WMO
     */
    updateWeatherVisuals(code) {
        const body = document.body;
        // Limpiar estados anteriores
        body.classList.remove('weather-clear', 'weather-mostly-clear', 'weather-partly-cloudy', 'weather-cloudy', 'weather-rain', 'weather-storm', 'weather-snow');

        // Determinar nuevo estado
        let weatherClass = 'weather-clear';
        
        if (code === 0) {
            weatherClass = 'weather-clear';
        } else if (code === 1) {
            weatherClass = 'weather-mostly-clear';
        } else if (code === 2) {
            weatherClass = 'weather-partly-cloudy';
        } else if (code === 3) {
            weatherClass = 'weather-cloudy';
        } else if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
            weatherClass = 'weather-rain';
        } else if ([71, 73, 75, 77].includes(code)) {
            weatherClass = 'weather-snow';
        } else if ([95, 96, 99].includes(code)) {
            weatherClass = 'weather-storm';
        }

        body.classList.add(weatherClass);
        
        // Si es lluvia, asegurar que existan gotas (opcional, vía CSS es más limpio)
        const sky = document.getElementById('sky-background');
        if (weatherClass === 'weather-rain' || weatherClass === 'weather-storm') {
            if (!document.querySelector('.rain-drops')) {
                const rain = document.createElement('div');
                rain.className = 'rain-drops';
                sky.appendChild(rain);
            }
        } else {
            const rain = document.querySelector('.rain-drops');
            if (rain) rain.remove();
        }

        // Manejo de nieve
        if (weatherClass === 'weather-snow') {
            if (!document.querySelector('.snow-flakes')) {
                const snow = document.createElement('div');
                snow.className = 'snow-flakes';
                sky.appendChild(snow);
            }
        } else {
            const snow = document.querySelector('.snow-flakes');
            if (snow) snow.remove();
        }
    },

    /**
     * Muestra múltiples ciudades con sus datos meteorológicos
     * @param {Array<Object>} weatherDataArray - Array de objetos con datos de clima
     */
    displayMultipleWeather(weatherDataArray) {
        // Alternar vistas: ocultar individual, mostrar múltiple
        this.elements.singleCityView.classList.add('hidden');
        this.elements.multipleCityView.classList.remove('hidden', 'view-animate');
        this.elements.weatherContainer.classList.add('multiple');
        this.elements.backToMultipleBtn.classList.add('hidden');
        
        // Forzar reinicio de animación
        void this.elements.multipleCityView.offsetWidth;
        this.elements.multipleCityView.classList.add('view-animate');

        // Para múltiples ciudades, usamos el clima de la primera para el fondo
        if (weatherDataArray.length > 0) {
            this.updateWeatherVisuals(weatherDataArray[0].weather.current.weather_code);
        }

        // Limpiar solo la vista múltiple
        this.elements.multipleCityView.innerHTML = '';
        
        // Crear un contenedor grid para múltiples ciudades
        const grid = document.createElement('div');
        grid.className = 'weather-grid';

        // Crear tarjeta para cada ciudad
        weatherDataArray.forEach(data => {
            const card = document.createElement('div');
            card.className = 'weather-card';
            
            // Hacer la tarjeta interactiva: al hacer clic muestra el detalle individual
            card.addEventListener('click', () => {
                this.displayWeather(data.city, data.weather);
            });

            const displayName = (data.city.country && data.city.name !== data.city.country)
                ? `${data.city.name}, ${data.city.country}` 
                : data.city.name;

            // Generar mini pronóstico para los próximos 3 días
            let miniForecastHTML = '';
            if (data.weather.daily) {
                for (let i = 1; i <= 3; i++) {
                    miniForecastHTML += `
                        <div class="mini-forecast-day">
                            <span class="mini-day">${formatter.getShortDay(data.weather.daily.time[i])}</span>
                            <span class="mini-icon">${formatter.getWeatherIcon(data.weather.daily.weather_code[i])}</span>
                            <span class="mini-temp">${formatter.formatTemperature(data.weather.daily.temperature_2m_max[i])}</span>
                        </div>
                    `;
                }
            }

            card.innerHTML = `
                <div class="weather-header">
                    <h3>${displayName}</h3>
                    <p>${formatter.getCurrentDate()}</p>
                </div>

                <div class="weather-main">
                    <div class="temperature-section">
                        <div class="temperature">${formatter.formatTemperature(data.weather.current.temperature_2m)}</div>
                        <div class="description">${formatter.getWeatherDescription(data.weather.current.weather_code)}</div>
                    </div>
                </div>

                <div class="weather-details">
                    <div class="detail-item">
                        <span class="detail-label">💧 Humedad</span>
                        <span class="detail-value">${formatter.formatHumidity(data.weather.current.relative_humidity_2m)}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">💨 Viento</span>
                        <span class="detail-value">${formatter.formatWindSpeed(data.weather.current.wind_speed_10m)}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">🌡️ Sensación</span>
                        <span class="detail-value">${formatter.formatTemperature(data.weather.current.apparent_temperature)}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">📊 Presión</span>
                        <span class="detail-value">${formatter.formatPressure(data.weather.current.pressure_msl)}</span>
                    </div>
                </div>

                <div class="card-mini-forecast">
                    ${miniForecastHTML}
                </div>
            `;
            grid.appendChild(card);
        });

        // Agregar grid a su vista correspondiente
        this.elements.multipleCityView.appendChild(grid);
        this.showWeatherContainer();
    }
};
