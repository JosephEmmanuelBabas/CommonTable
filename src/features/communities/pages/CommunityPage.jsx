import { Link, useParams } from 'react-router-dom';
import { PenLine } from 'lucide-react';
import { getCommunity } from '../../../data/communities.js';
import { formatCount } from '../../../shared/utils.js';
import { DiscussionFeed } from '../../forum/components/DiscussionFeed.jsx';
import { JoinButton } from '../components/JoinButton.jsx';
import { useMemberCount } from '../components/CommunityCard.jsx';

function Header({ community }) {
  const members = useMemberCount(community);
  return (
    <header className="community-head panel">
      <div className="community-head__text">
        <h1>{community.name}</h1>
        <p>{community.description}</p>
        <p className="muted">{formatCount(members)} members</p>
      </div>
      <div className="community-head__actions">
        <JoinButton community={community} />
        <Link className="btn" to={`/new?community=${community.slug}`}><PenLine size={16} /> Start a discussion</Link>
      </div>
    </header>
  );
}

export default function CommunityPage() {
  const { slug } = useParams();
  const community = getCommunity(slug);
  if (!community) {
    return (
      <div className="page"><div className="panel empty">
        <h1 className="empty__h">Community not found</h1>
        <Link className="btn btn--primary" to="/communities">Browse communities</Link>
      </div></div>
    );
  }
  return (
    <div className="page">
      <Header community={community} />
      <DiscussionFeed communitySlug={community.slug} />
    </div>
  );
}
