import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { PenLine } from 'lucide-react';
import { APP_NAME } from '../shared/config.js';
import { headerSlots, navItems } from '../shared/integration.js';
import { communities } from '../data/communities.js';
import { useForum } from '../features/forum/store/ForumContext.jsx';

function Brand() {
  return (
    <Link to="/" className="brand" aria-label={`${APP_NAME} home`}>
      <svg className="brand__mark" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="#6D4BA0" />
        <path d="M9 24V15a7 7 0 0 1 14 0v9" fill="none" stroke="#F7F5F0" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="16" cy="19" r="2.2" fill="#E9E1F5" />
      </svg>
      <span className="brand__name">{APP_NAME}</span>
    </Link>
  );
}

const linkClass = ({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link');

export default function AppShell() {
  const { state } = useForum();
  const { pathname } = useLocation();
  const mine = communities.filter((c) => state.joined.includes(c.slug));
  const tabs = navItems.filter((i) => i.mobile !== false).slice(0, 4);

  return (
    <div className="shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <aside className="sidebar">
        <Brand />
        <nav aria-label="Main">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={linkClass}><Icon size={19} aria-hidden="true" />{label}</NavLink>
          ))}
        </nav>
        <nav aria-label="Your communities" className="sidebar__section">
          <h2 className="sidebar__heading">Your communities</h2>
          {mine.length ? mine.map((c) => (
            <NavLink key={c.slug} to={`/c/${c.slug}`} className={linkClass}><span className="dot" aria-hidden="true" />{c.name}</NavLink>
          )) : <p className="muted sidebar__empty">Join a community to see it here.</p>}
        </nav>
      </aside>

      <div className="shell__main">
        <header className="topbar">
          <div className="topbar__brand"><Brand /></div>
          <div className="topbar__right">
            {headerSlots.map((Slot, i) => <Slot key={i} />)}
            {pathname !== '/new' && <Link className="btn btn--primary topbar__cta" to="/new"><PenLine size={16} /> Ask a question</Link>}
          </div>
        </header>
        <main id="main"><Outlet /></main>
      </div>

      <nav className="tabbar" aria-label="Main">
        {tabs.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => (isActive ? 'tab tab--active' : 'tab')}>
            <Icon size={22} aria-hidden="true" /><span>{label}</span>
          </NavLink>
        ))}
        <Link to="/new" className="tab tab--post"><PenLine size={22} aria-hidden="true" /><span>Post</span></Link>
      </nav>
    </div>
  );
}
