import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { FirstScreens, type Shot, type Sides } from '@/components/BeforeAfter';
import { Footer } from '@/components/layouts/Footer';
import Navbar from '@/components/layouts/Navbar';
import { NextLink } from '@/components/NextLink';
import { PageHeader } from '@/components/PageHeader';
import { ScreenshotGrid } from '@/components/ScreenshotGrid';
import { SectionHeading } from '@/components/SectionHeading';
import { TechTags } from '@/components/TechTags';
import { buttonVariants } from '@/components/ui/button';
import { nextProject, projects } from '@/lib/projects';
import { cn } from '@/lib/utils';

const href = '/projects/mokidex';
const project = projects.find((p) => p.links.caseStudy === href);
const next = nextProject(href);
const live = 'https://mokidex.vercel.app';
const source = 'https://github.com/mxrkedz/mokidex';
const review = `${source}/blob/develop/docs/REVIEW.md`;

const description =
  'A case study: a market tracker and portfolio viewer for the Moku collections on Ronin. A fan project, not affiliated with or endorsed by Moku.';

export const metadata: Metadata = {
  title: 'Mokidex - John Mark Pabelico',
  description,
};

// Images are in public/projects/mokidex/. The "before" pair was taken from
// mokidex.vercel.app on 2026-12-18, while it still served the first version.
const img = (name: string) => `/projects/mokidex/${name}.webp`;

const before: { desktop: Shot; mobile: Shot } = {
  desktop: {
    src: img('before-desktop'),
    width: 1389,
    height: 868,
    alt: 'First version of Mokidex on a desktop: a dark dashboard with a sidebar, six identical stat cards, a listings-by-fur panel and a live activity list.',
  },
  mobile: {
    src: img('before-mobile'),
    width: 500,
    height: 992,
    alt: 'First version of Mokidex on a phone: the same dark dashboard, with the stat cards stacked two to a row.',
  },
};

// TODO: add the "after" pair once the redesign is live on mokidex.vercel.app.
// Save the first screen at the same sizes as the "before" pair, as
// after-desktop.webp (1389 x 868) and after-mobile.webp (500 x 992), then
// replace `null` with { desktop: {...}, mobile: {...} } like `before` above.
// The section below switches from "Where It Started" to "Before and After"
// on its own. The cover in lib/projects.ts can move to after-desktop.webp too.
const after = null as { desktop: Shot; mobile: Shot } | null;

const sides: Sides = [
  ['Before', 'first version'],
  ['After', 'redesign'],
];

const features = [
  [
    'Three collections, side by side',
    'Floor price, items for sale, owners and volume for Moki Genesis, Grand Arena Cards and Booster Boxes.',
  ],
  [
    'Prices by rarity',
    'A floor for each premium Moki fur and each card rarity, because one collection floor hides most of the picture.',
  ],
  [
    'Live activity',
    'The latest sales, listings, offers and transfers. The market page refreshes itself every minute while it is open.',
  ],
  [
    'Price history',
    'Sale prices and the RON price over 24 hours, 7 days or 30 days.',
  ],
  [
    'What a wallet is worth',
    'Paste a Ronin address to see what it holds, valued at current floors. The address is in the link, so a portfolio can be shared.',
  ],
  [
    'A guide for newcomers',
    'What Moku, Mokis and Grand Arena are, in plain words, for people who arrive without knowing any of it.',
  ],
];

const decisions = [
  [
    'A front door',
    'The first version opened straight onto a dashboard. The home page now says what the site is in one sentence, shows the three floors as cards and puts the wallet lookup first.',
  ],
  [
    'The missing collection',
    'Grand Arena Cards is the largest Moku collection, about 956,000 cards, and the first version left it out. It now has its own view, with a floor for each rarity.',
  ],
  [
    'Fail soft, and say so',
    'The data comes from an API with no uptime promise, and the first version crashed without it. Each section now falls back on its own, and a dated “Snapshot” badge replaces “Live” so old numbers are never passed off as current.',
  ],
  [
    'Pages that arrive with their data',
    'Pages used to load empty and fill in from the browser. They are now rendered on the server and refreshed on a timer, so the first thing you see already has numbers in it.',
  ],
  [
    'Portfolios you can link to',
    'A wallet used to be saved in the browser only. The address now lives in the link, so a portfolio can be bookmarked or sent to a friend. It is still read-only: nothing to connect or sign.',
  ],
  [
    'Charts only where they help',
    'Mokis and booster boxes get a sale-price chart. Cards do not: one line across four rarities and hundreds of characters would mislead. The chart switches to a log scale when one rare sale would flatten the rest.',
  ],
  [
    'A look borrowed from the game',
    'Blue from the Grand Arena crest, Moki-fur orange, the gold star from the cards and the inked outline that runs around Moku’s art. Headings use Dela Gothic One, a chunky Japanese typeface, because a Moki is a tanuki.',
  ],
  [
    'Phone first',
    'A tab bar within thumb reach, large touch targets and no sideways scrolling. The old layout scrolled inside a fixed frame, which fights mobile browsers.',
  ],
];

const architecture = [
  [
    'Ronin Market',
    'Prices, listings, activity and wallet contents come from the same GraphQL API the marketplace’s own pages use.',
  ],
  [
    'One data layer',
    'Every request goes through one server-side file. Each function returns data or nothing, never an error the page has to catch.',
  ],
  [
    'Server-rendered pages',
    'Next.js server components with timed revalidation. Small client components handle the charts, filters and item details.',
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
      View the live site
      <ArrowUpRight className="size-4" aria-hidden />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

function SourceLink() {
  return (
    <a
      href={source}
      target="_blank"
      rel="noreferrer"
      className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold underline-offset-4 hover:underline"
    >
      Source code
      <ArrowUpRight className="size-4" aria-hidden />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export default function MokidexPage() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="leading-relaxed">
        <PageHeader
          back={{ href: '/#projects', label: 'All projects' }}
          title="Mokidex"
          details={[
            { label: 'Type', value: 'Fan-made market tracker' },
            { label: 'My role', value: 'Concept, brief, review and release' },
            {
              label: 'How it was built',
              value: 'With Claude Code. I set the brief, reviewed the work and shipped it.',
            },
            ...(project
              ? [{ label: 'Built with', value: <TechTags tags={project.tags} /> }]
              : []),
          ]}
        >
          <p className="flex w-fit flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-signal/60 bg-signal/10 px-4 py-3 font-medium">
            <span className="rounded-full bg-signal px-3 py-1 text-xs font-bold tracking-wider text-primary-foreground uppercase">
              Fan project
            </span>
            Not affiliated with or endorsed by Moku or Sky Mavis.
          </p>
          <p className="max-w-2xl text-lg text-muted-foreground md:text-xl/relaxed">
            A market tracker for the Moku collections on the Ronin blockchain:
            what Mokis, Grand Arena cards and booster boxes cost right now, what
            just sold, and what any wallet is worth. You never connect a wallet.
            You paste an address and look.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <LiveButton />
            <SourceLink />
          </div>
        </PageHeader>

        <Section title="The Problem">
          <div className="max-w-2xl space-y-4 text-lg text-muted-foreground">
            <p>
              Moku is a game studio on Ronin. Its collectibles trade on Ronin
              Market, which lists thousands of collections. If you only follow
              Moku, you end up flipping between three collection pages and adding
              up your own holdings by hand.
            </p>
            <p>
              I built a first version to fix that for myself. It worked, but a
              review turned up real problems. It looked like a UI kit. It crashed
              whenever the marketplace did not answer. It left out the largest of
              the three collections. And it explained nothing to someone who had
              never heard of a Moki.
            </p>
          </div>
        </Section>

        <Section title="What It Does">
          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(([title, text]) => (
              <div key={title} className={`${card} space-y-2`}>
                <dt className="text-lg font-bold">{title}</dt>
                <dd className="text-sm text-muted-foreground">{text}</dd>
              </div>
            ))}
          </dl>
        </Section>

        {after ? (
          <Section title="Before and After">
            <p className="max-w-2xl text-lg text-muted-foreground">
              Select a screenshot to see it larger, then step between before and
              after.
            </p>
            <FirstScreens
              label="Mokidex, before and after"
              sides={sides}
              groups={[
                {
                  title: 'First screen, desktop',
                  before: before.desktop,
                  after: after.desktop,
                },
                {
                  title: 'First screen, phone',
                  narrow: true,
                  before: before.mobile,
                  after: after.mobile,
                },
              ]}
            />
          </Section>
        ) : (
          <Section title="Where It Started">
            <p className="max-w-2xl text-lg text-muted-foreground">
              The first version, as it looked before the redesign. Select a
              screenshot to see it larger.
            </p>
            <ScreenshotGrid
              label="Mokidex, first version"
              shots={[
                {
                  ...before.desktop,
                  background: '#0a0a0a',
                  caption: 'The dashboard on a desktop.',
                },
                {
                  ...before.mobile,
                  background: '#0a0a0a',
                  caption: 'The same dashboard on a phone.',
                },
              ]}
            />
          </Section>
        )}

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

        <Section title="How It Works">
          <ol className="grid gap-6 md:grid-cols-3">
            {architecture.map(([title, text]) => (
              <li key={title} className={`${card} space-y-2`}>
                <p className="text-lg font-bold">{title}</p>
                <p className="text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
          <ul className="max-w-2xl list-disc space-y-2 pl-5 text-muted-foreground">
            <li>
              Read-only. Mokidex never asks for a wallet connection, a signature
              or a seed phrase.
            </li>
            <li>
              Each item is valued at the cheapest listing for something
              comparable: a fur floor for Mokis, a rarity floor for cards.
            </li>
            <li>The RON price and its 30-day history come from CoinGecko.</li>
          </ul>
        </Section>

        <Section title="How It Was Built">
          <div className="max-w-2xl space-y-4 text-lg text-muted-foreground">
            <p>
              The first version was mine. For the redesign I worked with Claude
              Code: I set the brief, it reviewed the code, proposed a plan and
              wrote the changes, and I reviewed and shipped them.
            </p>
            <p>
              The{' '}
              <a
                href={review}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-foreground underline underline-offset-4"
              >
                review notes
              </a>{' '}
              are in the repository, with what is still not done: floor-price
              history, a price for each card character, and automated tests.
            </p>
          </div>
        </Section>

        <Section title="See It Live">
          <p className="max-w-2xl text-lg text-muted-foreground">
            Open the market, or paste any Ronin address to see what it holds.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <LiveButton />
            <SourceLink />
          </div>
          <p className="max-w-2xl border-t pt-6 text-sm text-muted-foreground">
            Fan project. Not affiliated with or endorsed by Moku or Sky Mavis.
            Moki, Moku and Grand Arena belong to their owners.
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
