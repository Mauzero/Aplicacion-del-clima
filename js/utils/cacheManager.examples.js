/**
 * EJEMPLOS DE USO: CacheManager y APICache
 * 
 * Este archivo contiene ejemplos prácticos de cómo usar el gestor de caché
 * con expiración por tiempo en diferentes escenarios.
 */

// ===========================================================================
// EJEMPLO 1: Cache basico para datos simples
// ===========================================================================

console.log('\n=== EJEMPLO 1: Cache basico ===');

const basicCache = new CacheManager({
    defaultTTL: 5 * 60 * 1000, // 5 minutos
    autoClean: true
});

// Guardar datos
basicCache.set('user:1', { id: 1, name: 'Juan', email: 'juan@example.com' });
basicCache.set('user:2', { id: 2, name: 'Maria', email: 'maria@example.com' });

// Recuperar datos
const user1 = basicCache.get('user:1');
console.log('Usuario 1:', user1);

// Verificar si existe
if (basicCache.has('user:1')) {
    console.log('OK: user:1 existe en cache');
}

// Mostrar estadisticas
console.log('Estadisticas:', basicCache.getStats());

// ===========================================================================
// EJEMPLO 2: Cache con diferentes TTL
// ===========================================================================

console.log('\n=== EJEMPLO 2: Diferentes TTL ===');

const cache = new CacheManager();

// Datos que expiran rapido (1 segundo)
cache.set('temp-data', 'Expira rapido', 1000);

// Datos que expiran mas lentamente (30 minutos)
cache.set('session-token', 'abc123def456', 30 * 60 * 1000);

// Datos con TTL por defecto (10 minutos)
cache.set('config', { theme: 'dark', language: 'es' });

console.log('Datos inmediatamente:', {
    temp: cache.get('temp-data'),
    token: cache.get('session-token')
});

// Despues de 2 segundos, temp-data habra expirado
setTimeout(() => {
    console.log('Despues de 2 segundos:');
    console.log('  temp-data:', cache.get('temp-data'), '(expirado)');
    console.log('  session-token:', cache.get('session-token'), '(aun valido)');
}, 2000);

// ===========================================================================
// EJEMPLO 3: getOrFetch para operaciones asincronicas
// ===========================================================================

console.log('\n=== EJEMPLO 3: getOrFetch (Async) ===');

const userCache = new CacheManager({ defaultTTL: 2 * 60 * 1000 });

async function fetchUserFromAPI(userId) {
    console.log(`  Obteniendo usuario ${userId} de la API...`);
    // Simular solicitud a API
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
        id: userId,
        name: `Usuario ${userId}`,
        avatar: `https://api.example.com/avatars/${userId}.jpg`,
        createdAt: new Date().toISOString()
    };
}

async function demonstrateGetOrFetch() {
    console.log('Primera llamada (obtiene de API):');
    const time1 = performance.now();
    const user1 = await userCache.getOrFetch('user:123', () => fetchUserFromAPI(123));
    console.log(`  Tiempo: ${(performance.now() - time1).toFixed(2)}ms`);
    console.log('  Datos:', user1);
    
    console.log('\nSegunda llamada (obtiene de cache):');
    const time2 = performance.now();
    const user2 = await userCache.getOrFetch('user:123', () => fetchUserFromAPI(123));
    console.log(`  Tiempo: ${(performance.now() - time2).toFixed(2)}ms (mas rapido!)`);
    console.log('  Mismos datos:', user2);
}

// Descomenta para ejecutar (requiere async)
// await demonstrateGetOrFetch();

// ===========================================================================
// EJEMPLO 4: APICache para solicitudes HTTP
// ===========================================================================

console.log('\n=== EJEMPLO 4: APICache ===');

const apiCache = new APICache({
    defaultTTL: 3 * 60 * 1000, // 3 minutos para datos de API
    maxSize: 100
});

async function demonstrateAPICache() {
    try {
        // Primera llamada: descarga de la API
        console.log('Primera llamada (API):');
        const post1 = await apiCache.fetch(
            'https://jsonplaceholder.typicode.com/posts/1',
            { method: 'GET' }
        );
        console.log(`  Post ID: ${post1.id}, Titulo: ${post1.title.substring(0, 40)}...`);
        
        // Segunda llamada: desde cache
        console.log('\nSegunda llamada (Cache):');
        const post2 = await apiCache.fetch(
            'https://jsonplaceholder.typicode.com/posts/1',
            { method: 'GET' }
        );
        console.log(`  Datos identicos (del cache)`);
        
        // Mostrar estadisticas
        console.log('\nEstadisticas de APICache:');
        console.log(apiCache.getStats());
        
        // Invalidar cache
        console.log('\nInvalidando cache para POST /posts/*...');
        const invalidated = apiCache.invalidate('POST:**/posts/**');
        console.log(`  Entradas invalidadas: ${invalidated}`);
        
    } catch (error) {
        console.log('  (Nota: Requiere conexion a internet para este ejemplo)');
    }
}

// Descomenta para ejecutar
// await demonstrateAPICache();

// ===========================================================================
// EJEMPLO 5: Estrategias de reemplazo (LRU vs FIFO)
// ===========================================================================

console.log('\n=== EJEMPLO 5: Estrategias de reemplazo ===');

const lruCache = new CacheManager({
    maxSize: 3,
    strategy: 'LRU',
    autoClean: false
});

console.log('Cache LRU (max 3 entradas):');
lruCache.set('a', 'valor-a');
lruCache.set('b', 'valor-b');
lruCache.set('c', 'valor-c');
console.log('  Almacenado: a, b, c');

// Acceder a 'a' para marcarlo como recientemente usado
lruCache.get('a');

// Agregar nuevo elemento (se eliminara 'b' porque es menos usado recientemente)
lruCache.set('d', 'valor-d');
console.log('  Despues de agregar d: a existe?', lruCache.has('a'), ', b existe?', lruCache.has('b'));

// ===========================================================================
// EJEMPLO 6: Obtener reporte detallado
// ===========================================================================

console.log('\n=== EJEMPLO 6: Reporte detallado ===');

const reportCache = new CacheManager({ defaultTTL: 10 * 60 * 1000 });

reportCache.set('user:1', { name: 'Juan' });
reportCache.set('post:1', { title: 'Mi primer post' });
reportCache.set('comment:1', { text: 'Buen post!' });

// Acceder a algunos elementos
reportCache.get('user:1');
reportCache.get('user:1');
reportCache.get('post:1');

const report = reportCache.getReport();
console.log('Reporte completo:');
console.log(JSON.stringify(report, null, 2));

// ===========================================================================
// EJEMPLO 7: Caso real - Cache de datos de clima (como en weather-app)
// ===========================================================================

console.log('\n=== EJEMPLO 7: Cache para Weather App ===');

const weatherCache = new CacheManager({
    defaultTTL: 10 * 60 * 1000, // 10 minutos para datos meteorologicos
    autoClean: true,
    maxSize: 50
});

// Simular datos de clima
const weatherData = {
    city: { name: 'Madrid', country: 'Espana' },
    weather: { temperature: 22, humidity: 65, windSpeed: 12 },
    timestamp: new Date().toISOString()
};

weatherCache.set('weather:Madrid', weatherData);
weatherCache.set('weather:Barcelona', { city: { name: 'Barcelona' }, temperature: 20 });

console.log('Datos de clima almacenados:');
console.log('  Madrid:', weatherCache.get('weather:Madrid'));
console.log('  Barcelona:', weatherCache.get('weather:Barcelona'));

console.log('\nEstadisticas de cache de clima:');
const weatherStats = weatherCache.getStats();
console.log(`  Hits: ${weatherStats.hits}, Misses: ${weatherStats.misses}`);
console.log(`  Tasa de aciertos: ${weatherStats.hitRate}`);
console.log(`  Entradas: ${weatherStats.size}/${weatherStats.maxSize}`);

// ===========================================================================
// EJEMPLO 8: Limpieza manual y automatica
// ===========================================================================

console.log('\n=== EJEMPLO 8: Limpieza de cache ===');

const cleanCache = new CacheManager({
    defaultTTL: 2000, // 2 segundos
    autoClean: false // sin limpieza automatica
});

cleanCache.set('temp:1', 'data1');
cleanCache.set('temp:2', 'data2');
cleanCache.set('temp:3', 'data3');

console.log('Antes de limpiar:', cleanCache.getStats().size, 'entradas');

// Esperar a que expire
setTimeout(() => {
    console.log('\nDespues de expirar (antes de limpiar):', cleanCache.getStats().size, 'entradas');
    const cleaned = cleanCache.cleanExpired();
    console.log('Elementos eliminados:', cleaned);
    console.log('Despues de limpiar:', cleanCache.getStats().size, 'entradas');
}, 2100);

// ===========================================================================
// EJEMPLO 9: Uso con modulos Node.js
// ===========================================================================

console.log('\n=== EJEMPLO 9: Con Node.js ===');
console.log(`
En Node.js, puedes importar el modulo asi:

const { CacheManager, APICache } = require('./cacheManager.js');

const cache = new CacheManager();
const apiCache = new APICache();

await apiCache.fetch('https://api.example.com/data');
`);

console.log('\nEjemplos completados');
