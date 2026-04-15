# 🚀 Primeros Pasos: Ejecutar Weather App

Recibiste un error CORS. Aquí está la solución exacta en 3 pasos.

---

## 🔴 El Error

```
Unsafe attempt to load URL http://localhost:8080/ 
from frame with URL chrome-error://chromewebdata/
```

**Problema:** Abriste HTML como `file://` (archivo local) en lugar de `http://` (servidor)

---

## 🟢 Solución (Elige Una)

### ⭐ OPCIÓN 1: Live Server en VS Code (RECOMENDADO)

**Paso 1:** Instala extensión (1 minuto)
- Abre VS Code
- Presiona `Ctrl+Shift+X` (Extensiones)
- Busca: "Live Server"
- Click en "Install" azul

**Paso 2:** Abre tu archivo
- Abre `index.html`
- Click derecho
- Selecciona "Open with Live Server"

**¡Listo! ✅**
- Se abrirá en `http://127.0.0.1:5500`
- Auto-reload cuando cambies archivos

---

### 🔵 OPCIÓN 2: Haz Doble-Click (Windows)

**Paso 1:** En tu carpeta de Weather App
- Busca el archivo `start-server.bat`

**Paso 2:** Doble-click para ejecutar

**Paso 3:** Abre navegador
- Dirección: `http://localhost:8000`

**¡Listo! ✅**

---

### 🟡 OPCIÓN 3: Línea de Comandos Python

**Paso 1:** Abre Command Prompt/PowerShell

**Paso 2:** Ve a tu carpeta
```bash
cd C:\Users\dios-\weather-app
```

**Paso 3:** Ejecuta
```bash
python -m http.server 8000
```

**Paso 4:** Abre navegador
- Dirección: `http://localhost:8000`

**¡Listo! ✅**

Para detener: `Ctrl+C`

---

### 🟣 OPCIÓN 4: Node.js Server

**Paso 1:** Abre Command Prompt

**Paso 2:** Ve a tu carpeta
```bash
cd C:\Users\dios-\weather-app
```

**Paso 3:** Ejecuta
```bash
node server.js
```

**Paso 4:** Abre navegador
- Dirección: `http://localhost:8000`

**¡Listo! ✅**

---

## ✅ Verificar que Funciona

Una vez abierto en `http://localhost:...`:

1. **Abre Developer Tools:** Presiona `F12`
2. **Ve a Console tab**
3. **Deberías ver:**
   - ✅ Sin errores rojo
   - ✅ Algún log de tu app
   - ✅ La app funciona

4. **Prueba:**
   - Escribe "Madrid" en el input
   - Presiona Enter
   - Deberían aparecer datos del clima

---

## ❓ ¿Cuál Opción Elijo?

| Opción | Tiempo | Facilidad | Requisitos |
|--------|--------|-----------|-----------|
| Live Server | 1 min | ⭐ | VS Code |
| start-server.bat | 5 seg | ⭐ | Windows |
| Python | 30 seg | ⭐⭐ | Python |
| Node.js | 30 seg | ⭐⭐ | Node.js |

**Recomendación:** Live Server es la más fácil y la mejor para desarrollo.

---

## 🆘 Problemas Comunes

### Error: "Puerto 8000 ya está en uso"

```bash
# Usa otro puerto
python -m http.server 8001
# Abre: http://localhost:8001
```

### Error: "python: command not found"

Instala Python:
1. https://www.python.org/downloads/
2. Marca ✓ "Add Python to PATH"
3. Reinicia Command Prompt

### Error: "node: command not found"

Instala Node.js:
1. https://nodejs.org/
2. Descarga e instala
3. Reinicia Command Prompt

### Live Server no aparece en VS Code

1. Abre VS Code
2. Ctrl+Shift+X (Extensiones)
3. Busca "Live Server"
4. Click Install por "Ritwick Dey"
5. Reinicia VS Code

---

## 📚 Documentación Completa

Para entender el error en profundidad:
- **[CORS_QUICK_FIX.md](CORS_QUICK_FIX.md)** - Soluciones rápidas
- **[CORS_TROUBLESHOOTING.md](CORS_TROUBLESHOOTING.md)** - Explicación completa

---

## 🎯 Próximo Paso

1. Elige una opción arriba
2. Ejecuta el servidor
3. Abre navegador en `http://localhost:...`
4. ¡Disfruta usando Weather App! 🌤️

---

**¿Todavía con problemas?** 
- Revisa [CORS_TROUBLESHOOTING.md](CORS_TROUBLESHOOTING.md)
- O consulta [CORS_QUICK_FIX.md](CORS_QUICK_FIX.md)
