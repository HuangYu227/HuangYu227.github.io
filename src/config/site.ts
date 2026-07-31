export const siteConfig = {
  name: 'HuangYu227',
  title: 'HuangYu227 的博客',
  tagline: '把学习、思考与正在发生的事写下来。',
  description: 'HuangYu227 的个人博客，记录技术、阅读与生活中的想法。',
  locale: 'zh-CN',
  url: 'https://huangyu227.github.io',
  hero: {
    eyebrow: 'PERSONAL NOTES',
    title: 'HuangYu227\n的博客',
    description: '给好奇心留一个持续生长的角落。',
  },
  profile: {
    initials: 'HY',
    bio: '一名持续学习的创作者。这里收集技术笔记、阅读感想，以及尚未定型的想法。',
    location: '中国',
  },
  navigation: [
    { label: '首页', href: '/' },
    { label: '关于', href: '/about/' },
    { label: '归档', href: '/archive/' },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/HuangYu227' },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
