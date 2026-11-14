import { useMemo, useState } from 'react';
import { Reply } from 'lucide-react';
import { AuthorBadge } from '../../../shared/ui/index.js';
import { timeAgo } from '../../../shared/utils.js';
import { useForum } from '../store/ForumContext.jsx';
import { CommentForm } from './CommentForm.jsx';

const MAX_INDENT = 4; // deeper replies stay at this indent so mobile stays readable

function buildTree(comments) {
  const byParent = new Map();
  comments.forEach((c) => byParent.set(c.parentId, [...(byParent.get(c.parentId) ?? []), c]));
  return byParent;
}

function CommentNode({ comment, byParent, depth, postId }) {
  const [replying, setReplying] = useState(false);
  const children = byParent.get(comment.id) ?? [];
  return (
    <li className="comment">
      <div className="comment__head">
        <AuthorBadge author={comment.author} size={24} />
        <time className="muted" dateTime={comment.createdAt}>{timeAgo(comment.createdAt)}</time>
      </div>
      <p className="comment__body">{comment.body}</p>
      <button type="button" className="action" onClick={() => setReplying((v) => !v)} aria-expanded={replying}>
        <Reply size={16} /> Reply
      </button>
      {replying && (
        <CommentForm postId={postId} parentId={comment.id} autoFocus label="Write a reply" onDone={() => setReplying(false)} />
      )}
      {children.length > 0 && (
        <ul className={depth < MAX_INDENT ? 'comment-list comment-list--nested' : 'comment-list'}>
          {children.map((c) => <CommentNode key={c.id} comment={c} byParent={byParent} depth={depth + 1} postId={postId} />)}
        </ul>
      )}
    </li>
  );
}

export function CommentThread({ postId }) {
  const { state } = useForum();
  const comments = useMemo(
    () => state.comments.filter((c) => c.postId === postId).sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)),
    [state.comments, postId],
  );
  const byParent = useMemo(() => buildTree(comments), [comments]);
  const roots = byParent.get(null) ?? [];
  return (
    <section id="comments" aria-labelledby="comments-h" className="panel comments">
      <h2 id="comments-h" className="comments__title">{comments.length} {comments.length === 1 ? 'comment' : 'comments'}</h2>
      <CommentForm postId={postId} />
      {roots.length ? (
        <ul className="comment-list">
          {roots.map((c) => <CommentNode key={c.id} comment={c} byParent={byParent} depth={0} postId={postId} />)}
        </ul>
      ) : <p className="muted">No comments yet. Share a thought to get the conversation started.</p>}
    </section>
  );
}
