/**
 * Utilidades para formateo de datos meteorológicos
 * 
 * SPDX-License-Identifier: MIT
 */

const formatter = {
    /**
     * Mapea códigos de clima WMO a descripciones en español
     * @param {number} code - Código WMO del clima
     * @returns {string} Descripción del clima
     */
    getWeatherDescription(code) {
        const descriptions = {
            0: 'Cielo despejado',
            1: 'Mayormente despejado',
            2: 'Parcialmente nublado',
            3: 'Nublado',
            45: 'Niebla',
            48: 'Niebla con escarcha',
            51: 'Llovizna ligera',
            53: 'Llovizna moderada',
            55: 'Llovizna densa',
            61: 'Lluvia ligera',
            63: 'Lluvia moderada',
            65: 'Lluvia fuerte',
            71: 'Nieve ligera',
            73: 'Nieve moderada',
            75: 'Nieve fuerte',
            77: 'Aguanieve',
            80: 'Lluvia moderada',
            81: 'Lluvia fuerte',
            82: 'Lluvia muy fuerte',
            85: 'Aguanieve moderada',
            86: 'Aguanieve fuerte',
            95: 'Tormenta',
            96: 'Tormenta con granizo ligero',
            99: 'Tormenta con granizo fuerte'
        };

        return descriptions[code] || 'Desconocido';
    },

    /**
     * Mapea códigos de clima WMO a iconos/ilustraciones
     * @param {number} code - Código WMO
     * @returns {string} Emoji o icono representativo
     */
    getWeatherIcon(code) {
        const icons = {
            0: '☀️', // Despejado
            1: '🌤️', // Mayormente despejado
            2: '⛅', // Parcialmente nublado
            3: '☁️', // Nublado
            45: '🌫️', // Niebla
            48: '🌫️',
            51: '🌦️', // Llovizna
            53: '🌦️',
            55: '🌦️',
            61: '🌧️', // Lluvia
            63: '🌧️',
            65: '🌧️',
            71: '❄️', // Nieve
            73: '❄️',
            75: '❄️',
            77: '🌨️',
            80: '🌧️',
            81: '🌧️',
            82: '🌧️',
            85: '🌨️',
            86: '🌨️',
            95: '⛈️', // Tormenta
            96: '⛈️',
            99: '⛈️'
        };

        return icons[code] || '🌡️';
    },

    /**
     * Formatea la temperatura
     * @param {number} temp - Temperatura en Celsius
     * @returns {string} Temperatura formateada
     */
    formatTemperature(temp) {
        return Math.round(temp) + '°C';
    },

    /**
     * Formatea la velocidad del viento
     * @param {number} speed - Velocidad en km/h
     * @returns {string} Velocidad formateada
     */
    formatWindSpeed(speed) {
        return Math.round(speed) + ' km/h';
    },

    /**
     * Formatea la presión
     * @param {number} pressure - Presión en hPa
     * @returns {string} Presión formateada
     */
    formatPressure(pressure) {
        return Math.round(pressure) + ' hPa';
    },

    /**
     * Formatea la humedad
     * @param {number} humidity - Humedad en porcentaje
     * @returns {string} Humedad formateada
     */
    formatHumidity(humidity) {
        return Math.round(humidity) + '%';
    },

    /**
     * Obtiene la fecha actual en formato legible
     * @returns {string} Fecha formateada
     */
    getCurrentDate() {
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        return new Date().toLocaleDateString('es-ES', options);
    },

    /**
     * Formatea una cadena de fecha a solo hora
     * @param {string} dateStr 
     */
    formatHour(dateStr) {
        return new Date(dateStr).getHours() + ':00';
    },

    /**
     * Obtiene el nombre corto del día
     * @param {string} dateStr 
     */
    getShortDay(dateStr) {
        const date = new Date(dateStr);
        return new Intl.DateTimeFormat('es-ES', { weekday: 'short' }).format(date);
    }
};
