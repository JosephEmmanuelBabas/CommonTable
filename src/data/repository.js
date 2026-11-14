/**
 * DATA SEAM. All persistence goes through here. Today: LocalStorage + seed data.
 * To integrate a real backend later, replace the bodies of these two functions
 * with API calls (and make the provider await them); nothing else must change.
 */
import { readJSON, writeJSON } from '../shared/storage.js';
import { seedPosts, seedComments } from './seed.js';

const KEY = 'forum:v1';
export const defaultState = () => ({ posts: seedPosts, comments: seedComments, votes: {}, bookmarks: [], joined: [] });

export function loadForumState() {
  const saved = readJSON(KEY);
  return saved && Array.isArray(saved.posts) ? { ...defaultState(), ...saved } : defaultState();
}
export function saveForumState(state) {
  return writeJSON(KEY, state);
}
