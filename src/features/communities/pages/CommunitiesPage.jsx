import { communities } from '../../../data/communities.js';
import { CommunityCard } from '../components/CommunityCard.jsx';

export default function CommunitiesPage() {
  return (
    <div className="page page--wide">
      <header className="page-head"><div><h1>Communities</h1><p className="muted">Join the traditions and topics you care about. Everyone is welcome to read and ask.</p></div></header>
      <div className="community-grid">{communities.map((c) => <CommunityCard key={c.slug} community={c} />)}</div>
    </div>
  );
}
