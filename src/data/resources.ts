import { ResourceLinkItem } from '@/types/content';
import { siteConfig } from './siteConfig';

export const resourcesData: ResourceLinkItem[] = [
  {
    id: 'delving-bitcoin',
    title: 'Technical Deep Dive',
    linkText: 'Delving Bitcoin Post',
    href: 'https://delvingbitcoin.org/t/stable-channels-peer-to-peer-dollar-balances-on-lightning/875',
    description:
      'An in-depth post on Delving Bitcoin discussing the technical and financial aspects of Stable Channels.',
  },
  {
    id: 'stephan-livera',
    title: 'Podcast Interview',
    linkText: 'Stephan Livera Podcast',
    href: 'https://stephanlivera.com/episode/591/',
    description:
      "\"Even as bitcoiners, we can't deny that there is demand for 'stablecoins' or some kind of stable value feature. Tony Klausing, bitcoin and lightning developer joins me to talk about Stable Channels.\"",
  },
  {
    id: 'twitter-thread',
    title: 'Twitter Thread',
    linkText: 'Explaining the Basics of Stable Channels',
    href: 'https://x.com/tonklaus/status/1729567459579945017',
    description:
      'A Twitter thread by @tonklaus explaining the fundamentals of Stable Channels.',
  },
  {
    id: 'demo-ecash',
    title: 'Demo Video',
    linkText: 'eCash + Stable Channels Integration',
    href: 'https://x.com/tonklaus/status/1796569619240485239',
    description:
      'Watch a demo video showcasing the integration of eCash with Stable Channels.',
  },
  {
    id: 'demo-frontend',
    title: 'Front-End Use-Cases',
    linkText: '2-Minute Demo Video',
    href: 'https://x.com/tonklaus/status/1743179494524121559',
    description:
      'A short video demonstrating some front-end use-cases for Stable Channels.',
  },
  {
    id: 'atlantis-conf',
    title: 'Conference Presentation',
    linkText: 'Bitcoin Atlantis Conference 2023',
    href: 'https://www.youtube.com/watch?v=yZel3OGUyhg',
    description:
      'A presentation from the Bitcoin Atlantis conference discussing Stable Channels.',
  },
  {
    id: 'github-repo',
    title: 'GitHub Repository',
    linkText: 'Stable Channels GitHub',
    href: siteConfig.githubUrl,
    description:
      'Access the GitHub repository for Stable Channels to view the source code and contribute.',
  },
  {
    id: 'telegram-group',
    title: 'Telegram Group',
    linkText: 'Join the Stable Channels Telegram',
    href: siteConfig.telegramUrl,
    description:
      'Join the Telegram group to discuss and stay updated on Stable Channels.',
  },
];
