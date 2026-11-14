/** Mock seed content, written as a snapshot of what a backend would return. */
const ago = (min) => new Date(Date.now() - min * 60000).toISOString();
const u = (username) => ({ id: `u_${username}`, username });

export const seedPosts = [
  { id: 'p1', title: 'How do you keep a daily prayer habit when life gets busy?', body: 'I have tried setting alarms and keeping a prayer corner, but after a few weeks the habit fades. What has actually worked for you? Short routines, community accountability, something else?', communitySlug: 'christianity', author: u('mira_k'), createdAt: ago(35), upvotes: 42, downvotes: 2 },
  { id: 'p2', title: 'Question about Ramadan fasting while travelling', body: 'I am travelling for work next month during Ramadan. Can someone explain how different schools of thought approach fasting during travel, and how people decide what to do in practice?', communitySlug: 'islam', author: u('yusuf_a'), createdAt: ago(120), upvotes: 67, downvotes: 3 },
  { id: 'p3', title: 'Struggling with doubt. Is that a normal part of faith?', body: 'I have been going to services my whole life, but lately I question a lot of what I was taught. I feel guilty saying it out loud to anyone I know. Has anyone been through this?', communitySlug: 'philosophy-spirituality', author: null, createdAt: ago(210), upvotes: 128, downvotes: 4 },
  { id: 'p4', title: 'What is the difference between samatha and vipassana practice?', body: 'I started sitting daily with a breath focus and my teacher mentioned both terms. I would love a plain-language explanation and how people combine them.', communitySlug: 'buddhism', author: u('tenzin_w'), createdAt: ago(480), upvotes: 54, downvotes: 1 },
  { id: 'p5', title: 'Preparing a Shabbat dinner for guests of other faiths', body: 'We are hosting colleagues who have never attended a Shabbat meal. What should I explain beforehand, and what is the best way to make everyone feel welcome without turning it into a lecture?', communitySlug: 'judaism', author: u('ruth_levi'), createdAt: ago(900), upvotes: 39, downvotes: 0 },
  { id: 'p6', title: 'Why do some Catholics receive on the tongue and others in the hand?', body: 'I recently moved parishes and noticed both practices. Is there a reason behind each, and is one preferred by the Church?', communitySlug: 'catholicism', author: u('sister_agnes'), createdAt: ago(1500), upvotes: 31, downvotes: 5 },
  { id: 'p7', title: 'Can you recommend an accessible introduction to the Bhagavad Gita?', body: 'I want to read the Gita for the first time. There are many translations and commentaries. Which would you suggest for a beginner who wants both the text and some context?', communitySlug: 'hinduism', author: u('priya_s'), createdAt: ago(2300), upvotes: 61, downvotes: 1 },
  { id: 'p8', title: 'What do our traditions teach about hospitality to strangers?', body: 'It struck me how many traditions place a strong emphasis on welcoming guests. I would love to hear specific teachings or stories from your tradition.', communitySlug: 'interfaith', author: u('daniel_r'), createdAt: ago(3100), upvotes: 88, downvotes: 2 },
  { id: 'p9', title: 'Sola scriptura in practice: how does your church use tradition?', body: 'Many Protestant churches emphasise scripture alone, yet most also have creeds, confessions, and customs. How does your congregation think about the role of tradition?', communitySlug: 'protestantism', author: u('martin_h'), createdAt: ago(4300), upvotes: 27, downvotes: 6 },
  { id: 'p10', title: 'What is the Sikh practice of langar and how can visitors take part?', body: 'A friend invited me to a gurdwara. I would like to be respectful. What should I know before I go?', communitySlug: 'other-religions', author: null, createdAt: ago(5600), upvotes: 46, downvotes: 0 },
];

export const seedComments = [
  { id: 'c1', postId: 'p1', parentId: null, author: u('daniel_r'), body: 'Tying it to something I already do, like making coffee, helped far more than alarms.', createdAt: ago(28) },
  { id: 'c2', postId: 'p1', parentId: 'c1', author: u('mira_k'), body: 'That is a good idea. Do you pray before or while the coffee is brewing?', createdAt: ago(20) },
  { id: 'c3', postId: 'p1', parentId: null, author: null, body: 'Two minutes a day is better than twenty minutes once a week. Start tiny.', createdAt: ago(15) },
  { id: 'c4', postId: 'p3', parentId: null, author: u('ruth_levi'), body: 'Many traditions treat wrestling with doubt as part of the journey, not the end of it. You are not alone.', createdAt: ago(190) },
  { id: 'c5', postId: 'p3', parentId: 'c4', author: null, body: 'Thank you. That helps more than you know.', createdAt: ago(170) },
  { id: 'c6', postId: 'p3', parentId: null, author: u('tenzin_w'), body: 'In Buddhism, healthy questioning is encouraged. Maybe find one person you trust to talk it through with.', createdAt: ago(150) },
  { id: 'c7', postId: 'p2', parentId: null, author: u('sister_agnes'), body: 'Not my tradition, but I found it helpful to ask a local imam or teacher about your specific situation.', createdAt: ago(100) },
  { id: 'c8', postId: 'p8', parentId: null, author: u('yusuf_a'), body: 'In Islam, honoring the guest is strongly emphasized. There are many hadith on feeding and welcoming guests.', createdAt: ago(2900) },
  { id: 'c9', postId: 'p8', parentId: null, author: u('ruth_levi'), body: 'Hachnasat orchim, welcoming guests, is considered a major mitzvah. Abraham\u2019s tent is the classic image.', createdAt: ago(2800) },
];
