# Seguridad 🔐

## Políticas de Seguridad de Weather App

### 1. Reporte de Vulnerabilidades

Si encuentras una vulnerabilidad de seguridad, **POR FAVOR no la reportes públicamente**. En su lugar:

1. ✉️ Envía un email descubriendo el problema (aunque no incluyas detalles específicos en issues públicos)
2. 📋 Proporciona pasos para reproducir
3. ⏰ Dale tiempo para un fix antes de divulgación pública

Nos comprometemos a:
- ✅ Responder en 48 horas
- ✅ Releaser un fix en máximo 2 semanas
- ✅ Crédito público opcional (tu nombre/sitio web)

### 2. Prácticas de Seguridad Implementadas

#### A. Validación de Entrada
```javascript
// ✅ Los nombres de ciudades se validan y codifican
const cityName = encodeURIComponent(input);

// ✅ Se filtran búsquedas vacías
if (!input.trim()) throw new Error('Ciudad requerida');
```

#### B. Comunicación Segura
- ✅ HTTPS con Open-Meteo (conexión cifrada)
- ✅ Sin fallback a HTTP
- ✅ Validación de certificados SSL/TLS

#### C. Gestión de Memoria
```javascript
// ✅ Caché con expiración automática (10 minutos)
// ✅ Botón "Limpiar caché" para limpieza manual
// ✅ Sin almacenamiento persistente entre sesiones
```

#### D. Protección Contra Ataques Comunes

| Ataque | Mitigación |
|--------|-----------|
| **XSS** | Uso de `.textContent` en lugar de `.innerHTML` |
| **CSRF** | API sin estado (stateless), sin cookies |
| **Injection** | Input validado con `encodeURIComponent()` |
| **Privacidad** | Sin almacenamiento persistente |
| **Tracking** | Sin cookies, sin analytics, sin pixeles |

### 3. Dependencias Externas

#### Open-Meteo API
- ✅ Código abierto (verificable)
- ✅ Sin credenciales requeridas
- ✅ Servidor confiable (usado por miles)
- ✅ HTTPS obligatorio en todas las solicitudes

**Verificar seguridad de Open-Meteo:**
```bash
# El sitio tiene certificado SSL válido
curl -I https://api.open-meteo.com
# → HTTP/2 200
```

### 4. Content Security Policy (CSP)

Recomendación para despliegue en producción:

```html
<!-- En el <head> de index.html -->
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self'; 
               connect-src 'self' https://geocoding-api.open-meteo.com https://api.open-meteo.com; 
               style-src 'self' 'unsafe-inline'; 
               img-src 'self'">
```

### 5. CORS (Intercambio de Recursos entre Orígenes)

Open-Meteo permite CORS desde cualquier origen (by design, para máxima accesibilidad):
```
Access-Control-Allow-Origin: *
```

**Implicación de seguridad:**
- ✅ Seguro: La API es pública y sin autenticación
- ✅ Solo declara datos ya públicos
- ✅ Sin peligro de exposición de credenciales

### 6. Vulnerabilidades Conocidas y Mitigaciones

#### Ninguna vulnerabilidad crítica identificada

El proyecto es pequeño y simple, lo que inherentemente reduce la superficie de ataque:
- 📝 ~200 líneas de código totales
- 🎯 Propósito único y enfocado
- ❌ Sin dependencias npm complejas

### 7. Comprobaciones de Seguridad Regulares

Para mantener la seguridad, recomendamos:

**Para desenvolvedores:**
```bash
# Verificar dependencias (si las hay)
npm audit

# Revisar console logs en producción
grep console js/**/*.js

# Validar HTTPS en todas las URLs
grep "http://" js/**/*.js  # No debe tener resultados
```

**Para usuarios:**
```javascript
// Verificar que el sitio usa HTTPS
window.location.protocol === 'https:' // Debe ser true
```

### 8. Datos Sensibles en Caché

**¿Qué se guarda en caché?**
```javascript
{
  "Madrid,Spain": {
    lat: 40.4168,
    lon: -3.7038,
    name: "Madrid",
    country: "Spain",
    timestamp: 1713052000000
  }
}
```

**Análisis:**
- 🟢 PÚBLICO: Nombres de ciudades
- 🟢 PÚBLICO: Coordenadas (información geográfica)
- 🟢 PÚBLICO: Datos meteorológicos
- 🟢 ANÓNIMO: Timestamp de acceso (no se guarda con identidad)

**Riesgo:** ⚠️ BAJO
- No hay información personal identificable (PII)
- Las coordenadas son aproximadas (4 decimales = ~11 metros)
- El caché está protegido por sandboxing del navegador

### 9. Auditoría de Seguridad para Producción

Antes de desplegar a producción, verifica:

**Checklist:**
- [ ] HTTPS habilitado en servidor
- [ ] CSP headers configurados
- [ ] Headers de seguridad adicionales (X-Content-Type-Options, etc.)
- [ ] Logs de error no exponen detalles técnicos
- [ ] Tests de penetración realizados
- [ ] PRIVACY.md y LICENSE visibles
- [ ] Versión de dependencias actualizada

### 10. Soporte de Seguridad

Para preguntas de seguridad:
1. Revisa este archivo (SECURITY.md)
2. Consulta PRIVACY.md para privacidad
3. Revisa el código fuente (todo es transparent)

---

## Troubleshooting: Error CORS

Si encuentras un error como:
```
Unsafe attempt to load URL http://localhost:8080/
from frame with URL chrome-error://chromewebdata/
```

Consulta:
- **[CORS_QUICK_FIX.md](CORS_QUICK_FIX.md)** - Solución en 30 segundos
- **[CORS_TROUBLESHOOTING.md](CORS_TROUBLESHOOTING.md)** - Guía completa con explicación

### Causa Común

Abriste `index.html` como `file://` en lugar de `http://`. 

**Solución:** Usa un servidor local (Live Server, Python, o Node.js)

---

## Recursos Adicionales

Para información completa sobre seguridad, APIs, y gestión de dependencias:

### Seguridad de APIs y Datos Sensibles

- **[SECURE_API_GUIDE.md](SECURE_API_GUIDE.md)** - Guía completa de seguridad:
  - Por qué tu app actual es segura (sin API keys)
  - Mejores prácticas para diferentes escenarios
  - Patrones de backend proxy
  - Variables de entorno
  - Cookies seguras (HTTPOnly)
  - Almacenamiento seguro de tokens
  - Validación de entrada

- **[API_SECURITY_EXAMPLES.md](API_SECURITY_EXAMPLES.md)** - Ejemplos prácticos implementables:
  - Backend Node.js completo con todas las validaciones
  - Frontend que usa proxy seguro
  - Configuración por entorno (desarrollo/producción)
  - Security headers para Nginx
  - Ejemplos de testing de seguridad

### Auditoría de Dependencias y Licencias

- **[DEPENDENCY_AUDIT.md](DEPENDENCY_AUDIT.md)** - Antes de agregar librerías:
  - Herramientas para auditoría automática
  - Checklist de verificación
  - Red flags: cuándo rechazar dependencias
  - Documentación de dependencias
  - Caso real: agregar chart.js vs d3.js

- **[LICENSE_COMPATIBILITY_Q&A.md](LICENSE_COMPATIBILITY_Q&A.md)** - Preguntas críticas:
  - ¿Qué licencia utiliza esta librería?
  - ¿Existen conflictos con uso comercial?
  - 5 estrategias para resolver conflictos
  - Matriz completa de compatibilidad de licencias
  - Script automático de auditoría

---

**Weather App toma la seguridad en serio.** ✅ Transparencia total. Auditoría abierta. Comunidad confiable.
