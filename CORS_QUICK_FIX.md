# ⚡ SOLUCIÓN RÁPIDA: Error CORS en Weather App

## El Error Que Recibiste

```
Unsafe attempt to load URL http://localhost:8080/ 
from frame with URL chrome-error://chromewebdata/
```

**Causa:** Abriste el archivo HTML como `file://` en lugar de `http://`

---

## 🚀 SOLUCIÓN INMEDIATA (Elige Una)

### Opción 1: Live Server en VS Code (30 SEGUNDOS) ⭐

1. **Abre VS Code**
2. **Instala extensión "Live Server":**
   - Presiona `Ctrl+Shift+X`
   - Busca: "Live Server"
   - Click en "Install"

3. **Abre tu `index.html`**
4. **Click derecho** → "Open with Live Server"
5. ✅ **Se abre automáticamente en** `http://127.0.0.1:5500`

---

### Opción 2: Comando Python (30 SEGUNDOS)

```bash
cd C:\Users\dios-\weather-app
python -m http.server 8000
```

**Luego abre:** `http://localhost:8000`

⏹️ Para detener: `Ctrl+C`

---

### Opción 3: Node.js (30 SEGUNDOS)

**Si tienes Node instalado:**

```bash
cd C:\Users\dios-\weather-app
npx http-server -p 8000
```

**Luego abre:** `http://localhost:8000`

---

### Opción 4: Server.js Incluido (1 MINUTO)

**Ya creé un servidor para ti:**

```bash
cd C:\Users\dios-\weather-app
node server.js
```

**Output esperado:**
```
✓ Weather App Server
═══════════════════════════════════════
Servidor corriendo en: http://localhost:8000

📂 Sirviendo archivos desde: C:\Users\dios-\weather-app
📖 Abre el navegador y ve a:
   http://localhost:8000
⏹️  Para detener: Ctrl+C
═══════════════════════════════════════
```

**Luego abre:** `http://localhost:8000`

---

## 🔍 Verificar que Funciona

1. **Abre Developer Tools:** `F12`
2. **Ve a Console tab**
3. **Ejecuta:**
```javascript
console.log(window.location.href)
```

**Debe mostrar:**
```
http://localhost:8000/
```

**NO:**
```
file:///C:/Users/dios-/weather-app/index.html
```

---

## ✅ Resultado Esperado

Si ves esto en Developer Tools → **¡Problema resuelto!**

```
✓ Open-Meteo API respondiendo
✓ Sin errores CORS
✓ Weather app funciona
```

---

## 🆘 Si Sigue Sin Funcionar

### Error: "Puerto 8000 ya está en uso"

```bash
# Usa otro puerto
python -m http.server 8001
# o
node server.js  # (automáticamente intenta otro puerto)
```

### Error: "node: command not found"

Instala Node.js desde: https://nodejs.org/

```bash
# Verifica instalación
node --version
npm --version
```

### Error: "python: command not found"

Instala Python desde: https://www.python.org/

```bash
# Verifica instalación
python --version
```

---

## 📚 Más Información

Para entender el error completo, ver [CORS_TROUBLESHOOTING.md](CORS_TROUBLESHOOTING.md)

---

## 🎯 Resumen

| Acción | Tiempo | Dificultad |
|--------|--------|-----------|
| Live Server VS Code | 30s | ⭐ (Más fácil) |
| Python | 30s | ⭐⭐ |
| Node.js | 30s | ⭐⭐ |
| Server.js | 1m | ⭐⭐⭐ |

**Recomendación:** Usa Live Server en VS Code (más fácil, auto-reload)

---

## 🚀 Próximo Paso

Una vez abierto en `http://localhost:...`:

✅ Busca una ciudad
✅ Verifica que aparece el clima
✅ Abre Developer Tools (F12) para logs
✅ Sin CORS error 🎉

---

¿Cuál opción prefieres? Avísame si necesitas ayuda paso a paso.
