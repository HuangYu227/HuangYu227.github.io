export const siteConfig = {
  name: 'HuangYu',
  title: 'HuangYu 的博客',
  tagline: '把学习、思考与正在发生的事写下来。',
  description: 'HuangYu 的个人博客，记录技术、阅读与生活中的想法。',
  locale: 'zh-CN',
  url: 'https://huangyu227.github.io',
  hero: {
    title: 'HuangYu Blog',
    description: '把学习、思考与正在发生的事写下来。',
  },
  profile: {
    bio: 'Hi, this is Huang. I’m documenting my learning notes in this blog since 2026.',
    location: '中国',
  },
  navigation: [
    { label: 'HOME', href: '/' },
    { label: 'ABOUT', href: '/about/' },
    { label: 'ARCHIVE', href: '/archive/' },
    { label: 'TAGS', href: '/tags/' },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/HuangYu227' },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
