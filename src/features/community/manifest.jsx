import { CalendarDays } from 'lucide-react';
import CommunityFeatures from './CommunityFeatures.jsx';
import { currentUser } from '../../shared/session.js';

export default {
  nav: [{ to: '/events', label: 'Events', icon: CalendarDays, order: 40 }],
  routes: [{ path: 'events', element: <CommunityFeatures displayName={currentUser.displayName} /> }],
};
