import { reducer } from './reducer.js';
import { matchesQuery, postScore, sortPosts } from './selectors.js';

const mk = (id, over = {}) => ({ id, title: id, body: '', communitySlug: 'islam', author: null, createdAt: '2026-01-01T00:00:00Z', upvotes: 0, downvotes: 0, ...over });
const base = { posts: [], comments: [], votes: {}, bookmarks: [], joined: [] };

describe('reducer', () => {
  it('upvote, switch to downvote, and clear on repeat', () => {
    let s = reducer(base, { type: 'VOTE', id: 'a', value: 1 });
    expect(s.votes.a).toBe(1);
    s = reducer(s, { type: 'VOTE', id: 'a', value: -1 });
    expect(s.votes.a).toBe(-1);
    s = reducer(s, { type: 'VOTE', id: 'a', value: -1 });
    expect(s.votes.a).toBeUndefined();
  });
  it('toggles bookmarks and membership', () => {
    let s = reducer(base, { type: 'TOGGLE_BOOKMARK', id: 'a' });
    expect(s.bookmarks).toEqual(['a']);
    s = reducer(s, { type: 'TOGGLE_BOOKMARK', id: 'a' });
    expect(s.bookmarks).toEqual([]);
    expect(reducer(base, { type: 'TOGGLE_JOIN', slug: 'islam' }).joined).toEqual(['islam']);
  });
});

describe('selectors', () => {
  const posts = [
    mk('old', { createdAt: '2026-01-01T00:00:00Z', upvotes: 50 }),
    mk('new', { createdAt: '2026-03-01T00:00:00Z', upvotes: 1 }),
    mk('chatty', { createdAt: '2026-02-01T00:00:00Z', upvotes: 5 }),
  ];
  const ctx = { votes: {}, counts: { chatty: 9, new: 2 } };
  it('sorts latest, popular, most discussed', () => {
    expect(sortPosts(posts, 'latest', ctx).map((p) => p.id)).toEqual(['new', 'chatty', 'old']);
    expect(sortPosts(posts, 'popular', ctx).map((p) => p.id)).toEqual(['old', 'chatty', 'new']);
    expect(sortPosts(posts, 'discussed', ctx).map((p) => p.id)).toEqual(['chatty', 'new', 'old']);
  });
  it('score includes the current user vote', () => {
    expect(postScore(mk('x', { upvotes: 3, downvotes: 1 }), { x: -1 })).toBe(1);
  });
  it('search matches title/body/community words and ignores empty queries', () => {
    const p = mk('p', { title: 'Fasting while travelling', body: 'Ramadan question', author: { id: 'u', username: 'yusuf' } });
    expect(matchesQuery(p, 'ramadan fasting')).toBe(true);
    expect(matchesQuery(p, 'islam')).toBe(true);
    expect(matchesQuery(p, 'yusuf')).toBe(true);
    expect(matchesQuery(p, 'buddhism')).toBe(false);
    expect(matchesQuery(p, '  ')).toBe(true);
  });
});
