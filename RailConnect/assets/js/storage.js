/* Small localStorage helpers. Do not store secret API keys in browser storage. */
const RailStorage = {
  get(key, fallback = null) {
    try { const value = localStorage.getItem(key); return value === null ? fallback : JSON.parse(value); }
    catch (error) { console.warn("Could not read saved preference:", error); return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (error) { console.warn("Could not save preference:", error); return false; }
  }
};
