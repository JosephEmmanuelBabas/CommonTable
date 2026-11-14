import { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useForum } from '../store/ForumContext.jsx';
import { PostCard } from '../components/PostCard.jsx';
import { CommentThread } from '../components/CommentThread.jsx';

export default function PostPage() {
  const { postId } = useParams();
  const { hash } = useLocation();
  const { state } = useForum();
  const post = state.posts.find((p) => p.id === postId);

  useEffect(() => { if (hash) document.querySelector(hash)?.scrollIntoView(); }, [hash, post]);

  if (!post) {
    return (
      <div className="page"><div className="panel empty">
        <h1 className="empty__h">Discussion not found</h1>
        <p className="muted">It may have been removed, or the link is incorrect.</p>
        <Link className="btn btn--primary" to="/">Back to discussions</Link>
      </div></div>
    );
  }
  return (
    <div className="page">
      <Link className="back" to={`/c/${post.communitySlug}`}><ArrowLeft size={16} /> Back to community</Link>
      <div className="panel feed"><PostCard post={post} full /></div>
      <CommentThread postId={post.id} />
    </div>
  );
}
