// Everything you'll want to edit lives here.
import gridDynamics from './assets/logos/griddynamics.webp';
import subscribe from './assets/logos/subscribe.png';
import keylimetie from './assets/logos/keylimetie.png';
import whitePrompt from './assets/logos/whiteprompt.png';
import dota2 from './assets/games/dota2.png';
import counterStrike from './assets/games/counterstrike.png';
import dst from './assets/games/dst.png';
import eldenRing from './assets/games/eldenring.png';
import botw from './assets/games/botw.png';
import got from './assets/books/got.jpg';
import cok from './assets/books/cok.jpg';
import sos from './assets/books/sos.jpg';
import ffc from './assets/books/ffc.jpg';
import dwd from './assets/books/dwd.jpg';
import notw from './assets/books/notw.jpg';
import wmf from './assets/books/wmf.jpg';
import slow from './assets/books/slow.jpg';
import narrow from './assets/books/narrow.jpg';
import godfather from './assets/books/godfather.jpg';
import analyst from './assets/books/analyst.jpg';

export const linkedin = 'https://www.linkedin.com/in/jaseb-meza';

// Dota-style: an innate plus Q/W/E/R. icon names map to the drawings in AbilityIcon.astro; hue tints the tile.
// The Ultimate's panel is open by default.
export const abilities = [
  { key: 'Innate', kind: 'Innate', icon: 'globe', hue: 265, name: 'Remote Native',
    text: 'Remote for US companies since 2018, from Buenos Aires, with 4+ hours of overlap with US time zones.',
    played: 'Every team since 2018', stack: 'Async docs · Jira · Linear' },
  { key: 'Q', kind: 'Passive', icon: 'layers', hue: 225, name: 'Design Systems',
    text: "Kept SUBSCRIBE's fully custom component library running: navbar, sidebar, side panels, menus, buttons, typography, tooltips. Set the React and TypeScript conventions the team followed.",
    played: 'SUBSCRIBE · Grid Dynamics', stack: 'React · TypeScript · Figma' },
  { key: 'W', kind: 'Active', icon: 'chart', hue: 190, name: 'Data Dashboards',
    text: "Built Settletop's security dashboards: each scanned repository gets 4 sections and about 10 tabs of charts on vulnerabilities, builds and packages. Rebuilt SUBSCRIBE's main data table.",
    played: 'White Prompt · SUBSCRIBE', stack: 'React · GraphQL · charts' },
  { key: 'E', kind: 'Active', icon: 'server', hue: 150, name: 'Full-Stack Builds',
    text: 'Wrote the NestJS, GraphQL and SQL backend behind those dashboards, and built 4 pharmacy apps from scratch with patient and prescription data: a storefront, a provider system, a patient portal and internal CRMs.',
    played: 'White Prompt', stack: 'NestJS · GraphQL · PostgreSQL · React' },
  { key: 'R', kind: 'Ultimate', icon: 'rune', hue: 40, name: 'Full Rebrand',
    text: "Rebuilding a big tech client's ads platform: campaign creation, ad groups and the creative library. I own each flow from the views to the API integration and error handling. Also built the docs app their whole engineering org uses.",
    played: 'Grid Dynamics', stack: 'React · TypeScript · Docusaurus · Python' },
];

// result: 'LIVE' | 'WIN' | 'FIRST BLOOD'. Newest first. No logo shows the company's initial.
// start/end are 'YYYY-MM'; end: null means current. points and skills show when the row is opened.
export const matches = [
  { result: 'LIVE', title: 'Grid Dynamics', logo: gridDynamics, role: 'Senior Software Engineer', place: 'Remote', start: '2025-07', end: null,
    detail: 'Rebuilding the ads platform of a big tech client (NDA): campaign creation, ad groups and the creative library. Also built the docs app their whole engineering org uses.',
    points: [
      'Ads platform rebrand: built campaign creation, ad group creation and the creative library, where advertisers upload, edit and manage images and other assets.',
      'I own each flow end to end: the views, the API integration and the error handling.',
      "Replaced a manual documentation process with an internal app the client's whole engineering org uses. It runs the full flow: create the repository, write and edit pages, review, and deploy.",
      'Built it on Docusaurus with custom plugins, plus Python scripts for Docker image deploys and automated tests.',
    ],
    skills: ['React', 'TypeScript', 'Docusaurus', 'Python', 'Docker', 'API integration'], field: 'Ad-tech' },
  { result: 'WIN', title: 'SUBSCRIBE', logo: subscribe, role: 'Software Engineer', place: 'New York · remote', start: '2024-07', end: '2025-06',
    detail: 'Kept the custom component library running for a fintech platform used by 50,000+ financial advisors, and rebuilt its main data table.',
    points: [
      'Fintech platform for alternative investment funds: subscription documents, investor onboarding and compliance, used by 50,000+ financial advisors at 600 wealth firms.',
      'Maintained the fully custom component library: navbar, sidebar, side panels, menus, buttons, typography and tooltips.',
      'Rebuilt the main data table: multi-click row selection, row colors and saved state.',
      'Built the frontend of a new live communication feature, still in testing when I left: chat, notifications, document approvals and status updates for everyone working on a deal (funds, investors and anyone else with the right permissions).',
      'Fixed loading states, text overflow and style bugs across the library, and kept the React and TypeScript conventions the team followed.',
    ],
    skills: ['React', 'TypeScript', 'Design systems', 'Data tables', 'Figma'], field: 'Fintech' },
  { result: 'WIN', title: 'Keylimetie', logo: keylimetie, role: 'Contract Frontend Developer', place: 'Chicago · remote', start: '2024-01', end: '2024-06',
    detail: 'Came back to build the Jebbee CRM platform.',
    points: [
      'Built the Jebbee CRM platform.',
      'Keylimetie brought me back for this contract after my first time there.',
    ],
    skills: ['React', 'TypeScript', 'CRM'], field: 'CRM' },
  { result: 'WIN', title: 'White Prompt', logo: whitePrompt, role: 'Software Engineer', place: 'Delaware · remote', start: '2020-02', end: '2024-01',
    detail: 'About 6 projects for 3 clients: 4 pharmacy apps with patient and prescription data, and security dashboards on a NestJS and GraphQL backend.',
    points: [
      'Medvantx (pharmacy): built 4 web apps from scratch that handled patient and prescription data: an e-commerce storefront, a provider management system, a patient portal (refills, saved cards, order history) and internal CRMs.',
      'Settletop (security platform): built the frontend and part of the NestJS, GraphQL and SQL backend for a tool that scans code repositories. Each repository gets 4 sections and about 10 tabs of charts on vulnerabilities, builds, packages and libraries.',
      'A Canadian delivery company: built components and features for the driver app.',
      'Reviewed code and paired with junior developers, mentored one directly, did estimates and took part in architecture decisions.',
    ],
    skills: ['React', 'TypeScript', 'NestJS', 'GraphQL', 'SQL', 'Data visualization', 'Mentoring'], field: 'Healthcare · Security' },
  { result: 'WIN', title: 'Keylimetie', logo: keylimetie, role: 'Lead Frontend Developer', place: 'Chicago · remote', start: '2018-07', end: '2020-02',
    detail: 'US sites from scratch in React, including a Mastercard golf site and a real estate listings platform.',
    points: [
      'Led frontend on several US sites built from scratch in React: a Mastercard golf site, Dreamhouse Connect (a real estate listings platform) and e-commerce stores.',
      'Added store locators and maps with geolocation and the Google Maps API.',
      'Worked with small distributed teams across time zones.',
    ],
    skills: ['React', 'JavaScript', 'Google Maps API', 'E-commerce'], field: 'E-commerce · Real estate' },
  { result: 'FIRST BLOOD', title: 'Technifiser', role: 'Frontend Developer and Team Lead', place: 'Caracas, Venezuela', start: '2017-07', end: '2018-07',
    detail: 'Frontend lead on a 9-person team. Moved Venepress, a news site with about 500,000 visits a month, to React.',
    points: [
      'Led frontend on a 9-person team: CEO, backend, frontend, design, mobile and server.',
      'Managed the other frontend developer, triaged bug reports and ran client meetings.',
      'Moved legacy sites to React, including Venepress, a news site with about 500,000 visits a month.',
    ],
    skills: ['React', 'JavaScript', 'Team lead', 'Client meetings'], field: 'Media' },
];

export const buildSteps = [
  { time: '0:00 · Laning', title: 'The problem', text: 'My workout app needed to show which muscles an exercise works, and I wanted one component for both web and mobile.' },
  { time: '15:00 · Mid game', title: 'The hard part', text: '28 regions, front and back, each with a left and right side, drawn as plain SVG that works in React and React Native with the same API. Tooltips had to work on hover, keyboard focus and tap.' },
  { time: '35:00 · GG', title: 'The result', text: 'Published on npm with live examples. About 13 kB, no dependencies, typed with TypeScript.' },
];

// D&D magic-item rarity: common · uncommon · rare · very rare · legendary.
// icon is a Simple Icons export name (simple-icons package).
export type Rarity = 'common' | 'uncommon' | 'rare' | 'very rare' | 'legendary';
export type Item = { name: string; icon: keyof typeof import('simple-icons'); rarity: Rarity; text: string };
export const inventory: Item[] = [
  { name: 'React', icon: 'siReact', rarity: 'legendary', text: '8 years, every job since 2017: design systems, dashboards, patient portals, and now an ads platform.' },
  { name: 'TypeScript', icon: 'siTypescript', rarity: 'legendary', text: 'Front and back. Set the React and TypeScript conventions the team followed at SUBSCRIBE.' },
  { name: 'Node.js', icon: 'siNodedotjs', rarity: 'very rare', text: 'The runtime under my backends and tooling, since my first job.' },
  { name: 'Next.js', icon: 'siNextdotjs', rarity: 'very rare', text: 'My pick when a React app needs routing and server rendering.' },
  { name: 'NestJS', icon: 'siNestjs', rarity: 'rare', text: "Part of Settletop's backend: the API behind the security dashboards." },
  { name: 'GraphQL', icon: 'siGraphql', rarity: 'rare', text: "The layer between Settletop's NestJS backend and its charts." },
];
export const backpack: Item[] = [
  { name: 'React Native', icon: 'siReact', rarity: 'rare', text: 'muscle-body-map runs on it, with the same API as the web version.' },
  { name: 'PostgreSQL', icon: 'siPostgresql', rarity: 'uncommon', text: 'The SQL behind the dashboards. Working knowledge, not my main spell.' },
  { name: 'Redux', icon: 'siRedux', rarity: 'uncommon', text: 'State management on the bigger React apps.' },
  { name: 'Tailwind', icon: 'siTailwindcss', rarity: 'uncommon', text: 'Styling on newer projects.' },
  { name: 'Angular', icon: 'siAngular', rarity: 'uncommon', text: 'Comfortable when a codebase is already in it.' },
  { name: 'Jest', icon: 'siJest', rarity: 'uncommon', text: 'Unit tests, with React Testing Library.' },
  { name: 'Figma', icon: 'siFigma', rarity: 'uncommon', text: 'Where design systems start. I work straight from the specs.' },
  { name: 'Cypress', icon: 'siCypress', rarity: 'common', text: 'End-to-end tests.' },
  { name: 'Docker', icon: 'siDocker', rarity: 'common', text: 'Packaging and deploys. The docs app ships Docker images through scripts.' },
  { name: 'Python', icon: 'siPython', rarity: 'common', text: 'Basic. Scripts for Docker image deploys and automated tests on the docs app.' },
  { name: 'Docusaurus', icon: 'siDocusaurus', rarity: 'common', text: "The base of the docs app a big tech client's whole engineering org uses, with custom plugins." },
];

// mono: a one-colour dark logo, drawn near-white so it reads on the dark page.
export const quests = [
  { genre: 'MOBA', name: 'Dota 2', logo: dota2, text: 'Reading the team under pressure and knowing when not to fight.' },
  { genre: 'Tactical FPS', name: 'Counter-Strike', logo: counterStrike, mono: true, text: 'Staying calm in a 1v3. Same energy as a prod incident.' },
  { genre: 'Survival', name: "Don't Starve Together", logo: dst, mono: true, text: 'Planning resources before winter. Also known as sprint planning.' },
  { genre: 'Souls', name: 'Elden Ring', logo: eldenRing, text: "Die forty times, learn the pattern, win once. That's debugging." },
  { genre: 'Open world', name: 'Breath of the Wild', logo: botw, mono: true, text: 'No tutorial, just a problem and a world to figure out.' },
];

// Grouped by saga. hue sets the spine color; note and cover show when a book is picked.
export const shelf = [
  { saga: 'A Song of Ice and Fire', author: 'George R. R. Martin', hue: 8, books: [
    { title: 'A Game of Thrones', cover: got, note: 'Where it starts. The book tells you early that nobody is safe.' },
    { title: 'A Clash of Kings', cover: cok, note: 'Five kings, one throne, and the map keeps getting bigger.' },
    { title: 'A Storm of Swords', cover: sos, note: 'The one everyone warns you about. They are right.' },
    { title: 'A Feast for Crows', cover: ffc, note: 'Slower and half the cast is missing, but the world-building pays off.' },
    { title: 'A Dance with Dragons', cover: dwd, note: 'Still waiting for The Winds of Winter, like everyone else.' },
  ] },
  { saga: 'The Kingkiller Chronicle', author: 'Patrick Rothfuss', hue: 210, books: [
    { title: 'The Name of the Wind', cover: notw, note: 'A legend tells his own story, and it beats the legend.' },
    { title: "The Wise Man's Fear", cover: wmf, note: 'Longer and stranger, and the magic still makes sense.' },
    { title: 'The Slow Regard of Silent Things', cover: slow, note: 'One character, no dialogue, a whole book. Somehow it works.' },
    { title: 'The Narrow Road Between Desires', cover: narrow, note: 'A short one about Bast while Day Three keeps us waiting.' },
  ] },
  { saga: 'The Godfather', author: 'Mario Puzo', hue: 40, books: [
    { title: 'The Godfather', cover: godfather, note: 'Family, loyalty and business. Not always in that order.' },
  ] },
  { saga: 'The Analyst', author: 'John Katzenbach', hue: 275, books: [
    { title: 'The Analyst', cover: analyst, note: 'A psychoanalyst has 15 days to find out who wants him dead. Hard to put down.' },
  ] },
];
