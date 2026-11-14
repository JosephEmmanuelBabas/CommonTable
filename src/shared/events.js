/**
 * Tiny event bus so Developer 2 (e.g. Notifications) can react to forum
 * activity without importing forum internals.
 * Events emitted by the forum feature:
 *   'forum:post-created'    { post }
 *   'forum:comment-added'   { comment, post }   (anonymous comments have author === null)
 *   'community:joined' / 'community:left'  { slug }
 */
const listeners = new Map();
export function on(event, fn) {
  if (!listeners.has(event)) listeners.set(event, new Set());
  listeners.get(event).add(fn);
  return () => listeners.get(event)?.delete(fn);
}
export function emit(event, payload) {
  listeners.get(event)?.forEach((fn) => { try { fn(payload); } catch (e) { console.error(e); } });
}
