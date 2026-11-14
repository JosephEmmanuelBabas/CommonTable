import { Bookmark } from 'lucide-react';
import { useForum } from '../store/ForumContext.jsx';

export function BookmarkButton({ postId }) {
  const { state, toggleBookmark } = useForum();
  const saved = state.bookmarks.includes(postId);
  return (
    <button type="button" className="action" aria-pressed={saved} onClick={() => toggleBookmark(postId)}>
      <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} />
      <span>{saved ? 'Saved' : 'Save'}</span>
    </button>
  );
}
