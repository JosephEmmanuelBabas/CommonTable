import { DiscussionFeed } from '../components/DiscussionFeed.jsx';

export default function BookmarksPage() {
  return (
    <div className="page">
      <header className="page-head"><div><h1>Saved discussions</h1><p className="muted">Discussions you have bookmarked on this device.</p></div></header>
      <DiscussionFeed savedOnly emptyText="Use Save on any discussion to keep it here." />
    </div>
  );
}
