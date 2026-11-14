import { useEffect, useMemo, useState } from 'react';
import './community-features.css';

const STORAGE_KEY = 'weluvjesus.community-events.v1';
const today = new Date();
const futureDate = (days) => {
  const date = new Date(today);
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
};

const initialEvents = [
  { id: 'welcome-table', title: 'Welcome Table & Neighborhood Outreach', description: 'Share a meal, meet our neighbors, and put together care kits for families nearby. All are welcome; bring a friend if you like.', type: 'Outreach', category: 'Service', date: futureDate(3), start: '10:00', end: '12:30', venue: 'Community Hall · 18 Garden Street', link: '', organizer: 'Mia Santos', max: 30, attendees: ['Mia Santos', 'Jordan Lee', 'Sam Rivera'], recurring: false },
  { id: 'sunday-gathering', title: 'Sunday Gathering', description: 'A relaxed morning of worship, scripture, and conversation. Children are welcome.', type: 'Regular Sunday Session', category: 'Worship', date: futureDate(5), start: '09:30', end: '11:00', venue: 'St. Mark Community Chapel', link: '', organizer: 'Pastor Daniel', max: 80, attendees: ['Mia Santos', 'Jordan Lee', 'Sam Rivera', 'Alex Chen', 'Noah Cruz'], recurring: true },
  { id: 'evening-fellowship', title: 'Table Talk: Practicing Gratitude', description: 'An evening of good food and honest conversation about finding gratitude in ordinary days. Please bring a snack to share.', type: 'Fellowship', category: 'Fellowship', date: futureDate(9), start: '18:30', end: '20:00', venue: 'The Garden Room, Chapel Annex', link: '', organizer: 'Jordan Lee', max: 24, attendees: ['Jordan Lee', 'Mia Santos'], recurring: false },
  { id: 'prayer-circle', title: 'Midweek Prayer Circle', description: 'A quiet online space to pray together and support one another through the week.', type: 'Other', category: 'Prayer', date: futureDate(12), start: '19:00', end: '19:45', venue: 'Online', link: 'https://meet.example.org/prayer-circle', organizer: 'Sam Rivera', max: 20, attendees: ['Sam Rivera', 'Mia Santos', 'Noah Cruz'], recurring: true },
];

const initialNotifications = [
  { id: 'n1', kind: 'RSVP confirmation', text: 'You’re on the list for Sunday Gathering.', when: 'Today', unread: true },
  { id: 'n2', kind: 'Event reminder', text: 'Welcome Table & Neighborhood Outreach is coming up soon.', when: 'Today', unread: true },
  { id: 'n3', kind: 'New reply', text: 'Jordan replied to your comment in Table Talk.', when: 'Yesterday', unread: false },
  { id: 'n4', kind: 'Community activity', text: 'The community shared 3 new updates this week.', when: '2 days ago', unread: false },
];

function readEvents() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : initialEvents;
  } catch { return initialEvents; }
}

function formatDate(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
}

function Icon({ name }) {
  const paths = {
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    plus: <path d="M12 5v14M5 12h14"/>,
    close: <path d="m18 6-12 12M6 6l12 12"/>,
    people: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
  };
  return <svg className="cf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function EventCard({ event, joined, onToggle, onDetails }) {
  const full = event.max && event.attendees.length >= Number(event.max) && !joined;
  return <article className="cf-event-card">
    <div className="cf-date-block"><span>{new Date(`${event.date}T12:00:00`).toLocaleDateString(undefined, { month: 'short' }).toUpperCase()}</span><strong>{new Date(`${event.date}T12:00:00`).getDate()}</strong><small>{new Date(`${event.date}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short' })}</small></div>
    <div className="cf-event-main">
      <div className="cf-card-top"><span className="cf-pill">{event.category}</span>{event.recurring && <span className="cf-recurring">↻ Weekly</span>}</div>
      <button className="cf-title-button" onClick={() => onDetails(event)}>{event.title}</button>
      <p className="cf-event-description">{event.description}</p>
      <div className="cf-event-meta"><span><Icon name="clock"/>{event.start}–{event.end}</span><span><Icon name="pin"/>{event.venue}</span></div>
      <div className="cf-event-footer"><span className="cf-attendees"><Icon name="people"/>{event.attendees.length}{event.max ? ` / ${event.max}` : ''} going</span><div className="cf-card-actions"><button className="cf-text-button" onClick={() => onDetails(event)}>Details</button><button className={`cf-button cf-button-small ${joined ? 'cf-button-joined' : ''}`} onClick={() => onToggle(event.id)} disabled={full}>{joined ? 'Going ✓' : full ? 'Full' : 'Join event'}</button></div></div>
    </div>
  </article>;
}

function CreateEventModal({ onClose, onCreate }) {
  const [form, setForm] = useState({ title: '', description: '', type: 'Fellowship', category: 'Fellowship', date: '', start: '18:00', end: '19:00', venue: '', link: '', organizer: 'Mia Santos', max: '', recurring: false });
  const [error, setError] = useState('');
  const update = (key, value) => setForm((old) => ({ ...old, [key]: value }));
  function submit(e) {
    e.preventDefault();
    if (!form.date || form.date < futureDate(0)) return setError('Choose today or a future date.');
    if (form.end <= form.start) return setError('End time must be later than start time.');
    onCreate({ ...form, id: `event-${Date.now()}`, max: form.max ? Number(form.max) : '', attendees: [], recurring: form.recurring });
  }
  return <div className="cf-overlay" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}><section className="cf-modal" role="dialog" aria-modal="true" aria-labelledby="cf-create-title"><div className="cf-modal-head"><div><span className="cf-eyebrow">BRING PEOPLE TOGETHER</span><h2 id="cf-create-title">Create an event</h2></div><button className="cf-icon-button" onClick={onClose} aria-label="Close"><Icon name="close"/></button></div>
    <form onSubmit={submit} className="cf-form"><label className="cf-field cf-span-2">Event title<input required maxLength="90" placeholder="Give your event a name" value={form.title} onChange={(e) => update('title', e.target.value)}/></label>
      <label className="cf-field cf-span-2">Description<textarea required rows="3" placeholder="What will happen at this gathering?" value={form.description} onChange={(e) => update('description', e.target.value)}/></label>
      <label className="cf-field">Event type<select value={form.type} onChange={(e) => update('type', e.target.value)}>{['Outreach', 'Fellowship', 'Regular Sunday Session', 'Other'].map((x) => <option key={x}>{x}</option>)}</select></label>
      <label className="cf-field">Religious category<select value={form.category} onChange={(e) => update('category', e.target.value)}>{['Worship', 'Prayer', 'Scripture study', 'Fellowship', 'Service', 'Youth', 'Other'].map((x) => <option key={x}>{x}</option>)}</select></label>
      <label className="cf-field">Date<input required type="date" min={futureDate(0)} value={form.date} onChange={(e) => update('date', e.target.value)}/></label><div className="cf-time-fields"><label className="cf-field">Starts<input required type="time" value={form.start} onChange={(e) => update('start', e.target.value)}/></label><label className="cf-field">Ends<input required type="time" value={form.end} onChange={(e) => update('end', e.target.value)}/></label></div>
      <label className="cf-field cf-span-2">Venue / location<input required placeholder="Address or ‘Online’" value={form.venue} onChange={(e) => update('venue', e.target.value)}/></label>
      <label className="cf-field cf-span-2">Online meeting link <span className="cf-optional">Optional</span><input type="url" placeholder="https://…" value={form.link} onChange={(e) => update('link', e.target.value)}/></label>
      <label className="cf-field">Organizer<input required value={form.organizer} onChange={(e) => update('organizer', e.target.value)}/></label><label className="cf-field">Maximum participants <span className="cf-optional">Optional</span><input type="number" min="1" placeholder="No limit" value={form.max} onChange={(e) => update('max', e.target.value)}/></label>
      <label className="cf-check cf-span-2"><input type="checkbox" checked={form.recurring} onChange={(e) => update('recurring', e.target.checked)}/> Repeat weekly <span>Save this as a weekly gathering</span></label>
      {error && <p className="cf-form-error cf-span-2" role="alert">{error}</p>}<div className="cf-form-actions cf-span-2"><button type="button" className="cf-button cf-button-quiet" onClick={onClose}>Cancel</button><button className="cf-button" type="submit"><Icon name="plus"/> Publish event</button></div>
    </form></section></div>;
}

export default function CommunityFeatures({ displayName = 'Mia Santos', onNavigate }) {
  const [events, setEvents] = useState(readEvents);
  const [tab, setTab] = useState('Events');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All categories');
  const [range, setRange] = useState('Upcoming');
  const [showCreate, setShowCreate] = useState(false);
  const [selected, setSelected] = useState(null);
  const [notifications, setNotifications] = useState(() => { try { return JSON.parse(localStorage.getItem('weluvjesus.community-notifications.v1')) || initialNotifications; } catch { return initialNotifications; } });
  const [view, setView] = useState('List');
  useEffect(() => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(events)); } catch { /* Storage can be unavailable in private browsing. */ } }, [events]);
  useEffect(() => { try { localStorage.setItem('weluvjesus.community-notifications.v1', JSON.stringify(notifications)); } catch { /* Storage can be unavailable in private browsing. */ } }, [notifications]);
  const joined = (event) => event.attendees.includes(displayName);
  const categories = useMemo(() => ['All categories', ...new Set(events.map((e) => e.category))], [events]);
  const visibleEvents = useMemo(() => events.filter((e) => {
    const date = new Date(`${e.date}T23:59:00`);
    return date >= new Date(new Date().setHours(0, 0, 0, 0)) && (category === 'All categories' || e.category === category) && (range === 'Upcoming' || date <= new Date(Date.now() + (range === 'This week' ? 7 : 30) * 86400000)) && `${e.title} ${e.description} ${e.venue}`.toLowerCase().includes(query.toLowerCase());
  }).sort((a, b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start)), [events, category, range, query]);
  function toggleJoin(id) {
    const event = events.find((e) => e.id === id); if (!event) return;
    const already = joined(event);
    setEvents((items) => items.map((e) => e.id !== id ? e : { ...e, attendees: already ? e.attendees.filter((n) => n !== displayName) : [...e.attendees, displayName] }));
    setNotifications((items) => [{ id: `n${Date.now()}`, kind: already ? 'RSVP updated' : 'RSVP confirmation', text: already ? `You left ${event.title}.` : `You’re on the list for ${event.title}.`, when: 'Just now', unread: true }, ...items]);
    if (selected?.id === id) setSelected((old) => ({ ...old, attendees: already ? old.attendees.filter((n) => n !== displayName) : [...old.attendees, displayName] }));
  }
  function createEvent(event) {
    const instances = event.recurring ? Array.from({ length: 8 }, (_, week) => {
      const date = new Date(`${event.date}T12:00:00`);
      date.setDate(date.getDate() + week * 7);
      return { ...event, id: `${event.id}-${week + 1}`, date: date.toISOString().slice(0, 10), attendees: [] };
    }) : [event];
    setEvents((items) => [...items, ...instances]); setShowCreate(false); setTab('Events');
  }

  return <main className="cf-shell">
    <header className="cf-header"><div className="cf-brand"><span className="cf-brand-mark">✳</span><span>Gather<span className="cf-brand-dot">.</span></span></div><nav className="cf-nav" aria-label="Community features">{['Events', 'My profile', 'Notifications'].map((item) => <button key={item} onClick={() => setTab(item)} className={`cf-nav-item ${tab === item ? 'active' : ''}`}>{item === 'Events' ? <Icon name="calendar"/> : item === 'My profile' ? <Icon name="user"/> : <Icon name="bell"/>}{item}{item === 'Notifications' && notifications.some((n) => n.unread) && <i className="cf-notif-dot"/>}</button>)}</nav><button className="cf-user-chip" onClick={() => setTab('My profile')}><span className="cf-avatar">M</span><span>{displayName}</span></button></header>
    {tab === 'Events' && <><section className="cf-hero"><div className="cf-hero-copy"><span className="cf-eyebrow">FAITH IS BETTER TOGETHER</span><h1>Make room<br/>for <em>community.</em></h1><p>Find a gathering, lend a hand, or create a moment that brings us closer.</p><button className="cf-button cf-hero-button" onClick={() => setShowCreate(true)}><Icon name="plus"/> Create an event</button></div><div className="cf-hero-art" aria-hidden="true"><div className="cf-sun"/><div className="cf-arch"><div className="cf-arch-inner"/><div className="cf-figure cf-figure-one"/><div className="cf-figure cf-figure-two"/><div className="cf-figure cf-figure-three"/><span className="cf-spark cf-spark-one">✳</span><span className="cf-spark cf-spark-two">✦</span></div><span className="cf-art-caption">gather · grow · give</span></div></section>
      <section className="cf-content"><div className="cf-section-head"><div><span className="cf-eyebrow">FIND YOUR PEOPLE</span><h2>Upcoming gatherings <span className="cf-count">{visibleEvents.length}</span></h2></div><div className="cf-view-toggle"><button className={view === 'List' ? 'selected' : ''} onClick={() => setView('List')}>List</button><button className={view === 'Calendar' ? 'selected' : ''} onClick={() => setView('Calendar')}>Calendar</button></div></div>
        <div className="cf-filters"><label className="cf-search"><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search gatherings" aria-label="Search gatherings"/></label><select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">{categories.map((c) => <option key={c}>{c}</option>)}</select><select value={range} onChange={(e) => setRange(e.target.value)} aria-label="Filter by date"><option>Upcoming</option><option>This week</option><option>Next 30 days</option></select></div>
        {view === 'List' ? <div className="cf-events-list">{visibleEvents.map((event) => <EventCard key={event.id} event={event} joined={joined(event)} onToggle={toggleJoin} onDetails={setSelected}/>)}{visibleEvents.length === 0 && <div className="cf-empty"><span>✳</span><h3>No gatherings found</h3><p>Try a different search or create a new event.</p><button className="cf-button" onClick={() => setShowCreate(true)}>Create an event</button></div>}</div> : <div className="cf-calendar"><div className="cf-calendar-head"><span>Next 30 days</span><span>{visibleEvents.length} gatherings</span></div><div className="cf-calendar-items">{visibleEvents.map((event) => <button className="cf-calendar-item" key={event.id} onClick={() => setSelected(event)}><span className="cf-calendar-date">{formatDate(event.date)}</span><span className="cf-calendar-line"/><span className="cf-calendar-copy"><strong>{event.title}</strong><small>{event.start} · {event.venue}</small></span><span className="cf-pill">{event.category}</span></button>)}{visibleEvents.length === 0 && <p className="cf-calendar-empty">No events in this date range.</p>}</div></div>}</section>
    </>}
    {tab === 'My profile' && <section className="cf-content cf-profile-page"><div className="cf-profile-banner"/><div className="cf-profile-card"><div className="cf-profile-top"><div className="cf-profile-avatar">M</div><button className="cf-button cf-button-quiet" onClick={() => window.alert('Profile editing will be available when profiles are connected to your account.')}>Edit profile</button></div><h1>{displayName}</h1><p className="cf-profile-location">✦ &nbsp;Finding faith in everyday life</p><p className="cf-bio">“Let all that you do be done in love.” I enjoy sharing meals, exploring scripture, and showing up for our neighbors.</p><div className="cf-interest-list"><span>My interests</span>{['Worship', 'Service', 'Scripture study'].map((x) => <span className="cf-pill" key={x}>{x}</span>)}</div></div><div className="cf-profile-events"><div className="cf-profile-column"><span className="cf-eyebrow">MADE WITH CARE</span><h2>Events I created <span className="cf-count">{events.filter((e) => e.organizer === displayName).length}</span></h2>{events.filter((e) => e.organizer === displayName).length ? events.filter((e) => e.organizer === displayName).map((e) => <button key={e.id} className="cf-mini-event" onClick={() => setSelected(e)}><span className="cf-mini-date">{formatDate(e.date)}</span><strong>{e.title}</strong><span>›</span></button>) : <p className="cf-muted">Your gatherings will show up here.</p>}</div><div className="cf-profile-column"><span className="cf-eyebrow">SHOWING UP</span><h2>Events I joined <span className="cf-count">{events.filter(joined).length}</span></h2>{events.filter(joined).length ? events.filter(joined).sort((a,b)=>a.date.localeCompare(b.date)).map((e) => <button key={e.id} className="cf-mini-event" onClick={() => setSelected(e)}><span className="cf-mini-date">{formatDate(e.date)}</span><strong>{e.title}</strong><span>›</span></button>) : <p className="cf-muted">Join an event and it will show up here.</p>}</div></div></section>}
    {tab === 'Notifications' && <section className="cf-content cf-notifications-page"><div className="cf-section-head"><div><span className="cf-eyebrow">A LITTLE NOTE FROM YOUR COMMUNITY</span><h1>Your notifications</h1></div><button className="cf-text-button" onClick={() => setNotifications((items) => items.map((n) => ({ ...n, unread: false })))}>Mark all as read</button></div><div className="cf-notification-list">{notifications.map((n) => <article className={`cf-notification ${n.unread ? 'unread' : ''}`} key={n.id}><span className="cf-notification-icon">{n.kind.includes('Event') ? <Icon name="calendar"/> : n.kind.includes('RSVP') ? <Icon name="people"/> : n.kind.includes('reply') ? '↩' : '✳'}</span><div><span className="cf-notification-kind">{n.kind}</span><p>{n.text}</p><small>{n.when}</small></div>{n.unread && <i className="cf-unread-dot"/>}</article>)}{notifications.length === 0 && <div className="cf-empty"><span>✳</span><h3>You’re all caught up</h3></div>}</div><p className="cf-mock-note">Event reminders, RSVP updates, replies, and community activity appear here.</p></section>}
    <footer className="cf-footer"><span>Gather<span className="cf-brand-dot">.</span> &nbsp;A place to grow together.</span><span>Made for community, with care.</span></footer>
    {showCreate && <CreateEventModal onClose={() => setShowCreate(false)} onCreate={createEvent}/>}
    {selected && <div className="cf-overlay" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && setSelected(null)}><section className="cf-modal cf-detail-modal" role="dialog" aria-modal="true" aria-labelledby="cf-detail-title"><div className="cf-modal-head"><span className="cf-pill">{selected.category}</span><button className="cf-icon-button" onClick={() => setSelected(null)} aria-label="Close"><Icon name="close"/></button></div><span className="cf-eyebrow">{formatDate(selected.date)} · {selected.start}–{selected.end}</span><h2 id="cf-detail-title">{selected.title}</h2><p className="cf-detail-description">{selected.description}</p><div className="cf-detail-facts"><div><Icon name="pin"/><span><strong>Where</strong>{selected.venue}</span></div><div><Icon name="user"/><span><strong>Organizer</strong>{selected.organizer}</span></div><div><Icon name="people"/><span><strong>Attending</strong>{selected.attendees.length}{selected.max ? ` of ${selected.max}` : ''} people</span></div>{selected.link && <div><Icon name="calendar"/><span><strong>Online</strong><a href={selected.link} target="_blank" rel="noreferrer">Join meeting ↗</a></span></div>}</div><div className="cf-attendee-preview"><strong>Going</strong><div className="cf-attendee-avatars">{selected.attendees.slice(0, 5).map((name, i) => <span title={name} key={`${name}-${i}`}>{name.split(' ').map((x) => x[0]).join('')}</span>)}{selected.attendees.length > 5 && <span>+{selected.attendees.length - 5}</span>}{!selected.attendees.length && <small>Be the first to join.</small>}</div></div><div className="cf-form-actions"><button className="cf-button cf-button-quiet" onClick={() => setSelected(null)}>Close</button><button className={`cf-button ${joined(selected) ? 'cf-button-joined' : ''}`} onClick={() => toggleJoin(selected.id)}>{joined(selected) ? 'Leave event' : 'Join event'}</button></div></section></div>}
  </main>;
}
