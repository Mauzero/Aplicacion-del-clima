/**
 * Lógica principal de la aplicación del clima
 * 
 * SPDX-License-Identifier: MIT
 * 
 * Política de Privacidad: Consulta PRIVACY.md
 * - Los datos se almacenan solo en memoria
 * - Expiración automática después de 10 minutos  
 * - Sin almacenamiento persistente
 */

// Variable para debouncing: evita múltiples solicitudes en poco tiempo
let searchTimeout = null;
const DEBOUNCE_DELAY = 1200; // 1200ms de espera antes de buscar (más tiempo para escribir múltiples ciudades)

// Inicializar eventos
document.addEventListener('DOMContentLoaded', () => {
    updateTimeTheme();
    initializeEventListeners();
});

/**
 * Actualiza el tema visual según la hora del día
 */
function updateTimeTheme() {
    const hour = new Date().getHours();
    const body = document.body;

    // Limpiar temas de tiempo
    body.classList.remove('day-theme', 'sunset-theme', 'night-theme');

    if (hour >= 6 && hour < 18) {
        body.classList.add('day-theme');
    } else if (hour >= 18 && hour < 20) {
        // Atardecer: 6 PM a 8 PM
        body.classList.add('sunset-theme');
    } else {
        body.classList.add('night-theme');
    }
}

/**
 * Inicializa los event listeners con debouncing para optimizar solicitudes
 */
function initializeEventListeners() {
    dom.elements.searchBtn.addEventListener('click', handleSearch);
    
    // Debouncing: esperar a que el usuario termine de escribir antes de buscar
    dom.elements.cityInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            if (e.target.value.trim()) {
                handleSearch();
            }
        }, DEBOUNCE_DELAY);
    });
    
    dom.elements.cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            clearTimeout(searchTimeout);
            handleSearch();
        }
    });
    
    // Evento para limpiar caché manualmente
    const clearCacheBtn = document.getElementById('clearCacheBtn');
    if (clearCacheBtn) {
        clearCacheBtn.addEventListener('click', () => {
            weatherService.clearCache();
            alert('✓ Caché limpiado correctamente');
            console.log('Caché limpiado');
        });
    }

    // Evento para volver a la búsqueda múltiple
    if (dom.elements.backToMultipleBtn) {
        dom.elements.backToMultipleBtn.addEventListener('click', () => {
            dom.elements.singleCityView.classList.add('hidden');
            dom.elements.multipleCityView.classList.remove('hidden');
            // Forzar reinicio de animación
            void dom.elements.multipleCityView.offsetWidth;
            dom.elements.multipleCityView.classList.add('view-animate');
        });
    }
}

/**
 * Maneja la búsqueda del clima para una o múltiples ciudades
 * Con optimización de caché y debouncing
 * Soporta búsqueda de múltiples ciudades separadas por coma
 * Ejemplo: "Madrid, Barcelona, Valencia"
 */
async function handleSearch() {
    const input = dom.getCityInput();

    if (!input) {
        dom.showError('Por favor, ingresa al menos una ciudad');
        return;
    }

    try {
        dom.showLoading();
        
        // Limpiar caché expirado periódicamente
        weatherService.cleanCache();
        
        // Verificar si hay múltiples ciudades (separadas por coma)
        const cities = input.split(',').map(c => c.trim()).filter(c => c);
        
        if (cities.length > 1) {
            // Obtener clima para múltiples ciudades simultáneamente
            const results = await weatherService.getWeatherForMultipleCities(cities);
            dom.displayMultipleWeather(results);
        } else {
            // Obtener clima para una sola ciudad
            const data = await weatherService.getWeather(input);
            dom.displayWeather(data.city, data.weather);
        }
        
        dom.clearInput();
    } catch (error) {
        console.error('Error:', error);
        dom.showError(error.message || 'Ocurrió un error al obtener el clima');
    }
}
