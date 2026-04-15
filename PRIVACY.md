# Política de Privacidad 🔒

**Última actualización:** Abril 2026

## 1. Información que Recopilamos

### Datos de Búsqueda
- **Nombres de ciudades** ingresados por el usuario para consultar el clima
- **Coordenadas geográficas** (latitud y longitud) derivadas de las búsquedas
- **Parámetros meteorológicos** solicitados (temperatura, humedad, viento, etc.)

### Datos Técnicos
- No recopilamos datos técnicos adicionales como:
  - Información del navegador
  - Dirección IP
  - ID de dispositivo
  - Cookies de seguimiento

## 2. Dónde se Almacenan los Datos

### Almacenamiento Local (tu navegador/dispositivo)
- **Caché en memoria:** Los datos se almacenan temporalmente solo durante tu sesión actual
- **Duración:** 10 minutos de inactividad (expiración automática)
- **Limpieza:** Se elimina completamente al cerrar el navegador o hacer clic en "Limpiar caché"
- **Seguridad:** No se almacena en `localStorage` ni en base de datos persistente

### No Almacenamos en Nuestros Servidores
- ❌ NO guardamos historiales de búsqueda
- ❌ NO almacenamos datos en bases de datos externas
- ❌ NO creamos perfiles de usuario
- ❌ NO usamos cookies de rastreo

## 3. Terceros y Servicios Externos

### Open-Meteo API
Utilizamos la **Open-Meteo API** (https://open-meteo.com/) para:
- Convertir nombres de ciudades en coordenadas geográficas
- Obtener datos meteorológicos actuales

**Tu privacidad con Open-Meteo:**
- Open-Meteo es un servicio de código abierto y respeta la privacidad
- No requiere registro ni credenciales
- Consulta la [Política de Privacidad de Open-Meteo](https://open-meteo.com/privacy)
- Las solicitudes incluyen solo el nombre de la ciudad o coordenadas

**Lo que se envía a Open-Meteo:**
```javascript
// Ejemplo de solicitud típica:
GET https://geocoding-api.open-meteo.com/v1/search?name=Madrid
GET https://api.open-meteo.com/v1/forecast?latitude=40.1234&longitude=-3.5678
```

**Lo que NO se envía:**
- ❌ Información de tu navegador
- ❌ Dirección IP real (aunque es inherente a cualquier petición web)
- ❌ Datos personales
- ❌ Historial de búsquedas anteriores

## 4. Tus Derechos de Privacidad

### Control Total
- ✅ Puedes limpiar el caché en cualquier momento con el botón "Limpiar caché"
- ✅ No hay seguimiento persistente de tus búsquedas
- ✅ Puedes usar la app en modo privado/incógnito

### Datos que Controlas
- Los datos que escribes (nombres de ciudades) están bajo tu control
- Puedes decidir qué ciudades consultar
- Puedes cerrar la pestaña en cualquier momento para eliminar datos

## 5. Medidas de Seguridad

### Protección Implementada
- 🔒 Coordenadas aproximadas (4 decimales = precisión de ~11 metros)
- 🔒 Expiración automática de caché (10 minutos)
- 🔒 Sin almacenamiento persistente local
- 🔒 Comunicación HTTPS con Open-Meteo

### Lo Que Recomendamos
- Usa la app en navegadores modernos con protecciones de seguridad
- Mantén tu navegador actualizado
- Si preocupación de privacidad es crítica, usa modo incógnito/privado

## 6. Cambios en Esta Política

Esta política puede actualizarse ocasionalmente para:
- Mejorar la precisión de la información
- Reflejar cambios técnicos
- Cumplir con nuevas regulaciones

**Notificación de cambios:**
- Se actualizará la fecha de "Última actualización"
- No enviaremos notificaciones (no tenemos tu email)
- Te recomendamos revisar esta política periódicamente

## 7. Contacto

Si tienes preguntas sobre privacidad:
- Revisa el código fuente en GitHub
- El proyecto es de código abierto, puedes auditarlo directamente

## 8. Cumplimiento Legal

### RGPD (Regulación General de Protección de Datos)
- ✅ No recopilamos datos personales identificables
- ✅ No enfocamos menores de edad específicamente
- ✅ No almacenamos datos entre sesiones

### CCPA (Ley de Privacidad del Consumidor de California)
- ✅ Respetamos la privacidad del consumidor
- ✅ No vendemos datos (no recopilamos datos para vender)
- ✅ Transparencia completa

### LGPD (Ley General de Protección de Datos - Brasil)
- ✅ Máxima transparencia
- ✅ Consentimiento implícito en el uso (al usar es consentimiento)
- ✅ Datos limitados y controlados por el usuario

---

**¡Disfruta usando Weather App con total tranquilidad de privacidad! 🌍**
