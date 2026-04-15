# Aplicación del Clima ☀️

Una aplicación web simple y elegante para consultar el clima de cualquier ciudad usando la API gratuita de Open-Meteo.

## 🚀 Inicio Rápido

### ¿Primer uso?
→ Lee **[GETTING_STARTED.md](GETTING_STARTED.md)** (3 minutos)

### ¿Recibiste error CORS?
→ Lee **[CORS_QUICK_FIX.md](CORS_QUICK_FIX.md)** (30 segundos)

## Características

- 🔍 Búsqueda de clima por nombre de ciudad
- 🌡️ Muestra temperatura actual, sensación térmica y descripción del clima
- 💧 Información sobre humedad y presión
- 💨 Velocidad del viento en tiempo real
- 🎨 Interfaz moderna y responsive
- 📱 Funciona perfectamente en dispositivos móviles
- 🆓 Sin requiere API key (usa Open-Meteo)

## Estructura del Proyecto

```
weather-app/
├── index.html              # Estructura HTML
├── css/
│   └── styles.css         # Estilos de la aplicación
├── js/
│   ├── main.js            # Lógica principal
│   ├── api/
│   │   └── weatherService.js  # Servicio de API
│   └── utils/
│       ├── dom.js         # Manipulación del DOM
│       └── formatter.js   # Formateo de datos
├── assets/
│   └── icons/             # Iconos (opcional)
└── README.md              # Este archivo
```

## Cómo Usar

### Opción 1: Live Server (Recomendado)
1. Instala extensión "Live Server" en VS Code
2. Click derecho en `index.html` → "Open with Live Server"
3. Se abrirá en `http://127.0.0.1:5500`

### Opción 2: Scripts Incluidos (Windows)
**Doble-click en:**
- `start-server.bat` (Command Prompt)
- `start-server.ps1` (PowerShell)

### Opción 3: Servidor Local Manual
```bash
# Python
python -m http.server 8000

# Node.js
http-server -p 8000

# O nuestro servidor incluido
node server.js
```
Luego abre: `http://localhost:8000`

### Uso
1. Ingresa el nombre de una ciudad
2. Presiona Enter o haz clic en "Buscar"
3. ¡Disfruta viendo el clima actual!

## API Utilizada

- **Open-Meteo** (https://open-meteo.com/)
  - API de geocodificación para obtener coordenadas
  - API de pronóstico para obtener datos del clima
  - Sin requiere autenticación
  - Libre y disponible para uso comercial

### Requisitos
- Navegador web moderno con soporte para:
  - ES6 (JavaScript moderno)
  - Fetch API
  - CSS Grid y Flexbox

### ⚠️ Importante: Usa un Servidor Local

**NO abras directamente el archivo HTML** (`file://`). Esto causa error CORS.

Usa una de las opciones "Cómo Usar" arriba.

### Troubleshooting

Si recibiste un error como:
```
Unsafe attempt to load URL http://localhost:8080/
from frame with URL chrome-error://chromewebdata/
```

Consulta:
- **[CORS_QUICK_FIX.md](CORS_QUICK_FIX.md)** - Solución rápida (3 opciones)
- **[CORS_TROUBLESHOOTING.md](CORS_TROUBLESHOOTING.md)** - Guía completa

## Características de Código

- ✅ Código modular y bien organizado
- ✅ Separación de responsabilidades (API, formateo, DOM)
- ✅ Manejo robusto de errores
- ✅ Comentarios y documentación en el código
- ✅ Interfaz responsive y accesible

## Seguridad y Mejores Prácticas 🔐

Esta aplicación demuestra mejores prácticas de seguridad:

### Guías Disponibles

- **[SECURE_API_GUIDE.md](SECURE_API_GUIDE.md)** - Guía completa sobre:
  - Almacenamiento seguro de claves de API
  - Mejores prácticas para datos sensibles en JavaScript
  - Patrones de backend proxy
  - Comparación de métodos seguros vs inseguros

- **[API_SECURITY_EXAMPLES.md](API_SECURITY_EXAMPLES.md)** - Ejemplos prácticos:
  - Backend seguro Node.js con validaciones
  - Frontend que consume APIs de forma segura
  - Configuración de seguridad para producción

- **[DEPENDENCY_AUDIT.md](DEPENDENCY_AUDIT.md)** - Auditoría de dependencias:
  - Cómo verificar licencias de librerías
  - Matriz de compatibilidad de licencias
  - Proceso de decisión antes de agregar paquetes
  - Red flags: cuándo rechazar una dependencia

- **[LICENSE_COMPATIBILITY_Q&A.md](LICENSE_COMPATIBILITY_Q&A.md)** - Preguntas críticas:
  - ¿Qué licencia utiliza esta librería?
  - ¿Existen conflictos comerciales?
  - 5 estrategias para resolver conflictos
  - Matriz de compatibilidad detallada

- **[DEPENDENCY_AUDIT_EXAMPLES.md](DEPENDENCY_AUDIT_EXAMPLES.md)** - Ejemplos paso a paso:
  - Auditoría práctica de `weather-charting-tool`
  - Output reales de comandos npm
  - Comparación de librerías seguras vs problemáticas
  - Template para documentar decisiones

- **[DEPENDENCY_AUDIT_QUICK_REFERENCE.md](DEPENDENCY_AUDIT_QUICK_REFERENCE.md)** - Referencia rápida (30 seg):
  - Las 5 preguntas esenciales
  - Matriz de decisión rápida
  - Comandos copy & paste
  - Si hay duda: qué hacer

### Por qué esta app es segura

✅ **No almacena claves de API** (usa Open-Meteo sin autenticación)
✅ **Validación de entrada** contra inyección y XSS
✅ **Sin almacenamiento persistente** de datos sensibles
✅ **HTTPS con verificación de certificados**
✅ **Caché en memoria** con expiración automática
✅ **Sin cookies** de rastreo o analytics

## Desarrollo y Mejoras Futuras

Posibles mejoras:
- [ ] Agregar pronóstico de 5-7 días
- [ ] Guardar ciudades favoritas en localStorage
- [ ] Geolocalización automática
- [ ] Tema oscuro
- [ ] Múltiples idiomas
- [ ] Iconos animados del clima

## Licencia

Este proyecto está bajo la **Licencia MIT**. Consulta el archivo [LICENSE](LICENSE) para más detalles.

```
SPDX-License-Identifier: MIT
```

### Permisos
- ✅ Uso comercial
- ✅ Modificación
- ✅ Distribución
- ✅ Uso privado

### Limitaciones
- ❌ Responsabilidad limitada
- ❌ Garantía limitada

## Política de Privacidad 🔒

Consulta [PRIVACY.md](PRIVACY.md) para conocer:
- Qué información recopilamos
- Cómo se almacenan los datos
- Tu control sobre la privacidad
- Cumplimiento con RGPD, CCPA, LGPD

**Resumen rápido:**
- 🔒 No almacenamos datos persistentemente
- 🔒 TODO se almacena solo en memoria (10 minutos)
- 🔒 Puedes limpiar caché en cualquier momento
- 🔒 HTTPS con Open-Meteo
- 🔒 Sin cookies de rastreo

## Seguridad 🔐

Consulta [SECURITY.md](SECURITY.md) para información sobre:
- Reporte responsable de vulnerabilidades
- Prácticas de seguridad implementadas
- Dependencias externas y su seguridad
- Recomendaciones para producción

## Autor

Creado con ❤️ para aprender JavaScript

---

¡Diviértete programando! 🚀
