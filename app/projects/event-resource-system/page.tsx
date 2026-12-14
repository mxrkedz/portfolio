import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Footer } from '@/components/layouts/Footer';
import Navbar from '@/components/layouts/Navbar';
import { buttonVariants } from '@/components/ui/button';

const description =
  'A case study: applications, bookings, contracts and payment tracking for event staffing, built on Google Workspace and n8n.';

export const metadata: Metadata = {
  title: 'Event Resource System - John Mark Pabelico',
  description,
};

// Images are in public/projects/event-resource-system/.
// `wide` lets a long image spread past the text column on large screens.
const screenshots: {
  file: string;
  width: number;
  height: number;
  caption: string;
  wide?: boolean;
}[] = [
  {
    file: 'form.png',
    width: 813,
    height: 932,
    caption: 'People apply through an online form.',
  },
  {
    file: 'resources.png',
    width: 747,
    height: 316,
    caption: 'One list of everyone you book, with their approval level.',
  },
  {
    file: 'reports.png',
    width: 912,
    height: 722,
    caption: 'Live counts of applications, people and projects.',
  },
  {
    file: 'contract.png',
    width: 780,
    height: 762,
    caption: 'A contract drafted from a template.',
  },
  {
    file: 'workflow.png',
    width: 1515,
    height: 235,
    caption: 'Part of one automation: an application is checked for duplicates.',
    wide: true,
  },
];

const tasks = [
  [
    'Applications',
    'Freelancers, talents, suppliers and partners apply through online forms. Likely duplicates are flagged for a person to check.',
  ],
  [
    'Matching',
    'Each open position gets a ranked list of candidates, based on clear rules.',
  ],
  [
    'Bookings and budgets',
    'Rates and negotiations are recorded, and costs are totalled against the project budget.',
  ],
  [
    'Contracts',
    'Contracts are drafted from your template, sent once approved, followed up and filed when signed.',
  ],
  [
    'Event day',
    'Deployment sheets, reminders, cancellations and replacements, then attendance.',
  ],
  [
    'After the event',
    'Ratings, payment records with due dates, and a weekly summary by email.',
  ],
];

const lifecycle = [
  ['Someone applies', 'HR approves'],
  ['A project is registered', 'The manager picks who to book'],
  ['A contract is drafted', 'An approver releases it'],
  ['The event runs', 'The manager marks attendance'],
  ['A payment is due', 'Finance approves and pays'],
];

const architecture = [
  ['Online forms', 'Applications, profile updates, contract acceptance'],
  ['n8n automation', 'Scheduled workflows, with an alert when one fails'],
  [
    'Google Workspace',
    'Sheets holds the records; Drive, Docs and Gmail handle files and email',
  ],
];

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="text-2xl font-bold sm:text-3xl">{children}</h2>;
}

export default function EventResourceSystemPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl space-y-16 px-6 py-16 leading-relaxed">
        <div className="space-y-4">
          <Link
            href="/#projects"
            className="inline-block font-semibold underline underline-offset-4"
          >
            All projects
          </Link>
          <h1 className="text-4xl font-bold sm:text-5xl">
            Event Resource System
          </h1>
          <p className="text-lg">
            Less admin for event companies: one place for your people,
            suppliers, bookings, contracts and payment tracking.
          </p>
          <p className="inline-block rounded border border-zinc-300 px-3 py-1 text-sm text-muted-foreground dark:border-zinc-700">
            Personal project, tested as a pilot. Not yet used by a real
            company.
          </p>
        </div>

        <section className="space-y-4">
          <Heading>The problem</Heading>
          <p className="text-muted-foreground">
            Staffing an event means a lot of repeated work: collecting
            applications, checking who is free, agreeing rates, chasing signed
            contracts and keeping track of who still needs to be paid. When that
            lives in chats and separate spreadsheets, details get missed.
          </p>
        </section>

        <section className="space-y-6">
          <Heading>What it handles</Heading>
          <dl className="grid gap-4 sm:grid-cols-2">
            {tasks.map(([title, text]) => (
              <div
                key={title}
                className="space-y-2 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800"
              >
                <dt className="font-semibold">{title}</dt>
                <dd className="text-sm text-muted-foreground">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="space-y-6">
          <Heading>You still make the decisions</Heading>
          <ol className="space-y-3">
            {lifecycle.map(([step, decision]) => (
              <li
                key={step}
                className="grid gap-1 rounded-lg border border-zinc-200 p-4 sm:grid-cols-2 dark:border-zinc-800"
              >
                <span>{step}</span>
                <span className="font-semibold text-cyan-700 dark:text-cyan-400">
                  {decision}
                </span>
              </li>
            ))}
          </ol>
          <p className="text-muted-foreground">
            The system moves no money, uses no paid AI and never deletes records
            on its own.
          </p>
        </section>

        {screenshots.length > 0 && (
          <section className="space-y-8">
            <Heading>A look inside</Heading>
            <p className="text-sm text-muted-foreground">
              Select an image to open it full size.
            </p>
            {screenshots.map((shot) => (
              <figure
                key={shot.file}
                className={
                  shot.wide
                    ? 'space-y-2 lg:relative lg:left-1/2 lg:w-[min(64rem,92vw)] lg:-translate-x-1/2'
                    : 'space-y-2'
                }
              >
                <a
                  href={`/projects/event-resource-system/${shot.file}`}
                  target="_blank"
                  className="block"
                >
                  <Image
                    src={`/projects/event-resource-system/${shot.file}`}
                    alt={shot.caption}
                    width={shot.width}
                    height={shot.height}
                    sizes={
                      shot.wide
                        ? '(min-width: 1024px) 1024px, 100vw'
                        : '(min-width: 768px) 720px, 100vw'
                    }
                    className="h-auto w-full rounded-lg border border-zinc-200 dark:border-zinc-800"
                  />
                </a>
                <figcaption className="text-sm text-muted-foreground">
                  {shot.caption} Sample data only.
                </figcaption>
              </figure>
            ))}
          </section>
        )}

        <section className="space-y-6">
          <Heading>How it works</Heading>
          <ol className="space-y-3">
            {architecture.map(([title, text]) => (
              <li
                key={title}
                className="rounded-lg border border-zinc-200 p-4 text-center dark:border-zinc-800"
              >
                <p className="font-semibold">{title}</p>
                <p className="text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
          <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
            <li>Every record gets a permanent ID, so names never get mixed up.</li>
            <li>
              It is built so that running a step again does not create duplicate
              records.
            </li>
            <li>
              Staff notification emails carry IDs and links, not personal
              details.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <Heading>What your company would need</Heading>
          <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
            <li>Google Workspace, and a small server or service to run n8n.</li>
            <li>
              Your own set-up: your services, contract templates (checked by
              your lawyer) and approvers.
            </li>
            <li>
              A realistic size: Google Sheets is the database, which suits a
              small to mid-sized operation. Large batches take a few minutes,
              and a much bigger company would need a proper database.
            </li>
          </ul>
        </section>

        <section className="space-y-4 border-t border-zinc-200 pt-12 dark:border-zinc-800">
          <Heading>Could this help your events?</Heading>
          <p className="text-muted-foreground">
            Tell me how you handle bookings today and we can see what would fit.
          </p>
          <Link href="/#contact" className={buttonVariants({ size: 'lg' })}>
            Contact me
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
