import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useForum } from '../store/ForumContext.jsx';
import { SORTS, matchesQuery, sortPosts } from '../store/selectors.js';
import { PostCard } from './PostCard.jsx';

/**
 * Feed with search + sorting (kept in the URL: ?q=...&sort=...).
 * Reuse with `communitySlug` for a community feed or `savedOnly` for bookmarks.
 */
export function DiscussionFeed({ communitySlug, savedOnly = false, emptyText }) {
  const { state, counts } = useForum();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const sort = SORTS.some((s) => s.id === params.get('sort')) ? params.get('sort') : 'latest';

  const setParam = (key, value, fallback = '') => {
    const next = new URLSearchParams(params);
    if (!value || value === fallback) next.delete(key); else next.set(key, value);
    setParams(next, { replace: true });
  };

  const posts = useMemo(() => {
    const pool = state.posts.filter((p) =>
      (!communitySlug || p.communitySlug === communitySlug) &&
      (!savedOnly || state.bookmarks.includes(p.id)) &&
      matchesQuery(p, q));
    return sortPosts(pool, sort, { votes: state.votes, counts });
  }, [state, counts, communitySlug, savedOnly, q, sort]);

  return (
    <section aria-label="Discussions">
      <div className="toolbar">
        <div className="search">
          <Search size={18} aria-hidden="true" />
          <input type="search" className="search__input" placeholder="Search discussions" aria-label="Search discussions"
            value={q} onChange={(e) => setParam('q', e.target.value)} />
        </div>
        <div className="sorts" role="group" aria-label="Sort discussions">
          {SORTS.map((s) => (
            <button key={s.id} type="button" className="sorts__btn" aria-pressed={sort === s.id} onClick={() => setParam('sort', s.id, 'latest')}>
              {s.label}
            </button>
          ))}
        </div>
      </div>
      <p className="visually-hidden" role="status">{posts.length} {posts.length === 1 ? 'discussion' : 'discussions'} shown</p>
      {posts.length ? (
        <div className="panel feed">{posts.map((p) => <PostCard key={p.id} post={p} />)}</div>
      ) : (
        <div className="panel empty">
          <h3>{q ? `No discussions match \u201c${q}\u201d` : 'Nothing here yet'}</h3>
          <p className="muted">{q ? 'Try different words or clear the search.' : (emptyText ?? 'Start the first conversation.')}</p>
          {!q && !savedOnly && <Link className="btn btn--primary" to={communitySlug ? `/new?community=${communitySlug}` : '/new'}>Ask a question</Link>}
        </div>
      )}
    </section>
  );
}
