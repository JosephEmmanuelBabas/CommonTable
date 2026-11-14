import { useState } from 'react';
import { useForum } from '../store/ForumContext.jsx';
import { AnonymousToggle } from './AnonymousToggle.jsx';

/** Anonymous toggle is per comment and independent of the post's setting. */
export function CommentForm({ postId, parentId = null, onDone, autoFocus = false, label = 'Add a comment' }) {
  const { addComment } = useForum();
  const [body, setBody] = useState('');
  const [anon, setAnon] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (!body.trim()) return;
    addComment({ postId, parentId, body, anonymous: anon });
    setBody(''); setAnon(false); onDone?.();
  };
  return (
    <form className="comment-form" onSubmit={submit}>
      <label className="visually-hidden" htmlFor={`cf-${parentId ?? 'root'}`}>{label}</label>
      <textarea id={`cf-${parentId ?? 'root'}`} className="input" rows={3} autoFocus={autoFocus} placeholder={label}
        value={body} onChange={(e) => setBody(e.target.value)} />
      <div className="comment-form__row">
        <AnonymousToggle checked={anon} onChange={setAnon} label="Comment anonymously" />
        <div className="comment-form__buttons">
          {onDone && <button type="button" className="btn" onClick={onDone}>Cancel</button>}
          <button type="submit" className="btn btn--primary" disabled={!body.trim()}>{parentId ? 'Reply' : 'Post comment'}</button>
        </div>
      </div>
    </form>
  );
}
