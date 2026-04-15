# Auditoría de Dependencias y Licencias 📦🔍

## ¿Por Qué Es Importante?

Antes de agregar cualquier librería a tu proyecto, debes verificar:
1. ✅ **¿Qué licencia tiene?** (GPL, MIT, Apache, etc.)
2. ✅ **¿Hay conflictos con tu licencia?** (Tu proyecto usa MIT)
3. ✅ **¿Es segura?** (¿Mantenida? ¿Vulnerabilidades conocidas?)
4. ✅ **¿Cuál es el tamaño?** (¿Impacto en performance?)
5. ✅ **¿Dependencias anidadas?** (¿Arrastran librerías problemáticas?)

---

## Caso: `weather-charting-tool`

Si quieres agregar:
```javascript
import ChartLibrary from 'weather-charting-tool';
```

### Preguntas Críticas a Hacer

#### 1. **¿Qué licencia utiliza esta librería?**

```bash
# Opción A: Buscar en NPM
npm info weather-charting-tool
# Buscar "license" en el output

# Opción B: Ver en GitHub
# https://github.com/usuario/weather-charting-tool
# Buscar archivo LICENSE en raíz

# Opción C: Usar herramienta automática
npm install -g license-report
license-report --package weather-charting-tool
```

**Ejemplo de salida:**
```
weather-charting-tool@2.1.0
├── License: GPL-3.0
├── Repository: https://github.com/user/weather-charting-tool
└── Maintainer: user@example.com
```

#### 2. **¿Hay conflictos de licencia con mi proyecto?**

Tu proyecto usa: **MIT License**

**Matriz de Compatibilidad:**

```
TU PROYECTO: MIT (permisivo)
    ↓
¿QUÉ LICENCIA TIENE LA LIBRERÍA?

├─ MIT, Apache 2.0, BSD, ISC ✅ COMPATIBLE
│  └─ Puedes usarla en comercial, mismo que tu proyecto
│
├─ Creative Commons (AWAL, BY-SA) ⚠️ CUIDADO
│  └─ Requiere atribución explícita
│
├─ LGPL, MPL, CDDL ❌ PROBLEMAS
│  └─ Si modificas código, DEBES compartir cambios
│
└─ GPL-2.0, GPL-3.0 ❌ CONFLICTO GRAVE
   └─ FUERZA tu proyecto a ser GPL también
      (Incompatible con comercial sin estrategia)
```

---

## Escenario Específico: weather-charting-tool (Ejemplo)

### ❌ SI FUERA GPL-3.0:

```
Tu proyecto MIT
      +
weather-charting-tool GPL-3.0
      =
CONFLICTO: Deriva de licencia MIT → GPL-3.0
```

**Problemas:**
- GPL-3.0 es "virale" (heredado)
- Si integras GPL-3.0, TODO tu proyecto debe ser GPL
- No puedes vender versión cerrada
- Debes compartir código fuente siempre

**Soluciones:**
1. ❌ Rechazar la librería → Buscar alternativa MIT
2. ✅ Cambiar tu proyecto a GPL-3.0 → Si tienes libertad legal
3. ⚠️ Backend proxy → GPL en backend, MIT en frontend

### ✅ SI FUERA MIT/Apache/BSD:

```
Tu proyecto MIT
      +
weather-charting-tool MIT
      =
✅ COMPATIBLE: Ambos permisivos, puedes comercializar
```

**Requesito único:** Incluir el LICENSE original de la librería

---

## Herramientas para Auditoría Automática

### 1. npm audit (Seguridad)

```bash
cd tu-proyecto
npm audit

# Output ejemplo:
# 0 vulnerabilities detected ✅
# o
# 3 vulnerabilities found ❌
```

### 2. license-report (Licencias)

```bash
# Instalar globalmente
npm install -g license-report

# Ejecutar
license-report --package weather-charting-tool

# Output ejemplo:
weather-charting-tool@2.1.0
├── License: MIT
├── Publisher: https://github.com/user/weather-charting-tool
└── Copyrights: (c) 2024 Author Name
```

### 3. FOSSA (Análisis completo)

```bash
npm install -g @fossadev/fossa-cli

fossa analyze  # Analiza tu proyecto completo
```

### 4. Black Duck (Enterprise)

Herramienta comercial para análisis exhaustivo (para proyectos críticos)

---

## Checklist: Antes de Agregar Librería

### A. Verificación de Licencia

```javascript
// 1. Obtener información básica
npm info weather-charting-tool

// 2. Buscar LICENSE en repositorio
// https://github.com/username/weather-charting-tool/blob/main/LICENSE

// 3. Verificar package.json
// "license": "MIT" | "GPL-3.0" | etc.
```

### B. Verificación de Compatibilidad

```javascript
// 4. Comparar licencias
MI_LICENCIA: MIT (permisiva, comercial OK)
LIBRERIA:    [Verificar arriba]

COMPATIBLE = ambas permisivas (MIT, Apache, BSD)
o
COMPATIBLE = misma licencia

NO_COMPATIBLE = GPL requiere reciprocidad
```

### C. Verificación de Seguridad

```bash
# 5. Buscar vulnerabilidades
npm audit weather-charting-tool

# 6. Revisar historial de issues
# GitHub → Issues → buscar "security"

# 7. Último commit reciente
# GitHub → Commits → fecha
```

### D. Verificación de Dependencias

```bash
# 8. Ver dependencias anidadas
npm ls weather-charting-tool

# Output:
# weather-charting-tool@2.1.0
# ├── chart-js@3.9.0 ✅ MIT
# ├── moment@2.29.0 ✅ MIT
# └── d3@5.0.0 ❌ ISC (incompatible)
```

### E. Verificación de Tamaño

```bash
# 9. Impacto en bundle
npm bundle weather-charting-tool

# o usar bundlephobia.com
# https://bundlephobia.com/package/weather-charting-tool
```

---

## Caso Real: Agregar ¿Una Librería de Charts?

### Opción 1: Chart.js (RECOMENDADO)

**Verificación:**
```bash
npm info chart.js
# License: MIT ✅
# Size: ~60KB ✅
# Maintained: Sí ✅
# Vulnerabilities: 0 ✅
```

**Evaluación:**
```
Licencia: MIT (permisiva, compatible con tu MIT)
Dependencias: Mínimas
Seguridad: Auditoría OK
Tamaño: Aceptable para web

VEREDICTO: ✅ SEGURO AGREGAR
```

**Implementación:**
```bash
npm install chart.js

# Verificar compatibilidad
npm ls
```

```javascript
// js/utils/chartService.js
import Chart from 'chart.js';

export function createWeatherChart(data) {
    const ctx = document.getElementById('weatherChart').getContext('2d');
    return new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.dates,
            datasets: [{
                label: 'Temperature',
                data: data.temps,
                borderColor: '#FF6B6B'
            }]
        }
    });
}
```

**Documentar en README.md:**
```markdown
## Dependencias

- chart.js@3.0.0 - MIT License
  Used for weather data visualization
```

### Opción 2: D3.js

**Verificación:**
```bash
npm info d3
# License: ISC ⚠️
# Size: ~120KB⚠️
```

**Evaluación:**
```
Licencia: ISC (compatible, pero requiere atribución explícita)
Dependencias: Muchas
Seguridad: OK, pero complejo
Tamaño: Grande

VEREDICTO: ⚠️ FUNCIONA, PERO SOBREINGENIERÍA
```

Recomendación: Chart.js es más ligero para este caso.

---

## Licencia MIT vs Otras

### MIT (Tu proyecto)
```
✅ Comercial: PERMITIDO
✅ Privado: PERMITIDO
✅ Modificar: PERMITIDO
✅ Vender: PERMITIDO
❌ Requiere: Solo incluir LICENSE original
```

### Apache 2.0
```
✅ Compatible con MIT
✅ Explícita sobre patentes
⚠️ Requiere notificar cambios
```

### GPL-2.0 / GPL-3.0
```
❌ Incompatible con MIT comercial
❌ Requiere código fuente abierto
❌ "Viral" - contagia todo el proyecto
⚠️ Usa solo si OK hacerlo GPL
```

### LGPL
```
⚠️ Intermedio entre MIT y GPL
⚠️ Permite uso comercial SI NO MODIFICAS
❌ Si modificas librería, debe ser LGPL
```

---

## Proceso Decisión: Flujograma

```
¿Añadir librería X?
    ↓
┌─ ¿Tiene licencia definida?
├─ NO  → ❌ RECHAZAR (riesgo legal)
│
└─ SÍ ¿Qué licencia es?
   ├─ MIT/Apache/BSD/ISC → ✅ COMPATIBLE
   │   ├─ ¿Seguridad OK?
   │   │  ├─ audit → vulnerabilities=0 ✅
   │   │  └─ → AGREGAR
   │   │
   │   └─ ¿Tamaño razonable?
   │      ├─ < 100KB ✅
   │      └─ → AGREGAR
   │
   ├─ LGPL → ⚠️ CUIDADO
   │   └─ ¿Vas a modificar? 
   │      ├─ NO → USAR COMO-ES
   │      └─ SÍ → RECHAZAR
   │
   └─ GPL-2/3 → ❌ CONFLICTO
       ├─ ¿Puedo cambiar a GPL? → SÍ/NO
       └─ También → RECHAZAR (buscar alternativa MIT)
```

---

## Documentación de Dependencias

### En `package.json`

```json
{
  "dependencies": {
    "chart.js": "^3.9.0"
  }
}
```

### En README.md

```markdown
## External Dependencies

This project uses the following third-party libraries:

| Library | License | Purpose |
|---------|---------|---------|
| chart.js | MIT | Weather data visualization |
| open-meteo-api | (no npm) | Weather data provider |

All licenses are compatible with the MIT license of this project.
For detailed license info, see each project's LICENSE file.
```

### En archivo new: `DEPENDENCIES.md`

```markdown
# Dependencias y Análisis de Licencias

## Producción

### chart.js@3.9.0
- **License**: MIT
- **Author**: Chart.js Contributors
- **Repository**: https://github.com/chartjs/Chart.js
- **Why**: Visualización de datos meteorológicos
- **Compatibility**: ✅ MIT (misma que nuestro proyecto)

## Solo Desarrollo

### webpack@5.x
- **License**: MIT
- **Why**: Bundling
```

---

## Red Flags: Rechazar Librería Si...

- ❌ No tiene licencia definida
- ❌ Licencia restrictiva (GPL) y no quieres cambiar proyecto
- ❌ `npm audit` muestra vulnerabilidades críticas
- ❌ Última actualización > 2 años atrás (abandonada)
- ❌ Muy pocas descargas semanales (poco usado/mantenido)
- ❌ Dependencias anidadas conflictivas
- ❌ Tamaño irrazonable para lo que hace

---

## Para weather-charting-tool Específico

### Paso 1: Investigar

```bash
npm info weather-charting-tool

# Buscar en: https://www.npmjs.com/package/weather-charting-tool
# Verificar:
# - License field
# - GitHub repository link
# - Last publish date
# - Weekly downloads
# - Open issues
```

### Paso 2: Buscar LICENSE

```bash
# GitHub → main/master branch → LICENSE file
# Typical locations:
# - LICENSE
# - LICENSE.md
# - COPYING
```

### Paso 3: Auditar

```bash
# Si existe en npm:
npm install weather-charting-tool

npm audit weather-charting-tool
npm ls weather-charting-tool
```

### Paso 4: Documentar Decisión

```markdown
# Evaluación: weather-charting-tool

**Propósito**: Visualización de gráficos climáticos

**Licencia**: [MIT/GPL/etc]
- Fuente: https://github.com/.../LICENSE
- Verificado: 2026-04-14

**Compatibilidad**: ✅ Compatible con MIT
- Explicación: [si es necesaria]

**Seguridad**: ✅ Auditoría OK
- npm audit: 0 vulnerabilities
- Last update: [fecha]

**Decisión**: AGREGAR ✅

**Acciones**:
1. npm install weather-charting-tool --save
2. Actualizar DEPENDENCIES.md
3. Actualizar README.md con nueva dependencia
4. Incluir LICENSE de la librería en documentación
```

---

## Comandos Rápidos de Referencia

```bash
# Ver licencia de una librería
npm info LIBRERIA | grep license

# Auditar seguridad
npm audit

# Audit específica de librería
npm audit LIBRERIA

# Ver árbol de dependencias
npm ls

# Ver tamaño antes de instalar
# Ir a: https://bundlephobia.com/package/LIBRERIA

# Instalar con documentación de licencia
npm install LIBRERIA
npm info LIBRERIA > libreria-info.txt

# Verificar vulnerabilidades críticas
npm audit --audit-level=critical
```

---

## Resumen: Decisión Final

**Antes de `import ChartLibrary from 'weather-charting-tool'`:**

1. ✅ **Licencia**: Verificar es MIT/Apache/BSD (no GPL)
2. ✅ **Seguridad**: `npm audit` = 0 vulnerabilities
3. ✅ **Tamaño**: Razonable para funcionalidad
4. ✅ **Mantenimiento**: Última actualización reciente
5. ✅ **Documentar**: Actualizar README.md y DEPENDENCIES.md

**Si TODO es ✅**: Proceder con confianza ✨

**Si hay ❌**: Buscar alternativa o ajustar estrategia
