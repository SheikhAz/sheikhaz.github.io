import brewcast from '../assets/previews/brewcast.webp';
import cloudkeeper from '../assets/previews/cloudkeeper.webp';
import entergym from '../assets/previews/entergym.webp';
import ferry from '../assets/previews/ferry.webp';
import gymsite from '../assets/previews/gymsite.webp';
import mllab from '../assets/previews/mllab.webp';

export const profile = {
  name: 'Sheikh Azmatulla',
  nickname: 'Azzy',
  email: 'shiekhazmatulla@gmail.com',
  location: 'Bhilai, India',
  links: {
    // NOTE: personal LinkedIn URLs normally look like linkedin.com/in/<handle> — verify this one.
    linkedin: 'https://linkedin.com/in/sheikhazmatulla',
    github: 'https://github.com/SheikhAz',
  },
} as const;

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'process', label: 'Process' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
] as const;

export const skills = ['Python & Django', 'React & Three.js', 'Flutter', 'AI / ML', 'PostgreSQL', 'VPS & Deploy'];

export const rightNow = [
  'Expanding AzzInvoice on Android & web',
  'Crafting this React & Three.js portfolio',
  'Open to Full-Stack & AI/ML roles',
];
export interface JourneyRow {
  year: string;
  role: string;
  domain: string;
  description: string;
}

export const journey: JourneyRow[] = [
  {
    year: '2026',
    role: 'Independent Full-Stack & ML Developer',
    domain: 'EnterGYM · AzzInvoice · Client MVPs',
    description: 'Building multi-tenant SaaS, GST billing apps, and zero-bloat Django platforms on self-hosted Ubuntu VPS.',
  },
  {
    year: '2025',
    role: 'SIH Prototype & Applied ML',
    domain: 'Smart India Hackathon · Unified Mentor',
    description: 'Designed a QR-based Railway Asset Tracking System (PS 25021) and time-series demand forecasting pipelines.',
  },
  {
    year: '2023',
    role: 'B.Tech CSE (AI / ML)',
    domain: 'Rungta International Skills University, Bhilai',
    description: 'Pairing core ML theory and DSA with end-to-end deployed software and mobile applications.',
  },
];

export const processSteps = [
  { title: 'Scope', text: 'Talk to the store owner or gym team. Keep the MVP lean and cut paid bloat.' },
  { title: 'Architect', text: 'Map schemas, REST endpoints, and mobile flows cleanly before writing code.' },
  { title: 'Build', text: 'Django REST backends, React & Flutter UIs, and trained Scikit-learn models.' },
  { title: 'Ship', text: 'Deploy to Ubuntu VPS, Render, or Vercel with automated backups and monitoring.' },
];

/** Cloudflare R2 bucket holding the screen recordings. */
const VIDEOS = 'https://pub-54cceecf407d47b9a2d63d144e658d66.r2.dev';

export interface Project {
  id: 'entergym' | 'gymsite' | 'mllab' | 'brewcast' | 'ferry' | 'cloudkeeper' | 'azzinvoice';
  title: string;
  url: string;
  tilt: number;
  subtitle: string;
  /** Screenshot shown until the recording is playing. */
  image?: string;
  /** Screen recording played inside the card. */
  video?: string;
  /** Free Render service: sleeps when idle, so it gets woken early. */
  sleeps?: boolean;
}

export const projects: Project[] = [
  {
    id: 'entergym',
    video: `${VIDEOS}/entergym.mp4`,
    title: 'EnterGYM',
    url: 'https://entergym.in',
    image: entergym,
    tilt: -2.5,
    subtitle: 'Multi-tenant gym SaaS with AI face check-in, GST billing, and WhatsApp alerts.',
  },
  {
    id: 'gymsite',
    video: `${VIDEOS}/entergym-site.mp4`,
    title: 'Gym Website',
    url: 'https://entergym.entergym.in',
    image: gymsite,
    tilt: 1.6,
    subtitle: 'A gym\u2019s own site on an EnterGYM subdomain, with free trial, planner and attendance.',
  },
  {
    id: 'mllab',
    video: `${VIDEOS}/machine-learning.mp4`,
    title: 'ML Lab',
    url: 'https://machine-learning-models-3d5a.onrender.com',
    image: mllab,
    sleeps: true,
    tilt: 1.8,
    subtitle: 'Random Forest recommenders, customer personas, and demand prediction models.',
  },
  {
    id: 'brewcast',
    video: `${VIDEOS}/BrewCast Coffee Demand Forecasting.png`,
    title: 'BrewCast',
    url: 'https://brewcast.onrender.com',
    image: brewcast,
    sleeps: true,
    tilt: -1.5,
    subtitle: 'Coffee store demand and revenue forecasting with historical backtests.',
  },
  {
    id: 'ferry',
    video: `${VIDEOS}/Toronto Ferry Demand Forecasting.png`,
    title: 'Toronto Ferry Forecast',
    url: 'https://toronto-ferry-demand-forecasting.onrender.com',
    image: ferry,
    sleeps: true,
    tilt: 2,
    subtitle: 'XGBoost forecasts of island ferry demand, with staff readiness alerts.',
  },
  {
    id: 'cloudkeeper',
    video: `${VIDEOS}/cloudkeeper.mp4`,
    title: 'Cloud Keeper',
    url: 'https://cloud-keeper-eight.vercel.app',
    image: cloudkeeper,
    tilt: -1.8,
    subtitle: 'An interactive web experience drawn in ASCII art.',
  },
  {
    id: 'azzinvoice',
    video: `${VIDEOS}/azzinvoice.mp4`,
    title: 'AzzInvoice',
    url: 'https://azz-invoice.vercel.app',
    tilt: -2,
    subtitle: 'Cross-platform Flutter & React GST invoicing with udhaar ledgers and thermal PDFs.',
  },
];

export type ToolIcon = 'react' | 'flutter' | 'sklearn' | 'django' | 'python' | 'html' | 'cloud';

export interface Tool {
  icon: ToolIcon;
  name: string;
  role: string;
  tilt: number;
}

export const tools: Tool[] = [
  { icon: 'react', name: 'React', role: 'Web / 3D', tilt: -2.5 },
  { icon: 'flutter', name: 'Flutter', role: 'Mobile', tilt: 1.8 },
  { icon: 'sklearn', name: 'Scikit-learn', role: 'ML / AI', tilt: -1.2 },
  { icon: 'django', name: 'Django', role: 'Backend', tilt: 2.5 },
  { icon: 'python', name: 'Python', role: 'Core / Data', tilt: -2 },
  { icon: 'html', name: 'HTML / CSS', role: 'UI / Web', tilt: 1.4 },
  { icon: 'cloud', name: 'AWS / VPS', role: 'Cloud / Ops', tilt: -1.6 },
];