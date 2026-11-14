import { UserRound } from 'lucide-react';

const TINTS = ['#6D4BA0', '#8B6BBF', '#4F3A78', '#7A5CA8', '#5B4590'];
const tintFor = (s) => TINTS[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % TINTS.length];

/** Public avatar. Pass `anonymous` to render the neutral placeholder (no identity leaks). */
export function Avatar({ name = '', anonymous = false, size = 28 }) {
  const style = { width: size, height: size, fontSize: size * 0.42 };
  if (anonymous) {
    return (
      <span className="avatar avatar--anon" style={style} aria-hidden="true">
        <UserRound size={size * 0.6} />
      </span>
    );
  }
  return (
    <span className="avatar" style={{ ...style, background: tintFor(name) }} aria-hidden="true">
      {name.replace(/[^a-z0-9]/gi, '').slice(0, 2).toUpperCase() || '?'}
    </span>
  );
}

/** Avatar + name for a post/comment. `author === null` means anonymous. */
export function AuthorBadge({ author, size = 28 }) {
  const anon = !author;
  return (
    <span className="author">
      <Avatar name={author?.username} anonymous={anon} size={size} />
      <span className={anon ? 'author__name author__name--anon' : 'author__name'}>
        {anon ? 'Anonymous member' : author.username}
      </span>
    </span>
  );
}
