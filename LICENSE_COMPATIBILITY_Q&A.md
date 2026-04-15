# Licencias: Preguntas Críticas y Resolución de Conflictos 📋

## Las 5 Preguntas Esenciales

### 1. "¿Qué licencia utiliza esta librería?"

**Cómo investigar:**

```bash
# Método 1: npm registry (rápido)
npm info weather-charting-tool | grep license

# Método 2: package.json deGitHub
curl -s https://raw.githubusercontent.com/user/weather-charting-tool/main/package.json | jq '.license'

# Método 3: Archivo LICENSE directo
curl -s https://raw.githubusercontent.com/user/weather-charting-tool/main/LICENSE | head -20

# Método 4: Sitio de NPM
# Ir a: https://www.npmjs.com/package/weather-charting-tool
# Buscar: "License" en la sidebar derecha
```

**Qué buscar en el output:**

```
BUSCAS:     license: "MIT"
RESULTADO:  ✅ Es MIT

BUSCAS:     license: "GPL-3.0"
RESULTADO:  ⚠️ Conflicto potencial

BUSCAS:     license: "SEE LICENSE IN LICENSE.md"
RESULTADO:  ❌ Demasiado vago, investigar más

BUSCAS:     license: "UNLICENSED"
RESULTADO:  ❌ NO USAR (sin permisos claros)
```

**Respuesta para weather-charting-tool:**

```bash
$ npm info weather-charting-tool | grep license
license: MIT

✅ Aquí sabes: Es MIT
```

---

### 2. "¿Existen conflictos de licencia si uso este código comercialmente?"

**Matriz de Decisión:**

Tu proyecto es **MIT** (permisiva, comercial OK)

```
LICENCIA DE       COMPATIBILIDAD      COMERCIAL    REQUIERE
LA LIBRERÍA       CON MIT

MIT               ✅ 100%             ✅ SÍ        Solo atribución
Apache 2.0        ✅ 100%             ✅ SÍ        Solo atribución
BSD (2/3-clause)  ✅ 100%             ✅ SÍ        Solo atribución
ISC               ✅ 100%             ✅ SÍ        Solo atribución
Creative Commons  ⚠️ 95%              ✅ SÍ        Atribución explícita
(AWAL, BY-SA)

LGPL-2.1/3        ⚠️ 50%              ⚠️ SI/NO     No modificar librería
                                                   (si la modificas, problema)

MPL-2.0           ⚠️ 50%              ⚠️ SI        Solo código MPL debe
                                                   permanecer MPL

CDDL              ⚠️ 50%              ⚠️ SI        Complejo, revisar

GPL-2.0           ❌ 0%               ❌ NO        Tu proyecto se vuelve GPL
GPL-3.0           ❌ 0%               ❌ NO        Tu proyecto se vuelve GPL

AGPL-3.0          ❌ 0%               ❌ NO        Además, requiere SaaS
```

**Decisión Rápida:**

```
¿Licencia de librería es MIT, Apache, BSD, o ISC?
    ├─ SÍ → ✅ SEGURO, usa librería
    └─ NO → Ir a "Resolución de Conflictos"
```

---

### 3. "¿Cuál es la compatibilidad exacta con MIT?"

**Tabla de Compatibilidad Detallada:**

#### Compatibles 100% (Sin restricciones)

```
MIT ↔ Apache 2.0
MIT ↔ BSD-2-Clause
MIT ↔ BSD-3-Clause
MIT ↔ ISC
MIT ↔ 0BSD (Zero Clause BSD)
```

**Por qué:** Todas son permisivas, solo requieren atribución.

**Ejemplo:**
```
Tu proyecto: MIT
+ Librería: Apache 2.0
= Resultado: Puedes usar, comercializar, modificar
  Require: Incluir LICENSE original de Apache
```

#### Compatibles Condicionalmente

```
MIT ↔ LGPL (si NO modificas la librería)
MIT ↔ Creative Commons
```

**Por qué:**
- LGPL: Si la usas SIN modificar, OK. Si la modificas, debe ser LGPL.
- CC: La atribución es más estricta (CC-BY-SA especialmente).

#### INCOMPATIBLES (Conflicto)

```
MIT ↔ GPL-2.0 ❌
MIT ↔ GPL-3.0 ❌
MIT ↔ AGPL-3.0 ❌
```

**Por qué:** GPL requiere reciprocidad:
- Si integras GPL, TODO tu código debe ser GPL
- No puedes vender versión cerrada
- Debes compartir código siempre

---

### 4. "¿Qué debería hacer si hay conflicto?"

**Resolución de Conflictos: 5 Estrategias**

#### Estrategia 1: Rechazar Librería (DEFAULT)

```
Si: Licencia conflictiva + No es crítica
Hacer: Buscar alternativa MIT/Apache

Ejemplos alternativas:
- weather-charting-tool (GPL-3.0)
  ❌ → Rechazar
  ✅ → Usar: Chart.js (MIT)
  ✅ → Usar: ECharts (Apache 2.0)
```

#### Estrategia 2: Cambiar Tu Licencia (Drástico)

```
Si: Librería critical + Usas Open Source
Hacer: Cambiar proyecto a GPL-3.0

Pasos:
1. Cambiar LICENSE de MIT → GPL-3.0
2. Actualizar package.json: "license": "GPL-3.0"
3. README.md con explicación
4. Notificar usuarios

⚠️ ADVERTENCIA:
- Ya no es compatible con licencias permisivas
- Más restrictivo para usuarios
- Puede alejar contribuidores
```

#### Estrategia 3: Backend Proxy

```
Si: Licencia GPL en librería externa
Hacer: Separar en backends diferenciados

Estructura:
├─ frontend/ (MIT)
│  └─ Código en TypeScript
│
├─ backend-charts/ (GPL-3.0)
│  └─ weather-charting-tool aquí
│  └─ API solo retorna imágenes/JSON
│
└─ backend-api/ (MIT)
   └─ Resto del código

Justificación:
- Cada backend tiene su licencia
- Frontend solo llama API
- Sin código GPL en código MIT
- Cada usuario ve sus dependencias

Ejemplo:
Frontend MIT: 
  GET /charts/temperature (datos JSON solamente)
Backend GPL: 
  Usa weather-charting-tool internamente
  Retorna gráfico renderizado
```

**Implementación:**

```bash
# Backend separado para charts
mkdir backend-charts
cd backend-charts
npm init
npm install weather-charting-tool  # GPL-3.0

# package.json
{
  "license": "GPL-3.0",
  "description": "Charts service with GPL dependency"
}
```

```javascript
// backend-charts/chartsService.js
// ⚠️ Este archivo es GPL-3.0 (justificado)
const ChartLibrary = require('weather-charting-tool');

app.get('/api/charts/:city', async (req, res) => {
    // Usar librería GPL internamente
    const chart = ChartLibrary.generate(req.params.city);
    
    // Retornar solo resultado final (imagen/JSON)
    res.json({ chartUrl: chart.toDataURL() });
});
```

```javascript
// frontend/js/main.js
// ✅ Este archivo es MIT
// No conoce ChartLibrary (está en backend)

async function displayChart(city) {
    const response = await fetch(`/api/charts/${city}`);
    const { chartUrl } = await response.json();
    
    // Mostrar resultado (no relacionado con GPL)
    document.getElementById('chart').src = chartUrl;
}
```

**Ventaja:** Cada parte es legalmente clara.

#### Estrategia 4: Bundled Alternative

```
Si: Puedes reemplazar librería
Hacer: Implementar funcionalidad localmente

Ejemplo:
❌ weather-charting-tool (GPL)
✅ Código propio para gráficos simples

// js/utils/simpleChart.js (MIT)
export class SimpleChart {
    constructor(data) {
        this.data = data;
    }
    
    render() {
        // Implementación simple sin GPL
        return this.createSVG();
    }
}
```

#### Estrategia 5: Negotiation / Dual Licensing

```
Si: Librería importante + Owner responde
Hacer: Pedir licencia dual

Ejemplo:
weather-charting-tool autor:
"¿Pueden distribuir bajo MIT + GPL?"

Si SÍ: Magnífico, tus problemas se resuelven
Si NO: Volver a Estrategia 1-4
```

---

### 5. "¿Cómo documento la decisión?"

**Documento: DEPENDENCY_AUDIT.md (en raíz)**

```markdown
# Análisis de Librería: weather-charting-tool

## Decisión

**Status**: ✅ AGREGAR / ❌ RECHAZAR / ⚠️ BACKEND-ONLY

## Análisis

### Licencia
- **Declarada**: MIT
- **Fuente**: https://github.com/user/weather-charting-tool/blob/main/LICENSE
- **Verificado**: npm info weather-charting-tool

### Compatibilidad
- **Proyecto actual**: MIT
- **Librería**: MIT
- **Compatibilidad**: ✅ 100% compatible
- **Acción requerida**: Solo incluir LICENSE original

### Seguridad
```bash
npm audit weather-charting-tool
# 0 vulnerabilities ✅
```

### Tamaño
- **Bundle size**: ~45KB (minificado)
- **Aceptable**: ✅ SÍ

### Mantenimiento
- **Last commit**: 2025-11-30 ✅ Reciente
- **Open issues**: 12 ✅ Activo
- **Weekly downloads**: 50K+ ✅ Popular

## Conclusión

✅ **Verde para agregar**

Razones:
1. Licencia MIT compatible
2. Sin vulnerabilidades
3. Librería mantenida
4. Tamaño razonable
5. Muchos usuarios (popular)

## Próximas Acciones

- [ ] npm install weather-charting-tool
- [ ] Copiar LICENSE a docs/LICENSES/weather-charting-tool.txt
- [ ] Actualizar dependencies table en README
- [ ] Agregar crédito en footer
```

**Registrar en README.md:**

```markdown
## Dependencies

### Producción

| Package | Version | License | Purpose |
|---------|---------|---------|---------|
| weather-charting-tool | ^2.1.0 | MIT | Charts visualization |
| chart.js | ^3.9.0 | MIT | Data rendering |

All dependencies use MIT or compatible licenses (Apache 2.0, BSD).
See [DEPENDENCY_AUDIT.md](./DEPENDENCY_AUDIT.md) for detailed analysis.
```

---

## Checklist de Decisión Rápida

```
Quiero agregar: weather-charting-tool

□ Paso 1: Obtener licencia
  npm info weather-charting-tool | grep license
  → Resultado: MIT ✅

□ Paso 2: Verificar compatibilidad
  Mi proyecto: MIT
  Librería: MIT
  → Resultado: ✅ Compatible

□ Paso 3: Auditar seguridad
  npm audit weather-charting-tool
  → Resultado: 0 vulnerabilities ✅

□ Paso 4: Verificar tamaño
  https://bundlephobia.com/package/weather-charting-tool
  → Resultado: 45KB ✅ Razonable

□ Paso 5: Documentar decisión
  Crear entrada en DEPENDENCY_AUDIT.md
  → Resultado: ✅ Documentado

VEREDICTO: ✅ SEGURO AGREGAR

Comando:
npm install weather-charting-tool --save
npm install  # Actualizar package-lock.json
```

---

## Errores Comunes a Evitar

| Error | Por qué mal | Solución |
|-------|-----------|----------|
| Asumir todas MIT | No verificar | Siempre ejecutar `npm info` |
| Ignorar GPL | "Sus problemas" | Revisar matriz compatibilidad |
| No documentar | Problemas legales después | Registrar en DEPENDENCY_AUDIT.md |
| Usar librería sin audit | Vulnerabilidades | Siempre `npm audit` |
| No actualizar LICENSE | Demanda futura | Incluir LICENSE original |
| Agregar "porque sí" | Bloat innecesario | Justificar necesidad |

---

## Script Automático de Auditoría

```javascript
// scripts/audit-dependency.js
#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');

const packageName = process.argv[2];

if (!packageName) {
    console.error('Uso: node scripts/audit-dependency.js PACKAGE_NAME');
    process.exit(1);
}

console.log(`\n📦 Auditando: ${packageName}`);
console.log('═'.repeat(50));

try {
    // 1. Licencia
    console.log('\n1. Licencia:');
    const info = JSON.parse(execSync(`npm info ${packageName} --json`).toString());
    console.log(`   ${info.license || 'NOT DEFINED'}`);
    
    // 2. Seguridad
    console.log('\n2. Vulnerabilidades:');
    const audit = execSync(`npm audit ${packageName} --json`, { encoding: 'utf8' });
    const auditData = JSON.parse(audit);
    console.log(`   ${auditData.metadata.vulnerabilities.total || 0} found`);
    
    // 3. Tamaño
    console.log('\n3. Tamaño en bundle:');
    console.log(`   Ver en: https://bundlephobia.com/package/${packageName}`);
    
    // 4. Mantenimiento
    console.log('\n4. Última actualización:');
    console.log(`   ${new Date(info.time.modified).toLocaleDateString()}`);
    
    console.log('\n✅ Auditoría completada. Revisar resultados.');
    
} catch (err) {
    console.error(`❌ Error: ${err.message}`);
    process.exit(1);
}
```

**Usar:**
```bash
node scripts/audit-dependency.js weather-charting-tool
```

---

## Conclusión Final

**Las 5 preguntas esenciales:**

1. ✅ ¿Qué licencia? → `npm info`
2. ✅ ¿Conflictos comerciales? → Matriz compatibilidad
3. ✅ ¿Seguridad? → `npm audit`
4. ✅ ¿Tamaño? → bundlephobia
5. ✅ ¿Mantenimiento? → GitHub commits

**Regla de oro:**
> Si dudas sobre licencia, **RECHAZA**. Hay altentativas MIT. 🛡️
