export const pdf = '/assets/Kenny-C-Cummings-Resume.pdf';
export const word = '/assets/Kenny-C-Cummings-Resume.docx';
export const email = 'kennethccummings@gmail.com';
export const linkedIn = 'https://www.linkedin.com/in/kennycummings/';
export const github = 'https://github.com/kennycummings';
export const img = '/assets/images/';
export const headshot = img + 'Kenny-Cummings-LinkedIn-Photo.webp';
export const domain = 'https://kennycummingsportfolio.netlify.app';

export const work = [
  {
    slug: 'vanguard',
    name: 'Vanguard',
    category: 'Enterprise content',
    type: 'Web',
    title: 'Publishing financial education in AEM',
    intro:
      'I helped publish educational content for a financial services audience of more than a million people. My work ranged from reusable content fragments to the pages that retirement plan participants read.',
    summary:
      'Publishing financial education in Adobe Experience Manager for an audience of more than a million.',
    role: 'AEM Web Content Author',
    dates: 'Nov 2024 – Oct 2026',
    skills: ['Adobe Experience Manager', 'Adobe DAM', 'Workfront', 'Jira', 'HTML', 'CSS', 'JavaScript'],
    url: 'https://ownyourfuture.vanguard.com/content/en/learn/financial-planning/how-should-i-save-for-college.html',
    action: 'Read the article',
    image: 'vanguard-how-should-i-save-for-college.webp',
    alt: 'Vanguard’s published article, How should I save for college?',
  },
  {
    slug: 'archwake',
    name: 'Archwake',
    category: 'Mobile development',
    type: 'Products',
    title: 'A strength tracker with RPG progression',
    intro:
      'I designed and built a mobile app that turns workouts into character progress. Lifters can follow a program, log each set and track personal records without creating an account.',
    summary:
      'A cross-platform strength tracker built with React Native, TypeScript and game-inspired rewards.',
    role: 'Solo developer & designer',
    dates: 'Android testing · iPhone beta',
    skills: ['React Native', 'TypeScript', 'Expo', 'AsyncStorage', 'RevenueCat'],
    url: 'https://archwake.com/',
    action: 'Visit Archwake',
    image: 'archwake/workout.webp',
    alt: 'PR Forge workout with suggested weights, repetitions and a rest timer',
  },
  {
    slug: 'awma',
    name: 'AWMA',
    category: 'E-commerce',
    type: 'Web',
    title: 'Moving a storefront from Shopify to Magento',
    intro:
      'At Asian World of Martial Arts, I led a platform migration and redesigned the homepage. The challenge was making a large catalog easy to browse for both individual shoppers and wholesale buyers.',
    summary: 'A Shopify-to-Magento migration and a new storefront for Asian World of Martial Arts.',
    role: 'Web Content Specialist',
    dates: 'Nov 2022 – Aug 2023',
    skills: ['Magento', 'Shopify Liquid', 'JavaScript', 'SEO', 'Google Analytics', 'Google Ads'],
    url: 'https://www.awma.com/',
    action: 'Visit AWMA',
    image: 'AWMA-homepage-new.webp',
    alt: 'AWMA storefront showing the wholesale link, catalog navigation and martial arts uniforms',
  },
  {
    slug: 'terralus',
    name: 'Terralus',
    category: 'Game development',
    type: 'Products',
    title: 'Bringing a fantasy novel to life in Godot',
    intro:
      'I’m turning my novel Awoken into a role-playing game about Caden and his companions. I develop the combat, menus and exploration systems, write the story and compose the music.',
    summary: 'A story-driven RPG with active-time battles, touch controls and an original score.',
    role: 'Creator & lead developer',
    dates: 'In development',
    skills: ['Godot', 'GDScript', 'Dialogic', 'Android', 'UI design', 'Music composition'],
    url: 'https://playterralus.com/',
    action: 'Visit Terralus',
    image: 'terralus/feature-20260930.webp',
    alt: 'The Terralus emblem above a mountain valley and wildflower meadow',
  },
  {
    slug: 'roomservice360',
    name: 'room service 360°',
    category: 'E-commerce',
    type: 'Web',
    title: 'Making a furniture catalog easier to browse',
    intro:
      'I introduced more than 500 products to a luxury furniture catalog. I built Magento detail pages, configured filters and sorting, prepared images and wrote editorial content in WordPress.',
    summary: 'Product information, filters and editorial content for a Magento furniture catalog.',
    role: 'E-Commerce Content Specialist',
    dates: 'Nov 2021 – Nov 2022',
    skills: ['Magento', 'WordPress', 'Photoshop', 'SEO', 'Product content'],
    image: 'roomservice360-fall-blog.webp',
    alt: 'A room service 360° article on leaf-inspired coffee tables',
  },
];

export const pages = {
  '': [
    'Kenny Cummings — AEM Web Content Author & Front-End Developer',
    'Explore Kenny Cummings’ publishing work at Vanguard, e-commerce projects, React Native apps and game development.',
  ],
  projects: [
    'Selected work — Kenny Cummings',
    'Explore case studies in enterprise publishing, e-commerce, mobile development and game design.',
  ],
  about: [
    'About Kenny Cummings — AEM and front-end development',
    'My background in financial services, e-commerce, front-end development and independent software.',
  ],
  contact: [
    'Contact Kenny Cummings — Web content and development',
    'Get in touch about AEM authoring, content engineering or front-end roles. View or download my résumé.',
  ],
  ...Object.fromEntries(
    work.map((item) => [
      item.slug,
      [item.name + ' — ' + item.title + ' | Kenny Cummings', item.summary],
    ]),
  ),
  404: ['Page not found — Kenny Cummings', 'Find my work and contact information.'],
};

export const walkthrough = [
  [
    'workout',
    'Choose a program',
    'PR Forge builds the day’s workout around a training plan. Each row pairs a suggested weight with a rep target, and the rest timer stays within reach.',
  ],
  [
    'log-sets',
    'Record each set',
    'Enter the weight and reps you actually completed. The log estimates a one-rep max for the session and lets you save multiple sets together.',
  ],
  [
    'strength-progress',
    'Review your progress',
    'Compare personal records and chart a lift over time. The screen separates estimates from tested maxes and lets you change the date range.',
  ],
];

const gallery = img + 'terralus/20261212/';
export const scenes = [
  {
    id: '01-active-time-combat',
    title: 'Active-time combat',
    alt: 'Caden’s command menu is open in the forest while Asher and Kiera charge their turns.',
  },
  {
    id: '02-sailing-into-atlex',
    title: 'Sailing into Atlex',
    alt: 'A ship sails west between the mainland pier and the island dock below Atlex.',
  },
  {
    id: '03-burning-blossoms',
    title: 'Burning Blossoms!',
    alt: 'Caden and Asher unleash a wave of red petals during a Resonance attack.',
  },
  {
    id: '04-asyri-market',
    title: 'Asyri Market',
    alt: 'Brielle warns Caden that one potion will not be enough for the journey east.',
  },
  {
    id: '05-garrix-prisoner-rescue',
    title: 'Garrix’s execution order',
    alt: 'Asher targets Garrix with two enemy actions left to save the prisoners.',
  },
  {
    id: '06-exploring-alblanca',
    title: 'Exploring Alblanca',
    alt: 'Caden follows the prisoners’ trail past ruined pillars in the sands of Alblanca.',
  },
  {
    id: '07-aegis-constellation',
    title: 'Aegis Constellation',
    alt: 'A constellation takes shape between Jordan and Emilia as they combine their abilities.',
  },
  {
    id: '08-world-map',
    title: 'World map exploration',
    alt: 'Caden travels from Asyri Market toward Darcanian Forest with the world minimap in the upper left.',
  },
].map((scene) => ({
  ...scene,
  src: gallery + scene.id + '.png',
  thumbnail: gallery + 'thumbs/' + scene.id + '.webp',
}));
