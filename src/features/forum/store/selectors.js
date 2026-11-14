import { getCommunity } from '../../../data/communities.js';

export const postScore = (post, votes) => post.upvotes - post.downvotes + (votes[post.id] || 0);

export function countComments(comments) {
  return comments.reduce((acc, c) => ((acc[c.postId] = (acc[c.postId] || 0) + 1), acc), {});
}

/** Search matches title, body, community name and (non-anonymous) author. Anonymous authors are null, so cannot be matched. */
export function matchesQuery(post, q) {
  const needle = q.trim().toLowerCase();
  if (!needle) return true;
  const hay = [post.title, post.body, getCommunity(post.communitySlug)?.name, post.author?.username].join(' ').toLowerCase();
  return needle.split(/\s+/).every((w) => hay.includes(w));
}

export const SORTS = [
  { id: 'latest', label: 'Latest' },
  { id: 'popular', label: 'Popular' },
  { id: 'discussed', label: 'Most discussed' },
];

export function sortPosts(posts, sort, { votes, counts }) {
  const byNew = (a, b) => new Date(b.createdAt) - new Date(a.createdAt);
  const list = [...posts];
  if (sort === 'popular') return list.sort((a, b) => postScore(b, votes) - postScore(a, votes) || byNew(a, b));
  if (sort === 'discussed') return list.sort((a, b) => (counts[b.id] || 0) - (counts[a.id] || 0) || byNew(a, b));
  return list.sort(byNew);
}
