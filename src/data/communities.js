/** Static community catalogue. Member counts are mock base numbers; the user's own join adds 1. */
export const communities = [
  { slug: 'christianity', name: 'Christianity', members: 18420, description: 'Faith, scripture, and daily life across the Christian tradition. Questions and reflections from all backgrounds are welcome.' },
  { slug: 'catholicism', name: 'Catholicism', members: 9310, description: 'Conversations on Catholic teaching, liturgy, the sacraments, saints, and living the faith in the modern world.' },
  { slug: 'protestantism', name: 'Protestantism', members: 7685, description: 'Reformation heritage, denominational perspectives, Bible study, and church life from Protestant communities.' },
  { slug: 'islam', name: 'Islam', members: 12960, description: 'Learn and share about the Quran, the Sunnah, prayer, fasting, and community life. Respectful questions from everyone are welcome.' },
  { slug: 'judaism', name: 'Judaism', members: 5240, description: 'Torah, Talmud, holidays, and practice across Jewish communities, from Orthodox to Reform and secular.' },
  { slug: 'buddhism', name: 'Buddhism', members: 8870, description: 'Meditation, the Dharma, ethics, and practice across Theravada, Mahayana, Vajrayana, and Zen traditions.' },
  { slug: 'hinduism', name: 'Hinduism', members: 7120, description: 'Philosophy, scripture, festivals, and devotional practice across the many paths of Hindu tradition.' },
  { slug: 'other-religions', name: 'Other Religions', members: 3405, description: 'Sikhism, Baha\u2019i, Jainism, Indigenous and new religious movements, and traditions that deserve their own space.' },
  { slug: 'interfaith', name: 'Interfaith Discussions', members: 6590, description: 'A shared space for dialogue between traditions: common ground, honest differences, and mutual understanding.' },
  { slug: 'philosophy-spirituality', name: 'Philosophy and Spirituality', members: 10150, description: 'Big questions about meaning, ethics, consciousness, doubt, and spiritual practice beyond any single institution.' },
];
export const getCommunity = (slug) => communities.find((c) => c.slug === slug);
