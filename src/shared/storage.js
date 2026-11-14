/** Namespaced, failure-tolerant LocalStorage helpers (private mode / quota safe). */
const NS = 'commontable:';
export function readJSON(key, fallback = null) {
  try { const raw = localStorage.getItem(NS + key); return raw ? JSON.parse(raw) : fallback; }
  catch { return fallback; }
}
export function writeJSON(key, value) {
  try { localStorage.setItem(NS + key, JSON.stringify(value)); return true; }
  catch { return false; }
}
