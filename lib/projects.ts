export type Project = {
  title: string;
  description: string;
  image: string;
  tags: string[];
  links: { demo?: string; github?: string; caseStudy?: string };
};

// Shown in this order on the home page. Projects with a case study get a
// "Next project" link at the bottom of their page, once there are two or more.
export const projects: Project[] = [
  {
    title: 'Mokidex',
    description:
      'A market tracker for the Moku collections on Ronin: live floor prices, sales and what any wallet is worth, without connecting one. A fan project, not affiliated with Moku.',
    image: '/projects/mokidex/after-desktop.webp',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'GraphQL'],
    links: {
      caseStudy: '/projects/mokidex',
      demo: 'https://mokidex.vercel.app',
      github: 'https://github.com/mxrkedz/mokidex',
    },
  },
  {
    title: 'Event Resource System',
    description:
      'Automates applications, bookings, contracts and payment tracking for event staffing. A personal project, tested as a pilot, with a click-through simulation you can try.',
    image: '/projects/event-resource-system/cover.svg',
    tags: ['n8n', 'Google Sheets', 'Google Forms', 'Apps Script', 'Gmail'],
    links: {
      caseStudy: '/projects/event-resource-system',
      demo: 'https://event-resource-simulation.vercel.app',
    },
  },
  {
    title: 'Dragon AI Redesign',
    description:
      'An unsolicited redesign concept for a Philippine ad agency’s website: 12 pages, built by hand. Not affiliated with or endorsed by Dragon AI.',
    image: '/projects/dragon-ai-redesign/after-desktop.webp',
    tags: ['HTML', 'CSS', 'JavaScript'],
    links: {
      caseStudy: '/projects/dragon-ai-redesign',
      demo: 'https://dragonai-redesign.vercel.app',
    },
  },
];

// The case study after this one, wrapping round to the first.
export function nextProject(caseStudy: string) {
  const pages = projects.filter((p) => p.links.caseStudy);
  if (pages.length < 2) return undefined;
  const i = pages.findIndex((p) => p.links.caseStudy === caseStudy);
  return pages[(i + 1) % pages.length];
}
