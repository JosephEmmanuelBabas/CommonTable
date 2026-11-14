import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App.jsx';

const setup = (path = '/') => {
  const user = userEvent.setup();
  render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);
  return user;
};

describe('forum flows', () => {
  it('renders the feed with seeded discussions', () => {
    setup();
    expect(screen.getByRole('heading', { name: 'Discussions' })).toBeInTheDocument();
    expect(screen.getByText(/daily prayer habit/i)).toBeInTheDocument();
  });

  it('searches and sorts', async () => {
    const user = setup();
    await user.type(screen.getByRole('searchbox', { name: /search discussions/i }), 'ramadan');
    expect(screen.getByText(/Ramadan fasting while travelling/i)).toBeInTheDocument();
    expect(screen.queryByText(/daily prayer habit/i)).not.toBeInTheDocument();
    await user.clear(screen.getByRole('searchbox'));
    await user.type(screen.getByRole('searchbox'), 'zzzz');
    expect(screen.getByText(/No discussions match/i)).toBeInTheDocument();
    await user.clear(screen.getByRole('searchbox'));
    await user.click(screen.getByRole('button', { name: 'Popular' }));
    const feed = screen.getByRole('region', { name: 'Discussions' });
    const titles = within(feed).getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    expect(titles[0]).toMatch(/Struggling with doubt/); // highest score in seed
  });

  it('votes and bookmarks, and lists saved posts', async () => {
    const user = setup();
    const card = screen.getByText(/daily prayer habit/i).closest('article');
    const score = () => within(card).getByLabelText(/^Score/).textContent;
    expect(score()).toBe('40');
    await user.click(within(card).getByRole('button', { name: 'Upvote' }));
    expect(score()).toBe('41');
    await user.click(within(card).getByRole('button', { name: 'Downvote' }));
    expect(score()).toBe('39');
    await user.click(within(card).getByRole('button', { name: /^Save/ }));
    expect(within(card).getByRole('button', { name: /^Saved/ })).toHaveAttribute('aria-pressed', 'true');
    await user.click(screen.getAllByRole('link', { name: 'Saved' })[0]);
    expect(screen.getByText(/daily prayer habit/i)).toBeInTheDocument();
    expect(screen.queryByText(/Ramadan fasting/i)).not.toBeInTheDocument();
  });

  it('validates the create form, then posts anonymously without leaking identity', async () => {
    const user = setup('/new');
    await user.click(screen.getByRole('button', { name: 'Post question' }));
    expect(screen.getByText(/title of at least 5/i)).toBeInTheDocument();
    expect(screen.getByText(/Choose a category/i)).toBeInTheDocument();

    await user.type(screen.getByLabelText('Title'), 'A private question about grief');
    await user.selectOptions(screen.getByLabelText('Category'), 'christianity');
    await user.type(screen.getByLabelText('Description'), 'How do others find comfort after loss?');
    await user.click(screen.getByRole('switch', { name: /post anonymously/i }));
    expect(screen.getByRole('note')).toHaveTextContent(/not secure anonymity/i);
    await user.click(screen.getByRole('button', { name: 'Post question' }));

    const article = (await screen.findByText('A private question about grief')).closest('article');
    expect(within(article).getByText('Anonymous member')).toBeInTheDocument();
    expect(article).not.toHaveTextContent('guest_member');
    expect(localStorage.getItem('commontable:forum:v1')).not.toContain('guest_member');

    // comments: one named, one anonymous, one nested reply; the toggle is independent of the post
    const box = screen.getByRole('textbox', { name: 'Add a comment' });
    await user.type(box, 'Named comment here');
    await user.click(screen.getByRole('button', { name: 'Post comment' }));
    await user.type(box, 'Hidden comment here');
    await user.click(within(screen.getByRole('region', { name: /comment/i })).getAllByRole('switch')[0]);
    await user.click(screen.getByRole('button', { name: 'Post comment' }));

    const named = screen.getByText('Named comment here').closest('li');
    expect(within(named).getByText('guest_member')).toBeInTheDocument();
    const hidden = screen.getByText('Hidden comment here').closest('li');
    expect(within(hidden).getByText('Anonymous member')).toBeInTheDocument();
    expect(hidden).not.toHaveTextContent('guest_member');

    await user.click(within(named).getByRole('button', { name: /reply/i }));
    const replyBox = screen.getByRole('textbox', { name: 'Write a reply' });
    await user.type(replyBox, 'Nested reply text');
    await user.click(within(replyBox.closest('form')).getByRole('button', { name: 'Reply' }));
    expect(within(screen.getByText('Named comment here').closest('li')).getByText('Nested reply text')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '3 comments' })).toBeInTheDocument();
  });

  it('joins and leaves a community and updates member count and community feed', async () => {
    const user = setup('/communities');
    const card = screen.getByRole('heading', { name: 'Islam' }).closest('article');
    expect(within(card).getByText('12,960 members')).toBeInTheDocument();
    await user.click(within(card).getByRole('button', { name: 'Join Islam' }));
    expect(within(card).getByText('12,961 members')).toBeInTheDocument();
    expect(within(card).getByRole('button', { name: 'Leave Islam' })).toBeInTheDocument();
    await user.click(within(card).getByRole('button', { name: 'Leave Islam' }));
    expect(within(card).getByText('12,960 members')).toBeInTheDocument();

    await user.click(within(card).getByRole('link', { name: 'Islam' }));
    expect(screen.getByText(/Ramadan fasting while travelling/i)).toBeInTheDocument();
    expect(screen.queryByText(/daily prayer habit/i)).not.toBeInTheDocument();
  });
});
