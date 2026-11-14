import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import { reducer } from './reducer.js';
import { countComments } from './selectors.js';
import { loadForumState, saveForumState } from '../../../data/repository.js';
import { getPublicAuthor } from '../../../shared/session.js';
import { emit } from '../../../shared/events.js';
import { uid } from '../../../shared/utils.js';

const ForumContext = createContext(null);

export function ForumProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadForumState);

  useEffect(() => { saveForumState(state); }, [state]);

  const counts = useMemo(() => countComments(state.comments), [state.comments]);

  const createPost = useCallback(({ title, body, communitySlug, anonymous }) => {
    const post = {
      id: uid('post'), title: title.trim(), body: body.trim(), communitySlug,
      // Anonymous posts store NO author identity at all (prototype-level privacy only).
      author: anonymous ? null : getPublicAuthor(),
      createdAt: new Date().toISOString(), upvotes: 0, downvotes: 0,
    };
    dispatch({ type: 'ADD_POST', post });
    emit('forum:post-created', { post });
    return post;
  }, []);

  const addComment = useCallback(({ postId, parentId = null, body, anonymous }) => {
    const comment = {
      id: uid('c'), postId, parentId, body: body.trim(),
      author: anonymous ? null : getPublicAuthor(),
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_COMMENT', comment });
    emit('forum:comment-added', { comment, post: state.posts.find((p) => p.id === postId) });
    return comment;
  }, [state.posts]);

  const vote = useCallback((id, value) => dispatch({ type: 'VOTE', id, value }), []);
  const toggleBookmark = useCallback((id) => dispatch({ type: 'TOGGLE_BOOKMARK', id }), []);
  const toggleJoin = useCallback((slug) => {
    emit(state.joined.includes(slug) ? 'community:left' : 'community:joined', { slug });
    dispatch({ type: 'TOGGLE_JOIN', slug });
  }, [state.joined]);

  const value = useMemo(
    () => ({ state, counts, createPost, addComment, vote, toggleBookmark, toggleJoin }),
    [state, counts, createPost, addComment, vote, toggleBookmark, toggleJoin],
  );
  return <ForumContext.Provider value={value}>{children}</ForumContext.Provider>;
}

export function useForum() {
  const ctx = useContext(ForumContext);
  if (!ctx) throw new Error('useForum must be used inside <ForumProvider>');
  return ctx;
}
