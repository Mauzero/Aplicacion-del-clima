# Auditoría Práctica: Ejemplo Paso a Paso

## Escenario: Agregar `weather-charting-tool`

Quieres agregar `weather-charting-tool` a tu proyecto. Vamos a auditar paso a paso.

---

## Paso 1: Obtener Información Básica

### Comando:
```bash
npm info weather-charting-tool
```

### Output Ejemplo 1: ✅ MIT (SEGURO)

```
weather-charting-tool@2.1.0

 | latest modified on Nov 30 2025
 | 
 | Maintained by user <user@example.com>(https://github.com/user)
 | 
 | description: Simple weather charting library
 | keywords: weather, charts, visualization
 | 
 | dependencies (1): chart.js@^3.9
 | devDependencies (4): webpack, babel, mocha, chai
 | 
 | dist
 | .tarball: https://registry.npmjs.org/weather-charting-tool/-/weather-charting-tool-2.1.0.tgz
 | .shasum: abc123def456
 | 
 | maintainers:
 | - user@example.com
 | 
 | dist-tags
 | latest: 2.1.0
 | 
 | published: Nov 30 2025
 | license: MIT ✅
 | repository: https://github.com/user/weather-charting-tool
 | engines:
 |   node: ">=14.0.0"
```

**Análisis:** 
- ✅ License: MIT
- ✅ Mantenida (Nov 2025 = Reciente)
- ✅ Dependencia sola: chart.js (también MIT)

### Output Ejemplo 2: ❌ GPL-3.0 (CONFLICTO)

```
gpl-charting-tool@1.5.0

 | license: GPL-3.0 ❌
 | repository: https://github.com/user/gpl-charting-tool
 | published: Jan 15 2024 ⚠️ Antiguo
 | 
 | dependencies (3):
 |   - some-library@^1.0 (Apache-2.0) 
 |   - another-lib@^2.0 (GPL-2.0)  ⚠️ También GPL
```

**Análisis:**
- ❌ License: GPL-3.0 (conflicto con tu MIT)
- ⚠️ Última actualización hace > 2 años
- ⚠️ Dependencias también incluyen GPL

**Decisión: RECHAZAR. Buscar alternativa MIT.**

### Output Ejemplo 3: ⚠️ Sin Licencia Explícita

```
mystery-charts@1.0.0

 | license: SEE LICENSE IN LICENSE.txt
 | repository: https://github.com/user/mystery-charts
 | 
 | (información limitada)
```

**Problema:** No está clara la licencia.

**Acción:** Ir a GitHub e investigar `LICENSE.txt`

```bash
# Obtener LICENSE directo
curl -s https://raw.githubusercontent.com/user/mystery-charts/main/LICENSE.txt | head -20

# O: Visitar manualmente
# https://github.com/user/mystery-charts/blob/main/LICENSE.txt
```

---

## Paso 2: Auditar Seguridad

### Comando:
```bash
npm audit weather-charting-tool
```

### Output Ejemplo: ✅ Sin Vulnerabilidades

```
audited 1 package

found 0 vulnerabilities
```

**Conclusión:** ✅ Seguro

### Output Ejemplo: ⚠️ Vulnerabilidades

```
audited 1 package

found 2 vulnerabilities (1 high, 1 moderate)

High  | Arbitrary code execution via eval()
      | Package: unsafe-plugin@1.0.0
      | Dependency: weather-charting-tool > unsafe-plugin
      | Fix available: unsafe-plugin@1.0.1
      | More info: https://nvd.nist.gov/vuln/detail/CVE-2024-1234

Moderate | Regular expression DoS
         | Package: regex-utils@2.1.0
         | Dependency: weather-charting-tool > regex-utils
         | No fix available currently
```

**Análisis:**
- ⚠️ 1 High vulnerability (critical!)
- ⚠️ 1 Moderate sin fix disponible

**Decisión:** ❌ NO USAR hasta que se fije.

---

## Paso 3: Verificar Dependencias Anidadas

### Comando:
```bash
npm ls weather-charting-tool
```

### Output Ejemplo: ✅ Limpio

```
weather-app@1.0.0
└── weather-charting-tool@2.1.0
    └── chart.js@3.9.0
        └── (no dependencies)
```

**Análisis:**
- ✅ Solo 2 niveles
- ✅ Todas son BSD/MIT compatible

### Output Ejemplo: ⚠️ Árbol Complejo

```
weather-app@1.0.0
└── weather-charting-tool@2.1.0
    ├── chart.js@3.9.0
    │   ├── moment@2.29.0 (MIT)
    │   ├── d3@7.0.0 (ISC)
    │   └── three@r140 (MIT)
    ├── react@18.0.0 (MIT)
    │   └── scheduler@0.23.0 (MIT)
    └── lodash@4.17.21 (MIT)
```

**Análisis:**
- ⚠️ Muchas dependencias
- ⚠️ Trae React completo (no necesario)
- ⚠️ Duplicación potencial

**Posible problema:** React vs tu proyecto.

---

## Paso 4: Verificar Tamaño de Bundle

### Opción A: bundlephobia.com (Visual)

```
https://bundlephobia.com/package/weather-charting-tool

Resultado:
Size:      45.2 KB
Gzipped:   14.1 KB
Bundle impact: +45.2 KB

Verdict: ✅ Aceptable para librería de charts
```

### Opción B: npm bundle

```bash
npm bundle weather-charting-tool
```

El output no es tan bueno, mejor usar bundlephobia.

---

## Paso 5: Verificar Mantenimiento

### A. Últimas Actualizaciones

```bash
npm view weather-charting-tool time --json

{
  "created": "2021-06-15T10:30:00.000Z",
  "modified": "2025-11-30T14:22:15.851Z",
  "1.0.0": "2021-06-15T10:30:00.000Z",
  "1.5.0": "2022-03-10T08:45:20.000Z",
  "2.0.0": "2024-01-20T16:15:30.000Z",
  "2.1.0": "2025-11-30T14:22:15.851Z"
}
```

**Análisis:**
- ✅ Última actualización: Nov 2025 (Reciente)
- ✅ Actualizaciones regulares (cada ~8 meses)
- ✅ Ya en v2.1 (maduro)

### B. Issues en GitHub

```bash
# No hay comando npm, ir a GitHub:
# https://github.com/user/weather-charting-tool/issues

Resultado:
Open issues: 12
- 8 "enhancement"
- 2 "bug"
- 2 "question"

Recent PR merge: 
- "Fix typo in docs" (2 weeks ago)
- "Add TypeScript types" (1 month ago)

Conclusion: ✅ Proyecto activo
```

---

## Paso 6: Decisión Final

### Ejemplo: weather-charting-tool

```
CRITERIO              RESULTADO    PESO

1. Licencia MIT       ✅           CRÍTICO
2. Vulnerabilidades  ✅ (0)        CRÍTICO
3. Dependencias      ✅           IMPORTANTE
4. Tamaño 45KB       ✅           IMPORTANTE
5. Mantenimiento     ✅ (Nov25)    IMPORTANTE

VEREDICTO: ✅✅✅ SEGURO AGREGAR

Próximos pasos:
□ npm install weather-charting-tool --save
□ npm install (actualizar package-lock.json)
□ Crear entrada en DEPENDENCY_AUDIT.md
□ Actualizar README.md
□ Incluir LICENSE en docs/LICENSES/
```

---

## Ejemplo Completo: Comparación

Dos librerías, diferente resultado:

### Librería A: chart.js

```
$ npm info chart.js | grep -E "license|name"
name: chart.js
license: MIT

$ npm audit chart.js
found 0 vulnerabilities

$ npm view chart.js dist.unpackedSize
268500 (bytes) → 268 KB sin comprimir

$ npm view chart.js time.modified
2025-12-10T12:00:00.000Z (Muy reciente)

GitHub Issues: 15 open (activo)
GitHub Stars: 60K+ (muy popular)

VEREDICTO: ✅ Usar
```

### Librería B: old-charts

```
$ npm info old-charts | grep -E "license|name"
name: old-charts
license: GPL-2.0

$ npm audit old-charts
found 1 vulnerability (critical)

$ npm view old-charts time.modified
2020-01-15T08:30:00.000Z (5 años atrás!)

GitHub Issues: 200+ open
GitHub Stars: 500 (poco usado)

PR último: "Never" o no existe

VEREDICTO: ❌ NO USAR - Buscar alternativa
```

---

## Template: Documentar tu Decisión

Crea archivo: `docs/DEPENDENCY_DECISIONS.md`

```markdown
# Decisiones Sobre Dependencias

## weather-charting-tool v2.1.0

**Fecha de evaluación:** 2026-04-14
**Evaluado por:** [Tu nombre]

### Preguntas Críticas

#### 1. ¿Qué licencia utiliza?
- **Respuesta**: MIT
- **Fuente**: https://github.com/user/weather-charting-tool/blob/main/package.json
- **Verificación**: `npm info weather-charting-tool | grep license`

#### 2. ¿Existen conflictos comerciales?
- **Proyecto actual**: MIT (permisiva)
- **Librería**: MIT (permisiva)
- **Compatibilidad**: ✅ 100% compatible
- **Explicación**: Ambas son permisivas, sin restricciones para uso comercial

#### 3. Auditoría de Seguridad
```bash
npm audit weather-charting-tool
# Result: found 0 vulnerabilities ✅
```

#### 4. Análisis de Dependencias
```bash
npm ls weather-charting-tool
# Result: Solo chart.js como dependencia
# chart.js: También MIT ✅
```

#### 5. Tamaño
- **Bundled**: 45.2 KB
- **Gzipped**: 14.1 KB
- **Aceptable**: ✅ SÍ

#### 6. Mantenimiento
- **Última actualización**: Nov 30, 2025 ✅ Reciente
- **GitHub issues**: 12 abiertos ✅ Activo
- **Stars**: 500+ ✅ Usado

### Conclusión

✅ **AGREGAR CON CONFIANZA**

Razones:
1. Licencia compatible (MIT)
2. Sin vulnerabilidades
3. Librería mantenida
4. Tamaño razonable
5. Popular y activa

### Acciones Completadas
- [x] npm install weather-charting-tool
- [x] Verificar package-lock.json
- [x] Guardar LICENSE en docs/LICENSES/weather-charting-tool.txt
- [x] Actualizar README.md
- [x] Documentar en DEPENDENCY_AUDIT.md

### Próximos Pasos
- Usar en código con feature flags
- Realizar testing
- Incluir en documentación de features
```

---

## Checklist Rápido: Copia y Pega

```bash
# Reemplaza PACKAGE_NAME con el nombre real

# 1. Licencia
npm info PACKAGE_NAME | grep license

# 2. Vulnerabilidades
npm audit PACKAGE_NAME

# 3. Dependencias
npm ls PACKAGE_NAME

# 4. Tamaño (visual)
# Abre: https://bundlephobia.com/package/PACKAGE_NAME

# 5. Actualización reciente
npm view PACKAGE_NAME dist-tags.latest
npm view PACKAGE_NAME time.modified

# 6-7. GitHub Issues (manual)
# https://github.com/USERNAME/PACKAGE_NAME/issues

# 8. Descargas semanales (si es npm)
# https://www.npmjs.com/package/PACKAGE_NAME
```

---

## Conclusión

**Antes de:** `import ChartLibrary from 'weather-charting-tool'`

Ejecuta esta auditoría. Takes ~5 minutos, saves potential legal issues. 🛡️
