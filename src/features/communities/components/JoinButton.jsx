import { Check, Plus } from 'lucide-react';
import { useForum } from '../../forum/store/ForumContext.jsx';

export function JoinButton({ community }) {
  const { state, toggleJoin } = useForum();
  const joined = state.joined.includes(community.slug);
  return (
    <button type="button" className={joined ? 'btn btn--joined' : 'btn btn--primary'} aria-pressed={joined}
      aria-label={`${joined ? 'Leave' : 'Join'} ${community.name}`} onClick={() => toggleJoin(community.slug)}>
      {joined ? <><Check size={16} /> Joined</> : <><Plus size={16} /> Join</>}
    </button>
  );
}
