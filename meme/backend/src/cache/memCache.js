class MemCache {
  constructor() {
    this.cache = new Map();
  }

  /**
   * Set key value pair with TTL in seconds
   * @param {string} key 
   * @param {any} value 
   * @param {number} ttlInSeconds 
   */
  set(key, value, ttlInSeconds = 600) {
    const expiresAt = Date.now() + ttlInSeconds * 1000;
    this.cache.set(key, { value, expiresAt });
  }

  /**
   * Get value of key, returns null if not found or expired
   * @param {string} key 
   * @returns {any}
   */
  get(key) {
    const data = this.cache.get(key);
    if (!data) return null;

    if (Date.now() > data.expiresAt) {
      this.cache.delete(key);
      return null;
    }

    return data.value;
  }

  /**
   * Checks if key exists and is not expired
   * @param {string} key 
   * @returns {boolean}
   */
  has(key) {
    const data = this.cache.get(key);
    if (!data) return false;

    if (Date.now() > data.expiresAt) {
      this.cache.delete(key);
      return false;
    }

    return true;
  }

  /**
   * Remove item from cache
   * @param {string} key 
   */
  delete(key) {
    this.cache.delete(key);
  }

  /**
   * Clear all cache
   */
  clear() {
    this.cache.clear();
  }
}

export const memCache = new MemCache();
