import { Link } from 'react-router-dom';
import { useForum } from '../../forum/store/ForumContext.jsx';
import { formatCount } from '../../../shared/utils.js';
import { JoinButton } from './JoinButton.jsx';

/** Member count = mock base + 1 when the current user has joined. */
export const useMemberCount = (community) => {
  const { state } = useForum();
  return community.members + (state.joined.includes(community.slug) ? 1 : 0);
};

export function CommunityCard({ community }) {
  const members = useMemberCount(community);
  return (
    <article className="community-card">
      <div className="community-card__top">
        <span className="community-card__mark" aria-hidden="true">{community.name[0]}</span>
        <h2 className="community-card__name"><Link to={`/c/${community.slug}`}>{community.name}</Link></h2>
      </div>
      <p className="community-card__desc">{community.description}</p>
      <div className="community-card__foot">
        <span className="muted">{formatCount(members)} members</span>
        <JoinButton community={community} />
      </div>
    </article>
  );
}
