/**
 * Servicio de meteorología usando Open-Meteo API
 * Open-Meteo es una API gratuita sin requerimiento de autenticación
 * 
 * SPDX-License-Identifier: MIT
 * 
 * OPTIMIZACIONES:
 * - Caché en memoria para ciudades y datos meteorológicos
 * - Parámetros API reducidos a solo datos necesarios
 * - Validación de caché antes de solicitar a la API
 * - Expiración de caché configurable (10 minutos por defecto)
 * 
 * Política de Privacidad: Consulta PRIVACY.md
 * - Los datos se almacenan solo en memoria
 * - Expiración automática después de 10 minutos
 * - Sin almacenamiento persistente
 */

const weatherService = {
    // Base URL de la API Open-Meteo
    baseUrl: 'https://geocoding-api.open-meteo.com/v1/search',
    weatherUrl: 'https://api.open-meteo.com/v1/forecast',

    // Optimizamos usando CacheManager
    // Coordenadas: expiran en 30 min (raramente cambian)
    cityCache: new CacheManager({ defaultTTL: 30 * 60 * 1000, maxSize: 50 }),
    
    // Clima: expira en 10 min
    weatherCache: new CacheManager({ defaultTTL: 10 * 60 * 1000, maxSize: 100 }),

    /**
     * Limpia el caché de datos expirados
     */
    cleanCache() {
        this.cityCache.cleanExpired();
        this.weatherCache.cleanExpired();
    },

    /**
     * Limpia todo el caché manualmente
     */
    clearCache() {
        this.cityCache.clear();
        this.weatherCache.clear();
    },

    /**
     * Obtiene las coordenadas (latitud y longitud) de una ciudad
     * Verifica caché primero antes de hacer la solicitud a la API
     * @param {string} cityName - Nombre de la ciudad
     * @returns {Promise<Object>} Objeto con latitud, longitud y nombre de la ciudad
     */
    async getCityCoordinates(cityName) {
        const cacheKey = cityName.toLowerCase();

        return this.cityCache.getOrFetch(cacheKey, async () => {
            try {
                const response = await fetch(
                    `${this.baseUrl}?name=${encodeURIComponent(cityName)}&count=1&language=es`
                );

                if (!response.ok) throw new Error('Error en la API de geocodificación');

                const data = await response.json();
                if (!data.results || data.results.length === 0) {
                    throw new Error('Ciudad no encontrada');
                }

                const city = data.results[0];
                return {
                    lat: Number(city.latitude.toFixed(4)),
                    lon: Number(city.longitude.toFixed(4)),
                    name: city.name,
                    country: city.country || ''
                };
            } catch (error) {
                console.error('Error en getCityCoordinates:', error);
                throw error;
            }
        });
    },

    /**
     * Obtiene los datos meteorológicos actuales de una ubicación
     * Verifica caché primero antes de hacer la solicitud a la API
     * Solo solicita los parámetros necesarios para mejorar rendimiento
     * @param {number} latitude - Latitud
     * @param {number} longitude - Longitud
     * @returns {Promise<Object>} Datos meteorológicos
     */
    async getWeatherData(latitude, longitude) {
        // Crear clave de caché basada en coordenadas
        const cacheKey = `${latitude.toFixed(4)},${longitude.toFixed(4)}`;

        return this.weatherCache.getOrFetch(cacheKey, async () => {
            try {
                const response = await fetch(
                    `${this.weatherUrl}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,pressure_msl&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=7`
                );

                if (!response.ok) throw new Error('Error al obtener datos meteorológicos');

                const data = await response.json();
                return {
                    current: data.current,
                    hourly: data.hourly,
                    daily: data.daily
                };
            } catch (error) {
                console.error('Error en getWeatherData:', error);
                throw error;
            }
        });
    },

    /**
     * Obtiene datos meteorológicos completos para una ciudad.
     * 
     * Realiza dos llamadas secuenciales a la API Open-Meteo:
     * 1. Obtiene las coordenadas (latitud y longitud) de la ciudad
     * 2. Obtiene los datos meteorológicos actuales en esas coordenadas
     * 
     * @param {string} cityName - Nombre de la ciudad. Debe ser una cadena no vacía.
     *                            Ejemplos: "Madrid", "Buenos Aires", "Tokyo"
     * 
     * @returns {Promise<Object>} Promesa que se resuelve con un objeto con la estructura:
     *   {
     *     city: {
     *       lat: {number}      - Latitud (-90 a 90)
     *       lon: {number}      - Longitud (-180 a 180)
     *       name: {string}     - Nombre de la ciudad
     *       country: {string}  - País
     *     },
     *     weather: {
     *       temperature_2m: {number}          - Temperatura en Celsius
     *       relative_humidity_2m: {number}   - Humedad relativa en %
     *       apparent_temperature: {number}   - Temperatura aparente en Celsius
     *       weather_code: {number}           - Código WMO del estado del clima
     *       wind_speed_10m: {number}         - Velocidad del viento en km/h
     *       pressure_msl: {number}           - Presión atmosférica en hPa
     *     },
     *     timestamp: {string} - Marca de tiempo en formato ISO 8601
     *   }
     * 
     * @throws {Error} Si cityName está vacío o no es una cadena válida
     * @throws {Error} Si la ciudad no se encuentra en la base de datos
     * @throws {Error} Si alguna llamada a la API excede 5 segundos (timeout)
     * @throws {Error} Si las coordenadas obtenidas son inválidas
     * @throws {Error} Si no se puede conectar con la API Open-Meteo
     * 
     * @example
     * // Obtener clima de una ciudad
     * try {
     *   const result = await weatherService.getWeather('Madrid');
     *   console.log('Ciudad:', result.city.name);
     *   console.log('Temperatura:', result.weather.temperature_2m, '°C');
     *   console.log('Hora de consulta:', result.timestamp);
     * } catch (error) {
     *   console.error('Error al obtener el clima:', error.message);
     * }
     * 
     * @note
     * - La función es asincrónica, debe usarse con await o .then()
     * - Ambas llamadas a la API tienen timeout de 5 segundos
     * - Los datos meteorológicos siempre son los actuales
     * - No requiere autenticación (API gratuita de Open-Meteo)
     * - Se recomienda cachear resultados por ciudad para evitar llamadas duplicadas
     */
    async getWeather(cityName) {
        // Validar entrada
        if (!cityName || typeof cityName !== 'string' || cityName.trim() === '') {
            throw new Error('Por favor, ingresa un nombre válido de ciudad (texto no vacío)');
        }

        const trimedCityName = cityName.trim();

        try {
            // Obtener coordenadas con timeout
            let cityData;
            try {
                cityData = await this.withTimeout(
                    this.getCityCoordinates(trimedCityName),
                    5000,
                    `Timeout buscando coordenadas de "${trimedCityName}"`
                );
            } catch (error) {
                throw new Error(`No se pudo obtener datos de la ciudad "${trimedCityName}": ${error.message}`);
            }

            // Validar coordenadas
            if (!this.isValidCoordinates(cityData.lat, cityData.lon)) {
                throw new Error(`Coordenadas inválidas recibidas para "${cityData.name}"`);
            }

            // Obtener datos meteorológicos con timeout
            let weatherData;
            try {
                weatherData = await this.withTimeout(
                    this.getWeatherData(cityData.lat, cityData.lon),
                    5000,
                    `Timeout obteniendo clima para "${cityData.name}"`
                );
            } catch (error) {
                throw new Error(`No se pudieron obtener datos del clima: ${error.message}`);
            }

            return {
                city: cityData,
                weather: weatherData,
                timestamp: new Date().toISOString()
            };
        } catch (error) {
            console.error('Error en getWeather:', error);
            throw error;
        }
    },

    /**
     * Añade timeout a una promesa
     * @param {Promise} promise - La promesa a ejecutar
     * @param {number} timeoutMs - Tiempo máximo en milisegundos
     * @param {string} errorMsg - Mensaje de error personalizado
     * @returns {Promise} Resultado o error si excede timeout
     */
    async withTimeout(promise, timeoutMs, errorMsg) {
        return Promise.race([
            promise,
            new Promise((_, reject) =>
                setTimeout(() => reject(new Error(errorMsg)), timeoutMs)
            )
        ]);
    },

    /**
     * Valida que las coordenadas sean números válidos dentro de rangos
     * @param {number} lat - Latitud (-90 a 90)
     * @param {number} lon - Longitud (-180 a 180)
     * @returns {boolean}
     */
    isValidCoordinates(lat, lon) {
        return (
            typeof lat === 'number' && typeof lon === 'number' &&
            lat >= -90 && lat <= 90 &&
            lon >= -180 && lon <= 180
        );
    },

    /**
     * Obtiene datos meteorológicos para múltiples ciudades simultáneamente
     * 
     * Realiza todas las solicitudes en paralelo usando Promise.all() para máximo rendimiento.
     * Cada ciudad requiere dos llamadas a la API (geocoding + weather), pero todas se ejecutan
     * concurrentemente para minimizar el tiempo total de respuesta.
     * 
     * @param {string|Array<string>} cities - Array de nombres de ciudades o string con ciudades separadas por coma
     *                                         Ejemplos: ['Madrid', 'Barcelona'] o "Madrid, Barcelona, Valencia"
     * 
     * @returns {Promise<Array<Object>>} Array de objetos con estructura:
     *   [
     *     {
     *       city: { lat, lon, name, country },
     *       weather: { temperature_2m, relative_humidity_2m, ... },
     *       timestamp: ISO string
     *     },
     *     ...
     *   ]
     * 
     * @throws {Error} Si el array de ciudades está vacío
     * @throws {Error} Si alguna ciudad no se encuentra (incluirá detalles de cuál)
     * 
     * @example
     * // Obtener clima de múltiples ciudades al mismo tiempo
     * try {
     *   const results = await weatherService.getWeatherForMultipleCities(['Madrid', 'Barcelona', 'Valencia']);
     *   results.forEach(result => {
     *     console.log(`${result.city.name}: ${result.weather.temperature_2m}°C`);
     *   });
     * } catch (error) {
     *   console.error('Error:', error.message);
     * }
     * 
     * @note
     * - Todas las solicitudes se hacen en paralelo (no secuencial)
     * - Si una ciudad falla, se rechaza toda la operación
     * - Para mejor UX, considera usar Promise.allSettled() en lugar de Promise.all()
     *   para obtener resultados parciales incluso si algunas ciudades fallan
     */
    async getWeatherForMultipleCities(cities) {
        // Convertir string a array si es necesario
        let cityArray = Array.isArray(cities) 
            ? cities 
            : cities.split(',').map(c => c.trim()).filter(c => c);

        // Validar que hay ciudades
        if (!cityArray || cityArray.length === 0) {
            throw new Error('Por favor, ingresa al menos una ciudad');
        }

        // Crear un array de promesas para cada ciudad
        const weatherPromises = cityArray.map(cityName => 
            this.getWeather(cityName)
        );

        try {
            // Ejecutar todas las promesas simultáneamente
            const results = await Promise.all(weatherPromises);
            return results;
        } catch (error) {
            console.error('Error en getWeatherForMultipleCities:', error);
            throw new Error(`Error al obtener clima de múltiples ciudades: ${error.message}`);
        }
    }
};
