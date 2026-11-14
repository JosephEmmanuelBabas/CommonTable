import { Link } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import { AuthorBadge } from '../../../shared/ui/index.js';
import { getCommunity } from '../../../data/communities.js';
import { timeAgo } from '../../../shared/utils.js';
import { useForum } from '../store/ForumContext.jsx';
import { VoteControl } from './VoteControl.jsx';
import { BookmarkButton } from './BookmarkButton.jsx';

/** Reusable post row/detail. `full` shows the whole body instead of an excerpt. */
export function PostCard({ post, full = false }) {
  const { counts } = useForum();
  const community = getCommunity(post.communitySlug);
  const n = counts[post.id] || 0;
  return (
    <article className={full ? 'post post--full' : 'post'}>
      <VoteControl post={post} />
      <div className="post__main">
        <div className="post__meta">
          <AuthorBadge author={post.author} size={24} />
          <span className="muted">in</span>
          <Link className="post__community" to={`/c/${post.communitySlug}`}>{community?.name ?? 'Community'}</Link>
          <time className="muted" dateTime={post.createdAt}>{timeAgo(post.createdAt)}</time>
        </div>
        <h2 className="post__title">{full ? post.title : <Link to={`/post/${post.id}`}>{post.title}</Link>}</h2>
        <p className={full ? 'post__body' : 'post__body post__body--clamp'}>{post.body}</p>
        <div className="post__actions">
          {full ? (
            <span className="action action--static"><MessageSquare size={17} />{n} {n === 1 ? 'comment' : 'comments'}</span>
          ) : (
            <Link className="action" to={`/post/${post.id}#comments`}>
              <MessageSquare size={17} />{n} {n === 1 ? 'comment' : 'comments'}
            </Link>
          )}
          <BookmarkButton postId={post.id} />
        </div>
      </div>
    </article>
  );
}
