import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { Footer } from '@/components/layouts/Footer';
import Navbar from '@/components/layouts/Navbar';
import { NextLink } from '@/components/NextLink';
import { PageHeader } from '@/components/PageHeader';
import { SectionHeading } from '@/components/SectionHeading';
import { TechTags } from '@/components/TechTags';
import { buttonVariants } from '@/components/ui/button';
import { nextProject, projects } from '@/lib/projects';
import { cn } from '@/lib/utils';

const href = '/projects/dragon-ai-redesign';
const project = projects.find((p) => p.links.caseStudy === href);
const next = nextProject(href);
const live = 'https://dragonai-redesign.vercel.app';
const original = 'https://www.dragonai.ph/';

const description =
  'A case study: an unsolicited redesign concept for dragonai.ph, a Philippine advertising agency. Not affiliated with or endorsed by Dragon AI.';

export const metadata: Metadata = {
  title: 'Dragon AI Redesign - John Mark Pabelico',
  description,
};

// Images are in public/projects/dragon-ai-redesign/, taken 2026-12-18.
const img = (name: string) => `/projects/dragon-ai-redesign/${name}.webp`;

const decisions = [
  [
    'Hero: proof instead of a logo',
    'The original hero is a slider whose main image is the company logo. I replaced it with one fixed headline and a campaign spotlight showing the Honor of Kings 3D billboard. A visitor’s first question is “what have you done?”, and the answer is now on the first screen.',
  ],
  [
    'Type with a point of view',
    'The rounded geometric headline font read as generic tech. A condensed, uppercase display face (Big Shoulders Display) borrows from billboards and transit ads, which is the work Dragon AI actually sells. It also fits long headlines into fewer lines. Body text moved to Hanken Grotesk for readability at small sizes.',
  ],
  [
    'Services as a list, not four cards',
    'Four identical cards with icons, ghost numbers and tags made every service look the same. An editorial list with a large name, a short description and the deliverables beside it is faster to scan and gives each service room.',
  ],
  [
    'Pull the numbers out',
    '“Over 200 brand partners” was buried in a paragraph in the About section. It is now a large stat beside the copy, where it works as proof at a glance.',
  ],
  [
    'Client logos that hold still',
    'The marquee cut logos off at the edges and kept moving while you read. A static grid shows all six clients at once and links each to its campaign page.',
  ],
  [
    'A process you can follow',
    'The four-step process moved from separate cards to a numbered timeline, so it reads as a sequence rather than four unrelated features.',
  ],
  [
    'Give the best campaign a stage',
    'The featured 3D billboard campaign was a card like any other section. It now gets a full-width section in the brand red, which breaks the dark page rhythm right where the strongest story is.',
  ],
  [
    'Flatter, sharper controls',
    'Glowing pill buttons became flat, square-cornered buttons. They match the condensed type and look clickable without effects.',
  ],
];

const build = [
  [
    'Lighter images',
    'The 60 images used across the concept total 59.5 MB as the PNGs the original site serves. Resized and converted to WebP, they come to 4.3 MB.',
  ],
  [
    'Accessible by default',
    'A skip link, visible keyboard focus, a menu button that announces its state to screen readers, and scroll animations that switch off for people who set reduced motion.',
  ],
  [
    'Light and dark',
    'Both themes are tuned separately, including darker orange text on light backgrounds so it stays readable.',
  ],
];

const card = 'rounded-xl border bg-card p-6';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="w-full py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl space-y-10 px-5 sm:px-8">
        <div className="space-y-4">
          <SectionHeading>{title}</SectionHeading>
        </div>
        {children}
      </div>
    </section>
  );
}

function LiveButton() {
  return (
    <a
      href={live}
      target="_blank"
      rel="noreferrer"
      className={cn(
        buttonVariants({ size: 'lg', className: 'rounded-full px-6 font-semibold' }),
      )}
    >
      View the live concept
      <ArrowUpRight className="size-4" aria-hidden />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

type Shot = { src: string; width: number; height: number; alt: string };

// A labelled before/after pair. `scroll` puts each image in a fixed-height
// panel you can scroll, for the full-length screenshots.
function Pair({
  before,
  after,
  scroll,
  narrow,
}: {
  before: Shot;
  after: Shot;
  scroll?: boolean;
  narrow?: boolean;
}) {
  return (
    <div className={cn('grid gap-6 md:grid-cols-2', narrow && 'mx-auto max-w-2xl grid-cols-2')}>
      {(
        [
          ['Before', 'dragonai.ph', before],
          ['After', 'redesign concept', after],
        ] as const
      ).map(([label, note, shot]) => {
        const image = (
          <Image
            src={shot.src}
            width={shot.width}
            height={shot.height}
            alt={shot.alt}
            sizes={narrow ? '(min-width: 768px) 320px, 50vw' : '(min-width: 768px) 560px, 100vw'}
            className="block h-auto w-full"
          />
        );
        return (
          <figure key={label} className="space-y-3">
            {scroll ? (
              <div
                tabIndex={0}
                role="region"
                aria-label={`${label}: ${note}, full length`}
                className="h-[32rem] overflow-y-auto rounded-xl border bg-[#09090b] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:h-[40rem]"
              >
                {image}
              </div>
            ) : (
              <div className="overflow-hidden rounded-xl border bg-[#09090b]">{image}</div>
            )}
            <figcaption className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{label}</span> {note}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

export default function DragonAiRedesignPage() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="leading-relaxed">
        <PageHeader
          back={{ href: '/#projects', label: 'All projects' }}
          title="Dragon AI Redesign"
          details={[
            { label: 'Type', value: 'Unsolicited redesign concept' },
            { label: 'My role', value: 'Visual design and front-end build' },
            {
              label: 'Scope',
              value: '12 pages: home, about, projects, events, careers, contact and six campaign pages',
            },
            ...(project
              ? [{ label: 'Built with', value: <TechTags tags={project.tags} /> }]
              : []),
          ]}
        >
          <p className="flex w-fit flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-signal/60 bg-signal/10 px-4 py-3 font-medium">
            <span className="rounded-full bg-signal px-3 py-1 text-xs font-bold tracking-wider text-primary-foreground uppercase">
              Unsolicited concept
            </span>
            Not affiliated with or endorsed by Dragon AI.
          </p>
          <p className="max-w-2xl text-lg text-muted-foreground md:text-xl/relaxed">
            A redesign of dragonai.ph, the website of a Philippine advertising
            agency. I kept the brand colours, the copy and the order of the
            sections, and rebuilt the typography, layout and page structure.
            Dragon AI did not ask for or review this work.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <LiveButton />
            <a
              href={original}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold underline-offset-4 hover:underline"
            >
              See the original site
              <ArrowUpRight className="size-4" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </PageHeader>

        <Section title="The Brief I Set Myself">
          <div className="max-w-2xl space-y-4 text-lg text-muted-foreground">
            <p>
              The original site has strong material: big-name clients, a 3D
              billboard first for the Philippines, real campaign photography. But
              the design hid it. The hero shows a large logo instead of the work,
              the services and benefits are near-identical icon cards, and the
              client logos scroll past in a marquee.
            </p>
            <p>
              My goal was to let the work lead. Keep everything that makes it
              Dragon AI, and change how it is presented so a visitor sees proof of
              results within the first screen.
            </p>
          </div>
        </Section>

        <Section title="Before and After">
          <div className="space-y-12">
            <div className="space-y-4">
              <h3 className="text-lg font-bold">First screen, desktop</h3>
              <Pair
                before={{
                  src: img('before-desktop'),
                  width: 1440,
                  height: 900,
                  alt: 'Original dragonai.ph homepage: rounded headline, large 3D logo on the right, carousel arrows on both edges.',
                }}
                after={{
                  src: img('after-desktop'),
                  width: 1440,
                  height: 900,
                  alt: 'Redesigned homepage: condensed uppercase headline and a Honor of Kings billboard photo as a campaign spotlight.',
                }}
              />
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-bold">First screen, phone</h3>
              <Pair
                narrow
                before={{
                  src: img('before-mobile'),
                  width: 390,
                  height: 844,
                  alt: 'Original homepage on a phone.',
                }}
                after={{
                  src: img('after-mobile'),
                  width: 390,
                  height: 844,
                  alt: 'Redesigned homepage on a phone.',
                }}
              />
            </div>
          </div>
        </Section>

        <Section title="What I Changed, and Why">
          <ol className="grid gap-6 md:grid-cols-2">
            {decisions.map(([title, text], i) => (
              <li key={title} className={`${card} space-y-2`}>
                <p className="text-sm font-semibold text-muted-foreground tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="The Whole Homepage">
          <p className="max-w-2xl text-lg text-muted-foreground">
            The section order is the same in both. Scroll each panel to compare.
          </p>
          <Pair
            scroll
            before={{
              src: img('before-full'),
              width: 900,
              height: 4023,
              alt: 'Full-length screenshot of the original dragonai.ph homepage.',
            }}
            after={{
              src: img('after-full'),
              width: 900,
              height: 5102,
              alt: 'Full-length screenshot of the redesigned homepage.',
            }}
          />
        </Section>

        <Section title="Build Details">
          <ul className="grid gap-6 md:grid-cols-3">
            {build.map(([title, text]) => (
              <li key={title} className={`${card} space-y-2`}>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="See It Live">
          <p className="max-w-2xl text-lg text-muted-foreground">
            The concept is a working site you can click through, on desktop or
            phone.
          </p>
          <LiveButton />
          <p className="max-w-2xl border-t pt-6 text-sm text-muted-foreground">
            Unsolicited concept. Not affiliated with or endorsed by Dragon AI. The
            logo, brand colours, copy and campaign photos come from{' '}
            <a
              href={original}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-foreground underline underline-offset-4"
            >
              dragonai.ph
            </a>{' '}
            and belong to Dragon AI and its clients.
          </p>
        </Section>

        {next?.links.caseStudy && (
          <NextLink label="Next project" href={next.links.caseStudy} title={next.title} />
        )}
      </main>
      <Footer />
    </>
  );
}
