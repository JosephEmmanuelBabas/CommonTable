import { Bookmark, Home } from 'lucide-react';
import FeedPage from './pages/FeedPage.jsx';
import PostPage from './pages/PostPage.jsx';
import CreatePostPage from './pages/CreatePostPage.jsx';
import BookmarksPage from './pages/BookmarksPage.jsx';

export default {
  nav: [
    { to: '/', label: 'Home', icon: Home, order: 10, end: true },
    { to: '/saved', label: 'Saved', icon: Bookmark, order: 30 },
  ],
  routes: [
    { index: true, element: <FeedPage /> },
    { path: 'post/:postId', element: <PostPage /> },
    { path: 'new', element: <CreatePostPage /> },
    { path: 'saved', element: <BookmarksPage /> },
  ],
};
