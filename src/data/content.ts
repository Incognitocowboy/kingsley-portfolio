// All of the site's text lives here. Keep it in step with public/resume.html.

export const profile = {
  name: 'Kingsley Ani',
  intro:
    'I built the company’s website from scratch. I work mostly with React, Next.js, TypeScript and Node.js, and with Python for AI projects. I live in Brooklyn.',
};

export const links = {
  email: 'kingsleynick90@gmail.com',
  github: 'https://github.com/Incognitocowboy',
  linkedin: 'https://www.linkedin.com/in/kingsley-ani-62a58a209',
  resume: '/resume.html', // edit public/resume.html
  cv: '/cv.pdf', // printed from public/resume.html: run `npm run cv` after editing
};

export type Project = {
  title: string;
  image: string; // screenshot in public/projects/, 800×800; the top 3/4 is shown
  text: string[]; // one entry per paragraph
  stack: string;
  live: { label: string; url: string };
  source?: string;
};

// Shown with a screenshot. Three is plenty.
export const featured: Project[] = [
  {
    title: 'NYC Disruption Map',
    image: '/projects/nyc-disruption-map.jpg',
    text: [
      'A live map of subway delays, outages and service alerts. It compares live trains with their schedules to work out delays, and updates every open browser in about a second.',
    ],
    stack: 'Next.js, TypeScript, PostgreSQL',
    live: { label: 'Open the map', url: 'https://nyc-disruption-map.vercel.app' },
    source: 'https://github.com/Incognitocowboy/nyc-disruption-map',
  },
  {
    title: 'Ask the 10-K',
    image: '/projects/ask-the-10k.jpg',
    text: [
      'Ask a question about Apple, Microsoft or Nvidia’s annual reports and get an answer that shows which filing and section it came from.',
      'I wrote 42 test questions to measure the search. The right passage now shows up in the top five for 79% of answerable questions, up from 62%.',
    ],
    stack: 'Python, Streamlit, Claude API',
    live: { label: 'Try it', url: 'https://ask-the-10k.streamlit.app' },
    source: 'https://github.com/Incognitocowboy/ask-the-10k',
  },
  {
    title: 'Ghost Job Detector',
    image: '/projects/ghost-job-detector.jpg',
    text: [
      'Paste a job posting and it checks for 20 signs of a scam or fake listing, then highlights the words behind each warning.',
    ],
    stack: 'Next.js, TypeScript, PostgreSQL, Claude API',
    live: { label: 'Check a posting', url: 'https://ghost-job-detector-app.vercel.app' },
    source: 'https://github.com/Incognitocowboy/ghost-job-detector',
  },
];

export const moreProjects = [
  { title: '161 Archive', url: 'https://161archive.com', text: 'Online store for one-of-a-kind vintage pieces. Freelance client work.' },
  { title: 'Errand Agent', url: 'https://github.com/Incognitocowboy/errand-agent', text: 'Does tasks in a web browser, and stops before buying or submitting anything.' },
  { title: 'Made to Order Planner', url: 'https://made-to-order-planner.vercel.app', text: 'Helps people who make goods to order plan work around due dates.' },
];

export type Entry = { when: string; title: string; text: string };

export const experience: Entry[] = [
  {
    when: 'Jan 2025 – Present',
    title: 'Full-stack Developer, SteezeNYC',
    text: 'Built the website that is now the main place SteezeNYC publishes its content, and the tools the editorial team uses to schedule and update articles.',
  },
  {
    when: '2022 – 2024',
    title: 'Freelance Front-end Developer',
    text: 'Designed, built and launched websites for small businesses, including the 161 Archive store.',
  },
];

export const education: Entry[] = [
  {
    when: '2018 – 2021',
    title: 'University of Houston',
    text: 'Three years of coursework toward a B.S. in Electrical and Computer Engineering. GPA 3.46.',
  },
  {
    when: 'Dec 2022 – Jan 2023',
    title: 'Noble Desktop',
    text: 'Bootcamps in React, JavaScript, and Node, Express and MongoDB.',
  },
];
