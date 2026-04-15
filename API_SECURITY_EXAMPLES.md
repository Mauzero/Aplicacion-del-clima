# Ejemplos Prácticos: Almacenamiento Seguro de Datos Sensibles

## 1. Backend Proxy - Ejemplo Completo Node.js

### Estructura del Proyecto
```
weather-app-secure/
├── frontend/
│   ├── index.html
│   ├── js/
│   └── css/
├── backend/
│   ├── server.js
│   ├── .env
│   ├── .gitignore
│   └── package.json
└── README.md
```

### Backend: `backend/server.js`

```javascript
const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
require('dotenv').config();
const fetch = require('node-fetch');

const app = express();

// ============================================
// SEGURIDAD: Middleware
// ============================================

// 1. CORS restrictivo (no permitir cualquier origen)
const corsOptions = {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type']
};
app.use(cors(corsOptions));

// 2. Rate limiting (prevenir abuso)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutos
    max: 100, // máximo 100 requests por ventana
    message: 'Too many requests, please try again later',
    standardHeaders: true,
    legacyHeaders: false
});
app.use('/api/', limiter);

// 3. Parseo de JSON seguro
app.use(express.json({ limit: '10kb' })); // Limitar payload

// 4. Headers de seguridad
app.use((req, res, next) => {
    res.set('X-Content-Type-Options', 'nosniff');
    res.set('X-Frame-Options', 'DENY');
    res.set('X-XSS-Protection', '1; mode=block');
    next();
});

// ============================================
// VALIDACIÓN
// ============================================

function sanitizeInput(input, maxLength = 100) {
    if (typeof input !== 'string') {
        throw new Error('Invalid input type');
    }
    
    return input
        .trim()
        .substring(0, maxLength)
        .replace(/[<>\"']/g, '') // Remover caracteres peligrosos
        .replace(/[^\w\s\-]/g, ''); // Solo alfanuméricos, espacios, guiones
}

// ============================================
// RUTAS API (SEGURAS)
// ============================================

// Ruta 1: Obtener coordenadas de ciudad
app.get('/api/geocoding/:city', async (req, res) => {
    try {
        // 1. Validar entrada
        const city = sanitizeInput(req.params.city, 50);
        
        if (!city) {
            return res.status(400).json({ error: 'Invalid city name' });
        }
        
        // 2. Llamar API PÚBLICA (Open-Meteo, sin clave)
        const response = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
        );
        
        if (!response.ok) {
            throw new Error('Geocoding API error');
        }
        
        const data = await response.json();
        
        // 3. Retornar solo datos necesarios
        res.json({
            success: true,
            results: data.results || []
        });
        
    } catch (error) {
        console.error('ERROR (geocoding):', error.message);
        res.status(500).json({ 
            error: 'Failed to get coordinates',
            // NUNCA expongas detalles de error en producción
            ...(process.env.NODE_ENV === 'development' && { details: error.message })
        });
    }
});

// Ruta 2: Obtener datos climatológicos
app.get('/api/weather/:lat/:lon', async (req, res) => {
    try {
        const { lat, lon } = req.params;
        
        // Validar que sean números
        const latitude = parseFloat(lat);
        const longitude = parseFloat(lon);
        
        if (isNaN(latitude) || isNaN(longitude)) {
            return res.status(400).json({ error: 'Invalid coordinates' });
        }
        
        // Limitar rango lat/lon
        if (Math.abs(latitude) > 90 || Math.abs(longitude) > 180) {
            return res.status(400).json({ error: 'Coordinates out of range' });
        }
        
        // Llamar API pública
        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&timezone=auto`
        );
        
        if (!response.ok) {
            throw new Error('Weather API error');
        }
        
        const data = await response.json();
        res.json({ success: true, weather: data.current });
        
    } catch (error) {
        console.error('ERROR (weather):', error.message);
        res.status(500).json({ error: 'Failed to get weather data' });
    }
});

// Ruta 3: Ejemplo con API de terceros QUE REQUIERE CLAVE
app.get('/api/premium-weather/:city', async (req, res) => {
    try {
        const city = sanitizeInput(req.params.city);
        
        // ✅ LA CLAVE NUNCA SALE DEL SERVIDOR
        const API_KEY = process.env.PREMIUM_WEATHER_API_KEY;
        
        if (!API_KEY) {
            throw new Error('API key not configured');
        }
        
        const response = await fetch(
            `https://premium-weather-api.com/weather?city=${encodeURIComponent(city)}&key=${API_KEY}`,
            {
                headers: {
                    'User-Agent': 'WeatherApp/1.0'
                }
            }
        );
        
        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }
        
        const data = await response.json();
        
        // ✅ Retornar solo datos seguros (sin exponer estructura interna)
        res.json({
            city: data.city,
            temperature: data.current.temp,
            condition: data.current.condition
        });
        
    } catch (error) {
        console.error('ERROR (premium):', error.message);
        res.status(500).json({ error: 'Service unavailable' });
    }
});

// ============================================
// HEALTH CHECK
// ============================================

app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// ============================================
// ERROR HANDLING
// ============================================

app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ 
        error: 'Internal server error',
        ...(process.env.NODE_ENV === 'development' && { message: err.message })
    });
});

// 404
app.use((req, res) => {
    res.status(404).json({ error: 'Not found' });
});

// ============================================
// INICIAR SERVIDOR
// ============================================

const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

app.listen(PORT, () => {
    console.log(`✓ Server running on port ${PORT} (${NODE_ENV})`);
    console.log(`✓ CORS enabled for: ${corsOptions.origin}`);
});
```

### Backend: `backend/package.json`

```json
{
  "name": "weather-app-backend",
  "version": "1.0.0",
  "description": "Secure backend proxy for weather API",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "express": "^4.18.0",
    "cors": "^2.8.5",
    "express-rate-limit": "^6.0.0",
    "dotenv": "^16.0.0",
    "node-fetch": "^2.6.0"
  },
  "devDependencies": {
    "nodemon": "^2.0.0"
  }
}
```

### Backend: `backend/.env` (NUNCA en Git)

```env
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# APIs con claves (SEGURAS en el backend)
PREMIUM_WEATHER_API_KEY=sk_live_abc123xyz789
MAPBOX_API_KEY=pk_eyJ1IjoidXNlcmlkIn0...
```

### Backend: `backend/.gitignore`

```
node_modules/
.env
.env.local
.env.*.local
npm-debug.log*
yarn-debug.log*
dist/
```

---

## 2. Frontend Seguro

### Archivo: `frontend/js/secureWeatherService.js`

```javascript
/**
 * Servicio seguro que usa backend proxy
 * NUNCA intenta acceder a APIs externas directamente
 * NUNCA almacena claves de API
 */

const secureWeatherService = {
    baseUrl: process.env.REACT_APP_API_URL || 'http://localhost:3000/api',
    
    // Tokens temporales en memoria (no en storage)
    tempToken: null,
    tokenExpiry: null,
    
    /**
     * Obtiene datos de ciudad desde el backend (que a su vez consulta Open-Meteo)
     */
    async getCity(cityName) {
        try {
            // 1. Validar entrada
            if (!cityName || typeof cityName !== 'string') {
                throw new Error('Invalid city name');
            }
            
            // 2. Llamar backend seguro (NO API directa)
            const response = await fetch(
                `${this.baseUrl}/geocoding/${encodeURIComponent(cityName)}`,
                {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    credentials: 'include' // Incluir cookies seguras
                }
            );
            
            // 3. Manejo de errores
            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }
            
            const data = await response.json();
            
            if (!data.success) {
                throw new Error(data.error || 'Unknown error');
            }
            
            return data.results;
            
        } catch (error) {
            console.error('Error fetching city:', error.message);
            throw error;
        }
    },
    
    /**
     * Obtiene clima desde el backend (que a su vez consulta Open-Meteo)
     */
    async getWeather(latitude, longitude) {
        try {
            const response = await fetch(
                `${this.baseUrl}/weather/${latitude}/${longitude}`,
                {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    credentials: 'include'
                }
            );
            
            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }
            
            const data = await response.json();
            
            if (!data.success) {
                throw new Error(data.error || 'Unknown error');
            }
            
            return data.weather;
            
        } catch (error) {
            console.error('Error fetching weather:', error.message);
            throw error;
        }
    },
    
    /**
     * Gestión segura de tokens temporales (en memoria)
     */
    setTemporaryToken(token, expiresInSeconds = 3600) {
        // Guardar en memoria (se pierde al cerrar pestaña)
        this.tempToken = token;
        this.tokenExpiry = Date.now() + (expiresInSeconds * 1000);
    },
    
    getTemporaryToken() {
        // Verificar si el token ha expirado
        if (this.tempToken && this.tokenExpiry && Date.now() > this.tokenExpiry) {
            this.tempToken = null;
            this.tokenExpiry = null;
        }
        return this.tempToken;
    },
    
    clearTemporaryToken() {
        this.tempToken = null;
        this.tokenExpiry = null;
    }
};

// Limpiar tokens al descargar la página
window.addEventListener('beforeunload', () => {
    secureWeatherService.clearTemporaryToken();
});
```

### Archivo: `frontend/js/main-secure.js`

```javascript
/**
 * Main.js seguro que usa el servicio proxy
 */

async function handleSearch() {
    const input = dom.getCityInput();
    
    if (!input) {
        dom.showError('Please enter a city name');
        return;
    }
    
    try {
        dom.showLoading();
        
        // 1. Obtener coordenadas (a través del backend)
        const cities = await secureWeatherService.getCity(input);
        
        if (!cities || cities.length === 0) {
            throw new Error('City not found');
        }
        
        const city = cities[0];
        
        // 2. Obtener clima (a través del backend)
        const weather = await secureWeatherService.getWeather(
            city.latitude,
            city.longitude
        );
        
        // 3. Mostrar resultados
        dom.displayWeather(city, weather);
        dom.clearInput();
        
    } catch (error) {
        console.error('Error:', error);
        dom.showError(error.message || 'Failed to fetch weather');
    } finally {
        dom.hideLoading();
    }
}
```

---

## 3. Configuración de Seguridad para Producción

### Environment-specific Configuration

```javascript
// config/environment.js
const ENV = {
    development: {
        apiUrl: 'http://localhost:3000/api',
        debug: true,
        corsEnabled: true
    },
    production: {
        apiUrl: 'https://api.weather-app.com/api',
        debug: false,
        corsEnabled: false
    }
};

const currentEnv = process.env.NODE_ENV || 'development';
export default ENV[currentEnv];
```

### Security Headers (Nginx Configuration)

```nginx
# nginx.conf
server {
    listen 443 ssl http2;
    server_name api.weather-app.com;
    
    # SSL/TLS
    ssl_certificate /etc/ssl/certs/cert.pem;
    ssl_certificate_key /etc/ssl/private/key.pem;
    
    # Security Headers
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "DENY" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    add_header Content-Security-Policy "default-src 'self'" always;
    
    # Rate limiting
    limit_req_zone $binary_remote_addr zone=api_limit:10m rate=10r/s;
    limit_req zone=api_limit burst=20;
    
    location /api/ {
        proxy_pass http://backend:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

---

## 4. Testing de Seguridad

```javascript
// tests/security.test.js
describe('Security Tests', () => {
    
    test('Should not expose API keys in responses', async () => {
        const response = await fetch('http://localhost:3000/api/weather/40/3');
        const data = await response.json();
        
        // Verificar que no hay claves expuestas
        const responseString = JSON.stringify(data);
        expect(responseString).not.toContain('sk_live_');
        expect(responseString).not.toContain('API_KEY');
    });
    
    test('Should validate input and reject malicious characters', async () => {
        const maliciousInput = '"; DROP TABLE users; --';
        
        const response = await fetch(
            `http://localhost:3000/api/geocoding/${encodeURIComponent(maliciousInput)}`
        );
        
        // No debe ejecutarse SQL injection
        expect(response.status).toBe(200);
        // ... más validaciones
    });
    
    test('Should enforce rate limiting', async () => {
        for (let i = 0; i < 150; i++) {
            await fetch('http://localhost:3000/api/weather/40/3');
        }
        
        const response = await fetch('http://localhost:3000/api/weather/40/3');
        expect(response.status).toBe(429); // Too Many Requests
    });
});
```

---

## Resumen de Seguridad

| Aspecto | ✅ Seguro |
|--------|----------|
| **Claves API** | Backend proxy, variables de entorno |
| **Almacenamiento** | Memoria en lugar de localStorage |
| **Validación** | Entrada sanitizada, límites |
| **Rate Limiting** | 100 req/15min por IP |
| **CORS** | Restringido a frontend permitido |
| **Headers** | CSP, X-Content-Type-Options, etc |
| **HTTPS** | Obligatorio en producción |
| **Errores** | No exponen detalles en producción |
