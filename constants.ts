import { Project, Experience, SocialLink } from './types';

export const DEVELOPER_NAME = "Bugged Dev";
export const DEVELOPER_ROLE = "Creative Frontend Engineer";
export const CURRENT_YEAR = "2026";

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Studly App',
    description: 'A dedicated productivity app designed primarily for students seeking to effectively track their study progress. Features include spaced repetition, intuitive note-taking, and progress analytics.',
    tags: ['React', 'TypeScript', 'Tailwind'],
    link: 'https://studly.app',
    repo: 'https://github.com/buggeddev/studly',
    color: 'mint',
  },
  {
    id: 'p2',
    title: 'Pixel Painter',
    description: 'A collaborative canvas for pixel art creation. Real-time updates using WebSockets allows multiple users to draw simultaneously on the same grid. Includes layer management and export tools.',
    tags: ['Canvas API', 'Socket.io', 'Node.js'],
    link: 'https://pixelpainter.io',
    color: 'teal',
  },
  {
    id: 'p3',
    title: 'EcoTrack Dashboard',
    description: 'Data visualization platform for tracking personal carbon footprint. Integrates with smart home devices to measure energy consumption in real-time. Features interactive D3 charts.',
    tags: ['D3.js', 'Next.js', 'PostgreSQL'],
    repo: 'https://github.com/buggeddev/ecotrack',
    color: 'yellow',
  }
];

export const TECH_STACK = [
  "React", "TypeScript", "Tailwind", "Node.js", "AI Integration", "Python",
  "Figma", "Git", "Next.js", "GraphQL", "AWS", "Docker", "PostgreSQL", "Three.js"
];

export const EXPERIENCE: Experience[] = [
  {
    id: 'e1',
    role: 'Senior Frontend Dev',
    company: 'Tech Studios',
    period: '2022 - Present',
    description: 'Leading the UI architecture for the flagship product.'
  },
  {
    id: 'e2',
    role: 'UI Engineer',
    company: 'Creative Co.',
    period: '2020 - 2022',
    description: 'Developed accessible component libraries and design systems.'
  }
];

export const SOCIALS: SocialLink[] = [
  { platform: 'GitHub', url: 'https://github.com', username: '@buggeddev' },
  { platform: 'Twitter', url: 'https://twitter.com', username: '@bugged_tweets' },
  { platform: 'LinkedIn', url: 'https://linkedin.com', username: 'in/buggeddev' },
];