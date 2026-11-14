import { Users } from 'lucide-react';
import CommunitiesPage from './pages/CommunitiesPage.jsx';
import CommunityPage from './pages/CommunityPage.jsx';

export default {
  nav: [{ to: '/communities', label: 'Communities', icon: Users, order: 20 }],
  routes: [
    { path: 'communities', element: <CommunitiesPage /> },
    { path: 'c/:slug', element: <CommunityPage /> },
  ],
};
