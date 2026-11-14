import { ChevronDown, ChevronUp } from 'lucide-react';
import { useForum } from '../store/ForumContext.jsx';
import { postScore } from '../store/selectors.js';

export function VoteControl({ post }) {
  const { state, vote } = useForum();
  const mine = state.votes[post.id] || 0;
  return (
    <div className="vote" role="group" aria-label="Vote on this discussion">
      <button type="button" className="vote__btn" aria-pressed={mine === 1} aria-label="Upvote" onClick={() => vote(post.id, 1)}>
        <ChevronUp size={20} />
      </button>
      <span className="vote__score" aria-label={`Score ${postScore(post, state.votes)}`}>{postScore(post, state.votes)}</span>
      <button type="button" className="vote__btn vote__btn--down" aria-pressed={mine === -1} aria-label="Downvote" onClick={() => vote(post.id, -1)}>
        <ChevronDown size={20} />
      </button>
    </div>
  );
}
