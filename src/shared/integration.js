/**
 * INTEGRATION CONTRACT (Developer 1 <-> Developer 2)
 *
 * Each feature folder may contain `manifest.jsx` with a default export:
 *   {
 *     nav:    [{ to, label, icon, order, end?, mobile? }],   // sidebar + mobile tab bar
 *     routes: [{ path | index, element }],                   // children of the AppShell
 *     header: [Component],                                    // rendered in the top bar (e.g. a bell)
 *   }
 * Manifests are auto-discovered. Developer 2 only needs to add
 *   src/features/<their-feature>/manifest.jsx
 * and never has to edit Developer 1's files. Core nav `order` values: Home 10,
 * Communities 20, Saved 30. Use 40+ for Events, Notifications, Profile.
 */
const modules = import.meta.glob('../features/*/manifest.jsx', { eager: true });
const manifests = Object.values(modules).map((m) => m.default).filter(Boolean);

export const navItems = manifests.flatMap((m) => m.nav ?? []).sort((a, b) => a.order - b.order);
export const routes = manifests.flatMap((m) => m.routes ?? []);
export const headerSlots = manifests.flatMap((m) => m.header ?? []);
