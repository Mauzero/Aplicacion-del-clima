# 🚀 Quick Reference: Evaluar Librerías Antes de Usarlas

## Las 5 Preguntas (1 minuto)

```
Quiero usar: weather-charting-tool
├─ ¿Licencia? → npm info weather-charting-tool | grep license
├─ ¿Compatible? → Comparar: ¿Es MIT/Apache/BSD? ✅ / ¿Es GPL? ❌
├─ ¿Segura? → npm audit weather-charting-tool
├─ ¿Tamaño? → https://bundlephobia.com/package/weather-charting-tool
└─ ¿Mantenida? → Ver fecha última actualización + GitHub issues
    
DECISIÓN: ✅ SÍ / ❌ NO
```

---

## 1️⃣ LICENCIA

### Comando
```bash
npm info weather-charting-tool | grep license
```

### Resultados Rápidos
| Resultado | Estado | Acción |
|-----------|--------|--------|
| MIT | ✅ GO | Usar |
| Apache 2.0 | ✅ GO | Usar |
| BSD | ✅ GO | Usar |
| ISC | ✅ GO | Usar |
| GPL-2.0 | ❌ STOP | Rechazar |
| GPL-3.0 | ❌ STOP | Rechazar |
| No definida | ❌ STOP | Rechazar |

---

## 2️⃣ COMPATIBILIDAD COMERCIAL

### Tu Proyecto = MIT (Permisivo)

| Librería | Comercial | Acción |
|----------|-----------|--------|
| MIT | ✅ SÍ | `npm install` |
| Apache | ✅ SÍ | `npm install` |
| BSD | ✅ SÍ | `npm install` |
| GPL | ❌ NO | Buscar alternativa |

### Si hay conflicto (GPL)
```
Estrategias (en orden de preferencia):
1. Rechazar → Buscar MIT alternative
2. Backend proxy → GPL en backend, MIT en frontend
3. Cambiar proyecto → MIT → GPL (drástico)
```

---

## 3️⃣ SEGURIDAD

### Comando
```bash
npm audit weather-charting-tool
```

### Interpretación
```
found 0 vulnerabilities → ✅ OK, usar
found 1-2 vulnerabilities (moderate) → ⚠️ Evaluar
found 1+ vulnerabilities (high) → ❌ NO USAR
```

---

## 4️⃣ TAMAÑO

### Opción A: Visual (Recomendado)
```
Abre: https://bundlephobia.com/package/weather-charting-tool

< 50 KB  → ✅ Pequeño
50-100 KB → ⚠️ Medio
> 100 KB → ❌ Grande para librería
```

### Opción B: Comando
```bash
npm bundle weather-charting-tool
# (Output no es muy útil, usa bundlephobia.com)
```

---

## 5️⃣ MANTENIMIENTO

### Revisar (5 segundos)
```
GitHub URL en: npm info LIBRERIA

Checklist visual:
└─ ¿Commits recientes? (últimos 6 meses) ✅ → Activo
└─ ¿Issues abiertos? (< 50) ✅ → Mantenido
└─ ¿Frecuencia releases? (cada 3-6 meses) ✅ → Bueno
```

---

## Decisión Final en 30 Segundos

```
LIBRERÍA: weather-charting-tool

1. npm info | grep license
   Result: MIT ✅

2. Tu proyecto: MIT
   Licencia: MIT
   Compatible: ✅

3. npm audit
   Vulnerabilities: 0 ✅

4. bundlephobia.com
   Size: 45 KB ✅

5. GitHub
   Activo: ✅

VEREDICTO: ✅ USAR

npm install weather-charting-tool --save
```

---

## Si Hay Duda

```
¿Confusión sobre licencia?
→ RECHAZAR. Hay alternativas. No vale el riesgo.

¿Vulnerabilidades críticas?
→ RECHAZAR. Esperar fix o alternativa.

¿Librería muerta (sin updates)?
→ RECHAZAR. Buscar mantenida.

¿Tamaño enorme?
→ EVALUAR si vale la pena.
```

---

## Documentar tu Decisión

```bash
# 1. Crear documento (ejemplo format)
docs/DEPENDENCY_DECISIONS.md

# 2. Agregar entrada
Librería: weather-charting-tool v2.1.0
Licencia: MIT ✅
Vulnerabilidades: 0 ✅
Tamaño: 45 KB ✅
Mantenimiento: Activo ✅
Veredicto: USAR

# 3. Instalar con confianza
npm install weather-charting-tool --save
```

---

## Comandos Rápidos (Copy & Paste)

```bash
# Reemplaza PACKAGE_NAME

# Todo en uno
echo "=== $PACKAGE_NAME ===" && \
npm info $PACKAGE_NAME | grep -E "license|name" && \
echo "--- Audit ---" && \
npm audit $PACKAGE_NAME && \
echo "--- Check bundlephobia ---" && \
echo "https://bundlephobia.com/package/$PACKAGE_NAME"

# O manual (recomendado)
npm info weather-charting-tool             # Licencia
npm audit weather-charting-tool            # Seguridad
npm view weather-charting-tool time        # Actualización
npm ls weather-charting-tool               # Dependencias
```

---

## 📚 Referencias Completas

Para más detalles, consulta:
- **[DEPENDENCY_AUDIT.md](DEPENDENCY_AUDIT.md)** - Guía completa
- **[LICENSE_COMPATIBILITY_Q&A.md](LICENSE_COMPATIBILITY_Q&A.md)** - Preguntas amplias
- **[DEPENDENCY_AUDIT_EXAMPLES.md](DEPENDENCY_AUDIT_EXAMPLES.md)** - Ejemplos reales

---

## ⚡ TL;DR

1. **Licencia** → `npm info` → MIT/Apache/BSD ✅ / GPL❌
2. **Seguridad** → `npm audit` → 0 vulnerabilities ✅
3. **Tamaño** → bundlephobia.com → < 100 KB ✅
4. **Mantenimiento** → GitHub → Commits recientes ✅
5. **Decisión** → `npm install` ✅

**If all ✅: Use with confidence! 🎉**
