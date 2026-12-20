// ─────────────────────────────────────────────────────────────
//  All of the site's text lives here. Edit this file to update
//  your name, projects, experience, stats and links.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'KINGSLEY',
  fullName: 'Kingsley Ani',
  role: 'Full-stack developer',
  location: 'Brooklyn, NY',
  tagline: 'I mix clean code, fast UIs and solid backends. Shipping at',
};

export const links = {
  email: 'kingsleynick90@gmail.com', // shown on the contact section as a fallback to the form
  github: 'https://github.com/Incognitocowboy',
  linkedin: 'https://www.linkedin.com/in/kingsley-ani-62a58a209',
  resume: '/resume.html', // shown in the on-site CV viewer — edit public/resume.html
  cv: '/cv.pdf', // PDF download, printed from public/resume.html — run `npm run cv` after editing
};

// Keep in step with the Skills section of public/resume.html.
export const stack = ['TYPESCRIPT', 'REACT', 'NEXT.JS', 'NODE.JS', 'PYTHON', 'POSTGRES', 'SUPABASE', 'STRIPE', 'AI APIS'];

export type Project = {
  title: string;
  year: string;
  blurb: string; // one line: what it is and what you did (keep in step with the resume)
  stack: string;
  color: string; // accent color for hover glow + waveform
  cover: string; // any CSS background; shows behind the image, or alone when there is none
  image?: string; // screenshot in public/projects/, square, about 800×800
  url?: string; // live link; leave out for no link
};

export const projects: Project[] = [
  {
    title: 'Ghost Job Detector',
    year: '2026',
    blurb: 'Checks a job posting for scam signs and ghost-job patterns, with a plain-English reason for every flag. Catches reposts with SimHash and adds an optional AI second opinion.',
    stack: 'Next.js · Postgres · Claude API',
    color: '#4fe3b5',
    cover: 'linear-gradient(145deg,#1b1714 0%,#1f4a40 50%,#4fe3b5 130%)',
    url: 'https://ghost-job-detector-app.vercel.app',
    image: '/projects/ghost-job-detector.jpg',
  },
  {
    title: 'NYC Disruption Map',
    year: '2026',
    blurb: 'Live map of subway delays, outages and service alerts across New York. Delays are calculated from live train positions, and the map updates itself within a second.',
    stack: 'Next.js · PostGIS · GTFS-realtime',
    color: '#ff5a4e',
    cover: 'linear-gradient(150deg,#0b0a10 0%,#3a1512 50%,#ff5a4e 130%)',
    url: 'https://nyc-disruption-map.vercel.app',
    image: '/projects/nyc-disruption-map.jpg',
  },
  {
    title: 'Errand Agent',
    year: '2026',
    blurb: 'Browser agent that runs errands like finding the cheapest flight, explains every step with a screenshot, and stops itself before anything that buys, books or submits.',
    stack: 'Python · Playwright · Claude API',
    color: '#ff7a1a',
    cover: 'linear-gradient(150deg,#0b1726 0%,#1f4a6b 50%,#ff7a1a 130%)',
    url: 'https://github.com/Incognitocowboy/errand-agent', // README links the case study
    image: '/projects/errand-agent.jpg',
  },
  {
    title: 'Ask the 10-K',
    year: '2026',
    blurb: 'Answers questions about Apple, Microsoft and Nvidia’s annual reports with cited sources. Re-ranking lifted top-5 retrieval from 62% to 79% on a 42-question eval.',
    stack: 'Python · RAG · Claude API',
    color: '#3d8bff',
    cover: 'linear-gradient(150deg,#0b0a10 0%,#14284a 50%,#3d8bff 130%)',
    url: 'https://ask-the-10k.streamlit.app', // the app's toolbar links to the GitHub repo
    image: '/projects/ask-the-10k.jpg',
  },
  {
    title: '161 Archive',
    year: '2024',
    blurb: 'Storefront for a shop selling one-of-a-kind vintage pieces. Freelance build, from mockups to launch.',
    stack: 'E-commerce · Vintage store',
    color: '#ffb627',
    cover: 'linear-gradient(150deg,#1a1410,#5a3a22 45%,#ffb627 120%)',
    url: 'https://161archive.com',
    image: '/projects/161-archive.jpg',
  },
  {
    title: 'Made to Order Planner',
    year: '2026',
    blurb: 'Plans each day’s work for makers who build to order, so orders finish on time and at-risk due dates show up early.',
    stack: 'Next.js · Supabase · Tailwind',
    color: '#21e6ff',
    cover: 'linear-gradient(135deg,#0b2a33 0%,#0a8fb0 45%,#c6ff3d 130%)',
    url: 'https://made-to-order-planner.vercel.app',
    image: '/projects/made-to-order.jpg',
  },
  {
    title: 'SteezeNYC Website',
    year: '2025',
    blurb: 'SteezeNYC’s main content platform, built from the ground up with React and Node.js. I still run it.',
    stack: 'React · Node.js · Media site',
    color: '#ff2e88',
    cover: 'linear-gradient(140deg,#0b0a10 0%,#3a0a2a 40%,#ff2e88 110%)',
    // url: 'https://…', // TODO: add the live link
  },
  {
    title: 'This Portfolio',
    year: '2026',
    blurb: 'This site: a Web Audio synth with zero dependencies, a live visualizer and an in-page CV viewer.',
    stack: 'React · Web Audio · Canvas',
    color: '#8a5cff',
    cover: 'linear-gradient(135deg,#0b0a10 0%,#2a1450 45%,#8a5cff 85%,#c6ff3d 135%)',
    url: 'https://github.com/Incognitocowboy/kingsley-portfolio', // source code
    image: '/projects/portfolio.jpg',
  },
];

export type Job = { from: string; to: string; title: string; org: string; tag: string; current?: boolean; url?: string; points?: string[] };

export const experience: Job[] = [
  {
    from: 'JAN 2025', to: '— PRESENT', title: 'Full-stack Developer', org: 'SteezeNYC · New York, NY', tag: 'REACT · NODE', current: true,
    points: [
      'Built the company’s website from the ground up with React and Node.js; it’s now the main platform for SteezeNYC’s content.',
      'Built the REST APIs and data models behind its articles, media and user accounts.',
    ],
  },
  {
    from: '2022', to: '— 2024', title: 'Freelance Front-end Developer', org: 'Self-employed · client sites incl. 161 Archive', tag: 'FREELANCE', url: 'https://161archive.com',
    points: ['Designed and built responsive, mobile-first sites for small businesses, from first mockups to launch.'],
  },
  { from: 'JAN 2023', to: 'CERTIFIED', title: 'Full-stack JavaScript Certifications', org: 'Noble Desktop · React, Node/Express, MongoDB', tag: 'CERTIFICATIONS' },
  {
    from: 'NOV 2020', to: '— DEC 2021', title: 'Legal Assistant', org: 'Adey Law Firm · Sugar Land, TX', tag: 'WEBSITE',
    points: ['Managed the firm’s website, keeping practice areas, attorney bios and contact details current.'],
  },
  { from: '2018', to: '— 2021', title: 'Electrical & Computer Engineering', org: 'University of Houston · GPA 3.46', tag: 'EDUCATION' },
];

export const about = [
  "I'm a <b>software developer</b> who builds products like DJs build sets: layer by layer, keeping the tempo steady, and always reading the room (users).",
  'I work across the stack: <b>React</b> and <b>Next.js</b> interfaces, <b>Node.js</b> APIs on <b>Postgres</b> and <b>Supabase</b>, and AI features built on the <b>OpenAI</b> and <b>Anthropic</b> APIs. I care about performance, accessibility and code that the next person can read.',
];

export const stats = [
  { value: 3, suffix: '+', label: 'Years building for clients' },
  { value: 4, suffix: '', label: 'Live projects' },
  { value: 3, suffix: '', label: 'JS certifications' },
  { value: 3, suffix: '', label: 'Years of engineering at UH' },
];

export const contactTypes = ['Full-time', 'Contract', 'Freelance', 'Just saying hi'];
