# Guía: Almacenamiento Seguro de Claves de API 🔐

## 1. Estado Actual de Tu Aplicación

### ✅ Tu App Es Segura (Sin API Keys)

Tu Weather App usa **Open-Meteo**, que es especial:

```javascript
// ✅ SEGURO: No requiere autenticación
const baseUrl = 'https://geocoding-api.open-meteo.com/v1/search';

// ❌ Si necesitara API key, NUNCA lo hagas así:
// const apiKey = 'sk_live_abc123...'; // ¡EXPUESTO!
```

**Por qué es importante:** Las claves de API en código fuente expuesto:
- Se pueden extraer del JavaScript compilado
- Son visibles en el historial de Git
- Pueden ser encontradas por bots de scraping
- Podrían permitir acceso no autorizado

---

## 2. Mejores Prácticas por Escenario

### Escenario A: Aplicación Frontend Pura (Tu Caso)

Si **DEBES** usar una API que require clave de API en frontend:

#### ❌ NUNCA Hagas Esto:
```javascript
// ❌ INSEGURO: Clave expuesta en código
const API_KEY = 'sk_live_12345abcde';
const response = await fetch(`https://api.example.com/weather?key=${API_KEY}`);
```

#### ✅ HAZLO ASÍ: Backend Proxy

**Arquitectura recomendada:**
```
Frontend (tu HTML/JS)
         ↓
    tu-backend (Node.js/Python)
         ↓
    API externa (con clave protegida)
```

**Paso 1: Crea un backend simple**
```javascript
// backend/server.js (Node.js + Express)
const express = require('express');
const fetch = require('node-fetch');
const app = express();

// La clave está en Variables de Entorno (nunca en código)
const API_KEY = process.env.WEATHER_API_KEY;

app.get('/api/weather', async (req, res) => {
    const { lat, lon } = req.query;
    
    // El frontend NUNCA ve la clave
    const response = await fetch(
        `https://api-provider.com/weather?lat=${lat}&lon=${lon}&key=${API_KEY}`
    );
    
    const data = await response.json();
    res.json(data);
});

app.listen(3000);
```

**Paso 2: Tu frontend usa el proxy**
```javascript
// js/api/weatherService.js
async function getWeather(city) {
    // Llamamos a TU backend, no a la API externa directamente
    const response = await fetch(`/api/weather?city=${city}`);
    return response.json();
}
```

**Paso 3: Configura Variables de Entorno**
```bash
# .env (nunca en git)
WEATHER_API_KEY=sk_live_abc123xyz789

# .gitignore
.env
node_modules/
```

---

### Escenario B: Si JavaScript Debe Acceder Directamente

**Caso:** API que permite CORS sin autenticación

#### Patrón Seguro: Rate Limiting + CORS

```javascript
// 1. Configure CORS validaci en el backend
// (Si tienes control del servidor)

// 2. En frontend: Implementa rate limiting
const apiCallLimiter = {
    lastCall: 0,
    minInterval: 1000, // 1 segundo
    
    async call(url) {
        const now = Date.now();
        if (now - this.lastCall < this.minInterval) {
            throw new Error('Too many requests');
        }
        this.lastCall = now;
        return fetch(url);
    }
};

// 3. Uso
try {
    const response = await apiCallLimiter.call('https://api.open-meteo.com/...');
} catch (e) {
    console.error('Rate limit exceeded');
}
```

---

## 3. Almacenamiento Seguro de Datos Sensibles

### 🔴 NUNCA Almacenes Así:

```javascript
// ❌ NUNCA - Visible en código fuente
const apiKey = 'sk_live_12345';

// ❌ NUNCA - localStorage (accesible por XSS)
localStorage.setItem('apiKey', 'sk_live_12345');

// ❌ NUNCA - sessionStorage (ligeramente mejor, pero no seguro)
sessionStorage.setItem('apiKey', 'sk_live_12345');

// ❌ NUNCA - Cookies sin flags (accesibles por JavaScript)
document.cookie = 'apiKey=sk_live_12345';

// ❌ NUNCA - Variables globales
window.API_KEY = 'sk_live_12345';
```

**Por qué son inseguras:**
| Método | Riesgo | Acceso |
|--------|--------|--------|
| Código fuente | Git público | Cualquiera que clonee |
| `localStorage` | XSS attack | JavaScript ejecutado en página |
| `sessionStorage` | XSS attack | JavaScript ejecutado en página |
| Cookie sin flags | XSS + CSRF | Cualquier script malicioso |
| Variable global | XSS attack | Código malicioso en página |

### 🟢 Métodos Seguros:

#### Opción 1: Backend Proxy (RECOMENDADO)
```
Cliente Frontend
    ↓ (HTTPS)
Backend Seguro (Node, Python, etc.)
    ↓ (API_KEY aquí, nunca expuesta)
API Externa
```

**Ejemplo implementación:**
```python
# backend/app.py (Flask + Python)
from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
import os

app = Flask(__name__)
CORS(app)

API_KEY = os.environ.get('WEATHER_API_KEY')

@app.route('/api/weather', methods=['GET'])
def get_weather():
    city = request.args.get('city')
    
    # Backend hace la llamada, frontend no ve la clave
    response = requests.get(
        f'https://api.weatherprovider.com/forecast',
        params={'city': city, 'key': API_KEY}
    )
    
    return jsonify(response.json())

if __name__ == '__main__':
    app.run(debug=False)  # Nunca debug=True en producción
```

#### Opción 2: Servidor Seguro de Tokens
```javascript
// Si necesitas tokens en frontend uso frontend:

// 1. Servidor emite tokens temporales (sin exponerlos)
async function requestAuthToken() {
    const response = await fetch('/auth/token', {
        method: 'POST',
        credentials: 'include' // Envía cookies seguras
    });
    
    const { token } = await response.json();
    
    // El token es de CORTA duración (minutos, no días)
    // Se guarda en memoria, no en storage
    return token;
}

// 2. Usa el token en memoria
let authToken = null;

async function makeApiCall() {
    if (!authToken) {
        authToken = await requestAuthToken();
    }
    
    const response = await fetch('https://api.example.com/data', {
        headers: { 'Authorization': `Bearer ${authToken}` }
    });
    
    return response.json();
}

// 3. Limpia al desconectarse
window.addEventListener('beforeunload', () => {
    authToken = null; // Se pierde al cerrar/navegar
});
```

#### Opción 3: Cookies Seguras (HTTPOnly)
```javascript
// Backend set cookie segura:
res.cookie('apiToken', token, {
    httpOnly: true,      // ✅ No accesible desde JavaScript
    secure: true,        // ✅ Solo HTTPS
    sameSite: 'Strict',  // ✅ Protección CSRF
    maxAge: 3600000      // ✅ 1 hora
});

// Frontend: No puede acceder (HTTPOnly)
// Pero browsers la envían automáticamente

// Llamada API (cookie se envía automáticamente)
const response = await fetch('/api/data', {
    credentials: 'include' // Incluye cookies
});
```

---

## 4. Mejores Prácticas Generales

### A. Variables de Entorno

**Producción (Ejemplo en Vercel/Netlify):**
```
Dashboard → Settings → Environment Variables
REACT_APP_API_ENDPOINT=https://api.example.com
REACT_APP_PUBLIC_KEY=pk_live_12345  // Solo si es público
```

**No expongas datos sensibles:**
```javascript
// ✅ Está bien (es pública)
const PUBLIC_KEY = process.env.REACT_APP_PUBLIC_KEY;

// ❌ NUNCA (solo en backend)
const SECRET_KEY = process.env.REACT_APP_SECRET_KEY;
```

### B. Content Security Policy (CSP)

```html
<!-- En <head> de index.html -->
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self'; 
               connect-src 'self' https://api.example.com; 
               style-src 'self' 'unsafe-inline'">
```

**Protege contra:**
- Inyección de scripts maliciosos
- Llamadas a dominios no autorizados
- XSS attacks

### C. HTTPS Siempre

```javascript
// ✅ Correcto
if (window.location.protocol !== 'https:') {
    console.warn('⚠️ HTTPS no está habilitado');
    // En producción, fuerza HTTPS
    window.location.protocol = 'https';
}

// O redirige automáticamente
if (location.protocol !== 'https:') {
    location.href = 'https:' + window.location.href.substring(window.location.protocol.length);
}
```

### D. Validación del Lado del Cliente

```javascript
// Validar entrada antes de enviar
function sanitizeInput(input) {
    // Remover caracteres peligrosos
    return input
        .trim()
        .replace(/[<>\"']/g, '') // Remover caracteres especiales
        .substring(0, 100); // Limitar longitud
}

async function searchCity(cityName) {
    const sanitized = sanitizeInput(cityName);
    
    if (!sanitized) {
        throw new Error('Invalid input');
    }
    
    // Continuar con búsqueda
    return fetch(`/api/weather?city=${encodeURIComponent(sanitized)}`);
}
```

---

## 5. Para Tu Weather App: Guía de Mejora

Si en futuro integras una API con clave:

### Paso 1: Implementa Backend Simple
```javascript
// backend/weatherProxy.js
const express = require('express');
const app = express();

app.get('/api/weather/:city', async (req, res) => {
    const { city } = req.params;
    
    // API_KEY nunca sale del servidor
    const response = await fetch(
        `https://api.provider.com/weather?city=${city}&key=${process.env.API_KEY}`
    );
    
    res.json(await response.json());
});
```

### Paso 2: Actualiza Frontend
```javascript
// Cambiar de llamar API directa a proxy
async function getWeatherData(city) {
    // Antes: llamaba directa a API con clave
    // Ahora: Llamamos nuestro backend
    const response = await fetch(`/api/weather/${encodeURIComponent(city)}`);
    return response.json();
}
```

### Paso 3: Configura Variables de Entorno
```bash
# .env
API_KEY=sk_live_xxxxxxxxxxxx

# Deploy a Vercel/Heroku
heroku config:set API_KEY=sk_live_xxxxxxxxxxxx
```

---

## 6. Checklist de Seguridad ✅

- [ ] **Nunca comitas claves de API a Git**
  ```bash
  git add .env
  # Resultado: RemoteRejected: Permission denied
  ```

- [ ] **Usa `.gitignore` apropiadamente**
  ```
  .env
  .env.local
  *.key
  secrets/
  ```

- [ ] **Implementa backend proxy si necesitas claves**

- [ ] **Usa HTTPS siempre** (localhost excepto desarrollo)

- [ ] **Configura CORS restrictivo**

- [ ] **Implementa rate limiting**

- [ ] **Usa cookies HTTPOnly para tokens**

- [ ] **Valida entrada en servidor** (no solo cliente)

- [ ] **Añade CSP headers**

- [ ] **Rota tokens regularmente**

- [ ] **Audita logs** en busca de exposición

---

## 7. Recursos Recomendados

- **OWASP Top 10:** https://owasp.org/www-project-top-ten/
- **MDN Web Security:** https://developer.mozilla.org/docs/Web/Security
- **CWE-798 (Hardcoded Credentials):** https://cwe.mitre.org/data/definitions/798.html

---

## Conclusión

**Para tu Weather App actual:**
- ✅ Already secure (sin API keys)
- ✅ Solo datos públicos
- ✅ No almacena credenciales

**Si en el futuro usas API con claves:**
- 🛡️ Implementa backend proxy
- 🛡️ Variables de entorno
- 🛡️ Cookies HTTPOnly
- 🛡️ HTTPS + CSP

**La regla de oro:** Si es secreto, no vuelques en frontend. ¡Protégelo en el backend!
