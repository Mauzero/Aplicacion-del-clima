/**
 * CacheManager - Gestor de Caché con Expiración por Tiempo (TTL) y Evicción LRU
 */
class CacheManager {
    constructor(options = {}) {
        this.defaultTTL = options.defaultTTL || 10 * 60 * 1000; // 10 min por defecto
        this.maxSize = options.maxSize || 100; // Límite de entradas
        this.strategy = options.strategy || 'LRU';
        this.entries = new Map();
        this.stats = { hits: 0, misses: 0, sets: 0, deletes: 0 };
        this.cleanInterval = null;

        if (options.autoClean !== false) {
            this.startAutoClean(options.autoCleanInterval || 60000);
        }
    }

    set(key, value, ttl = this.defaultTTL) {
        if (this.entries.size >= this.maxSize) {
            this._evict();
        }

        this.entries.set(key, {
            value,
            expiry: Date.now() + ttl,
            lastAccess: Date.now(),
            accessCount: 0
        });
        this.stats.sets++;
    }

    get(key) {
        const entry = this.entries.get(key);

        if (!entry) {
            this.stats.misses++;
            return undefined;
        }

        if (Date.now() > entry.expiry) {
            this.delete(key);
            this.stats.misses++;
            return undefined;
        }

        entry.lastAccess = Date.now();
        entry.accessCount++;
        this.stats.hits++;
        return entry.value;
    }

    async getOrFetch(key, fetchFn, ttl) {
        const cached = this.get(key);
        if (cached !== undefined) return cached;

        const result = await fetchFn();
        this.set(key, result, ttl);
        return result;
    }

    delete(key) {
        if (this.entries.delete(key)) {
            this.stats.deletes++;
            return true;
        }
        return false;
    }

    clear() {
        const count = this.entries.size;
        this.entries.clear();
        this.stats.deletes += count;
        return count;
    }

    cleanExpired() {
        const now = Date.now();
        let count = 0;
        for (const [key, entry] of this.entries.entries()) {
            if (now > entry.expiry) {
                if (this.delete(key)) count++;
            }
        }
        return count;
    }

    startAutoClean(interval) {
        this.stopAutoClean();
        this.cleanInterval = setInterval(() => this.cleanExpired(), interval);
    }

    stopAutoClean() {
        if (this.cleanInterval) clearInterval(this.cleanInterval);
    }

    _evict() {
        if (this.entries.size === 0) return;
        let keyToEvict = null;
        
        if (this.strategy === 'LRU') {
            let oldest = Infinity;
            for (const [key, entry] of this.entries.entries()) {
                if (entry.lastAccess < oldest) {
                    oldest = entry.lastAccess;
                    keyToEvict = key;
                }
            }
        } else {
            keyToEvict = this.entries.keys().next().value; // FIFO
        }

        if (keyToEvict) this.delete(keyToEvict);
    }

    getStats() {
        return { ...this.stats, size: this.entries.size };
    }
}