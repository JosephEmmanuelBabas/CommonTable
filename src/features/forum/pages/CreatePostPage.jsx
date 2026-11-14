import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Info } from 'lucide-react';
import { communities, getCommunity } from '../../../data/communities.js';
import { useForum } from '../store/ForumContext.jsx';
import { AnonymousToggle } from '../components/AnonymousToggle.jsx';

export default function CreatePostPage() {
  const { createPost } = useForum();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const preset = getCommunity(params.get('community'))?.slug ?? '';
  const [form, setForm] = useState({ title: '', body: '', communitySlug: preset, anonymous: false });
  const [errors, setErrors] = useState({});
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (form.title.trim().length < 5) next.title = 'Enter a title of at least 5 characters.';
    if (form.body.trim().length < 10) next.body = 'Add a description of at least 10 characters.';
    if (!form.communitySlug) next.communitySlug = 'Choose a category for your question.';
    setErrors(next);
    if (Object.keys(next).length) return;
    navigate(`/post/${createPost(form).id}`);
  };

  return (
    <div className="page page--narrow">
      <header className="page-head"><div><h1>Ask a question</h1><p className="muted">Share a question or start a discussion with the community.</p></div></header>
      <form className="panel form" onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="title">Title</label>
          <input id="title" className="input" maxLength={150} value={form.title} onChange={(e) => set('title')(e.target.value)}
            aria-invalid={!!errors.title} aria-describedby={errors.title ? 'title-err' : undefined} placeholder="What would you like to ask?" />
          {errors.title && <span id="title-err" className="field-error">{errors.title}</span>}
        </div>
        <div className="field">
          <label htmlFor="category">Category</label>
          <select id="category" className="input" value={form.communitySlug} onChange={(e) => set('communitySlug')(e.target.value)}
            aria-invalid={!!errors.communitySlug} aria-describedby={errors.communitySlug ? 'cat-err' : undefined}>
            <option value="">Choose a community</option>
            {communities.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
          {errors.communitySlug && <span id="cat-err" className="field-error">{errors.communitySlug}</span>}
        </div>
        <div className="field">
          <label htmlFor="body">Description</label>
          <textarea id="body" className="input" rows={8} value={form.body} onChange={(e) => set('body')(e.target.value)}
            aria-invalid={!!errors.body} aria-describedby={errors.body ? 'body-err' : undefined} placeholder="Give some context so others can respond thoughtfully." />
          {errors.body && <span id="body-err" className="field-error">{errors.body}</span>}
        </div>
        <AnonymousToggle checked={form.anonymous} onChange={set('anonymous')} label="Post anonymously"
          hint="Your username and avatar will not be shown on this post." />
        {form.anonymous && (
          <p className="notice" role="note"><Info size={16} aria-hidden="true" />
            <span>This prototype hides your name and avatar from other members, but it is not secure anonymity. Data is stored in your browser and there is no real account system yet, so avoid sharing details that could identify you.</span></p>
        )}
        <div className="form__actions">
          <button type="button" className="btn" onClick={() => navigate(-1)}>Cancel</button>
          <button type="submit" className="btn btn--primary">Post question</button>
        </div>
      </form>
    </div>
  );
}
