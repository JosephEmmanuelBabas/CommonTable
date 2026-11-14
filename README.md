# Common Table (Developer 1: forum and communities)

`npm install` then `npm run dev` / `npm run build` / `npm test`.

## Ownership
- Developer 1: `src/features/forum/`, `src/features/communities/`, `src/layout/`, `src/data/`, `src/styles/{tokens,base,layout,forum,communities}.css`
- Shared contracts (additive changes only, tell the other developer): `src/shared/`
- Developer 2: add your own folders under `src/features/<name>/` (events, profile, notifications) and your own stylesheet.

## How Developer 2 plugs in (no edits to Developer 1 files)
Create `src/features/<name>/manifest.jsx` with a default export:
`{ nav: [{ to, label, icon, order, end?, mobile? }], routes: [{ path, element }], header: [Component] }`.
It is auto-discovered by `src/shared/integration.js`. Nav order: Home 10, Communities 20, Saved 30; use 40+.
- Design tokens: `src/styles/tokens.css` (CSS variables). Reuse `.btn`, `.panel`, `.input`, `.field`.
- Reusable UI: `src/shared/ui` (`Avatar`, `AuthorBadge`; `author === null` renders anonymous).
- Session: `src/shared/session.js` is a MOCK; replace internals, keep the exports.
- Events: `src/shared/events.js` (`forum:post-created`, `forum:comment-added`, `community:joined|left`).
- Forum data hook: `useForum()` from `src/features/forum/store/ForumContext.jsx`.

## Data / backend seam
No backend exists. `src/data/repository.js` (LocalStorage + `seed.js`) is the only persistence module.

## Anonymity
Anonymous posts/comments store `author: null`, so no username or avatar is rendered or saved with them.
This is display-level privacy in a prototype, not secure anonymity.
