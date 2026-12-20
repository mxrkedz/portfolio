import type { PortfolioEvent } from '@/lib/events';

// Made-up events for trying the layout locally, when there is no Blob store.
// Only used by `npm run dev`; delete this file and public/mock-events to drop it.
const sizes = [
  [1600, 1067],
  [1067, 1600],
  [1600, 900],
  [1200, 1200],
  [1600, 1067],
  [1067, 1600],
];

const photos = (n: number) =>
  sizes.map(([width, height], i) => {
    const pathname = `mock-events/e${n}-${i + 1}-${width}x${height}.jpg`;
    return { url: `/${pathname}`, pathname, width, height };
  });

const details = [
  {
    slug: 'mock-tech-summit-2026',
    name: 'Mock Tech Summit 2026',
    date: '2026-11-08',
    role: 'Event Coordinator',
    description:
      'A two-day conference with 400 guests, three stages and a hackathon. I ran registration, speaker logistics and the volunteer schedule.',
  },
  {
    slug: 'mock-campus-career-fair',
    name: 'Mock Campus Career Fair',
    date: '2026-09-21',
    role: 'Logistics Lead',
    description:
      'Forty company booths in one hall. I planned the floor layout, booth check-in and the resource sign-out desk.',
  },
  {
    slug: 'mock-charity-fun-run',
    name: 'Mock Charity Fun Run',
    date: '2026-06-14',
    role: 'Volunteer Manager',
    description:
      'A 5 km run that raised funds for a local shelter. I recruited and briefed sixty volunteers across the water stations.',
  },
  {
    slug: 'mock-design-workshop',
    name: 'Mock Design Workshop',
    date: '2026-03-02',
    role: 'Host',
    description:
      'An afternoon workshop on product design for thirty students, with hands-on sketching and critique rounds.',
  },
];

export const mockEvents: PortfolioEvent[] = details.map((event, i) => {
  const list = photos(i + 1);
  return { ...event, photos: list, coverPhoto: list[0] };
});
