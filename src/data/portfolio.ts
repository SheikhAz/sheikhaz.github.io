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
  whatsapp: '917000032565' as string,
  whatsappMessage: 'Hi Azzy, I saw your portfolio and would like to talk about a job opportunity / project.',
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

export const skills: string[] = [
  'Python',
  'Django / DRF',
  'PostgreSQL',
  'React',
  'Flutter',
  'Three.js',
  'AWS · Docker',
  'CI/CD',
  'DSA (240+)',
  'Applied ML',
  'NumPy · Pandas · Matplotlib',
  'TensorFlow',
  'Kubernetes',
  'DigitalOcean',
  'Render · Vercel',
  'Cloudinary · Cloudflare',
  'GitHub',
];
export const rightNow: string[] = [
  'Shipping AzzInvoice v1.0 across Flutter & React/Django',
  'Building a lean Django grocery MVP for a local store',
  'Grinding Python DSA (240+) & PostgreSQL (50+)',
  'Open to full-time SWE / Full-Stack / Backend roles',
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
    domain: 'AzzInvoice · CloudKeeper · DSA & SQL',
    description: 'Shipped AzzInvoice (Flutter + React/Django) with active business users and CloudKeeper (Three.js/Cloudinary). Solved 240+ Python DSA and 50+ PostgreSQL problems.',
  },
  {
    year: '2025',
    role: 'SaaS Builder & DevOps Foundations',
    domain: 'EnterGYM · Muscle Garage (Korba)',
    description: 'Built and deployed EnterGYM solo in 6 months—automating invoicing, reports, and AI face attendance for my first paying client. Learned AWS, Docker, Kubernetes, and CI/CD.',
  },
  {
    year: '2024',
    role: 'ML & Frontend Foundations',
    domain: 'Competition Winner · MERN & GitHub',
    description: 'Learned EDA and ML modeling, winning a college project competition with a 5,000+ Indian movie recommender. Started building with JavaScript, React, and GitHub.',
  },
  {
    year: '2023',
    role: 'B.Tech CSE (AI / ML)',
    domain: 'Rungta International Skills University, Bhilai',
    description: 'Enrolled in August 2023 with zero prior coding experience, kicking off a fast-paced transition into software engineering and applied AI.',
  },
];

export const processSteps = [
  { title: 'Understand', text: 'Learn the problem fully, and find what existing software still doesn’t solve.' },
  { title: 'Architect', text: 'Choose the stack (Django, React, Three.js, PostgreSQL) and define the database fields.' },
  { title: 'Build', text: 'Set up the project structure, then build with AI one feature at a time.' },
  { title: 'Test', text: 'Run each feature. If it fails, take the error back to AI and fix it.' },
  { title: 'Commit', text: 'Once it works, add the code to the project myself and push it to GitHub.' },
  { title: 'Ship', text: 'Deploy on Render, Vercel or DigitalOcean, then set up Cloudflare and Google Analytics.' },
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

export type ToolIcon =
  | 'react' | 'three' | 'flutter' | 'django' | 'postgres'
  | 'python' | 'sklearn' | 'docker' | 'cloud' | 'html'
  | 'claude' | 'chatgpt' | 'gemini'
  | 'digitalocean' | 'kubernetes' | 'numpy' | 'pandas' | 'matplotlib' | 'tensorflow'
  | 'render' | 'vercel' | 'cloudinary' | 'cloudflare' | 'github';

export interface Tool {
  icon: ToolIcon;
  name: string;
  role: string;
  tilt: number;
}

export const tools: Tool[] = [
  { icon: 'react', name: 'React', role: 'Web', tilt: -2.5 },
  { icon: 'three', name: 'Three.js', role: '3D', tilt: 1.6 },
  { icon: 'flutter', name: 'Flutter', role: 'Mobile', tilt: -1.4 },
  { icon: 'django', name: 'Django', role: 'Backend', tilt: 2.5 },
  { icon: 'postgres', name: 'PostgreSQL', role: 'Database', tilt: -2 },
  { icon: 'python', name: 'Python', role: 'Core / DSA', tilt: 1.8 },
  { icon: 'sklearn', name: 'Scikit-learn', role: 'ML / AI', tilt: -1.2 },
  { icon: 'docker', name: 'Docker', role: 'DevOps', tilt: 2 },
  { icon: 'cloud', name: 'AWS / VPS', role: 'Cloud / Ops', tilt: -1.6 },
  { icon: 'numpy', name: 'NumPy', role: 'Arrays', tilt: 1.4 },
  { icon: 'pandas', name: 'Pandas', role: 'Data', tilt: -2.2 },
  { icon: 'matplotlib', name: 'Matplotlib', role: 'Charts', tilt: 1.9 },
  { icon: 'tensorflow', name: 'TensorFlow', role: 'Deep learning', tilt: -1.5 },
  { icon: 'kubernetes', name: 'Kubernetes', role: 'DevOps', tilt: 2.3 },
  { icon: 'digitalocean', name: 'DigitalOcean', role: 'Hosting', tilt: -1.8 },
  { icon: 'render', name: 'Render', role: 'Hosting', tilt: 1.5 },
  { icon: 'vercel', name: 'Vercel', role: 'Hosting', tilt: -2.1 },
  { icon: 'cloudinary', name: 'Cloudinary', role: 'Storage', tilt: 2 },
  { icon: 'cloudflare', name: 'Cloudflare', role: 'CDN / R2', tilt: -1.3 },
  { icon: 'github', name: 'GitHub', role: 'Code', tilt: 1.7 },
];

export const aiTools: Tool[] = [
  { icon: 'claude', name: 'Claude', role: 'AI assistant', tilt: -2 },
  { icon: 'chatgpt', name: 'ChatGPT', role: 'AI assistant', tilt: 1.6 },
  { icon: 'gemini', name: 'Gemini', role: 'AI assistant', tilt: -1.4 },
];