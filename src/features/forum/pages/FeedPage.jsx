import { DiscussionFeed } from '../components/DiscussionFeed.jsx';

export default function FeedPage() {
  return (
    <div className="page">
      <header className="page-head">
        <div>
          <h1>Discussions</h1>
          <p className="muted">Questions and reflections from every tradition. Be curious, be kind.</p>
        </div>
      </header>
      <DiscussionFeed />
    </div>
  );
}
