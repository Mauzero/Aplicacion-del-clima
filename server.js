#!/usr/bin/env node

/**
 * Servidor local simple para Weather App
 * 
 * USO:
 * node server.js
 * 
 * Luego abre en navegador:
 * http://localhost:8000
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = process.env.PORT || 8000;

// MIME types
const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
    // Log
    console.log(`${req.method} ${req.url}`);

    // Parse URL
    const parsedUrl = url.parse(req.url, true);
    let pathname = `.${parsedUrl.pathname}`;

    // Default to index.html
    if (pathname === './') {
        pathname = './index.html';
    }

    // Read file
    fs.readFile(pathname, (err, data) => {
        if (err) {
            console.error(`❌ Error reading ${pathname}:`, err.message);
            
            // 404 Not Found
            if (err.code === 'ENOENT') {
                res.statusCode = 404;
                res.end('404 - File not found');
                return;
            }

            // Server error
            res.statusCode = 500;
            res.end(`Server error: ${err}`);
            return;
        }

        // Get file extension
        const ext = path.extname(pathname);
        const contentType = mimeTypes[ext] || 'application/octet-stream';

        // Success
        res.statusCode = 200;
        res.setHeader('Content-Type', contentType);
        
        // CORS headers (para desarrollo)
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
        
        // Cache headers
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        
        res.end(data);
    });
});

server.listen(PORT, () => {
    console.log(`\n✓ Weather App Server`);
    console.log(`═══════════════════════════════════════`);
    console.log(`Servidor corriendo en: http://localhost:${PORT}`);
    console.log(`\n📂 Sirviendo archivos desde: ${process.cwd()}`);
    console.log(`\n📖 Abre el navegador y ve a:`);
    console.log(`   http://localhost:${PORT}`);
    console.log(`\n⏹️  Para detener: Ctrl+C`);
    console.log(`═══════════════════════════════════════\n`);
});

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`❌ Error: Puerto ${PORT} ya está en uso`);
        console.error(`\nIntenta:`);
        console.error(`  cmd: netstat -ano | findstr :${PORT}  (Windows)`);
        console.error(`  bash: lsof -i :${PORT}  (Mac/Linux)`);
        console.error(`  O usa otro puerto: PORT=8001 node server.js`);
    } else {
        console.error('❌ Server error:', err);
    }
    process.exit(1);
});
