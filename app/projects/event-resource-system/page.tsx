import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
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
// `wide` lets a long image span both columns.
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

const card =
  'rounded-lg border border-zinc-200 bg-zinc-50/50 p-6 dark:border-zinc-800 dark:bg-zinc-900/30';

// A full-width band with the home page's container, heading and accent bar.
function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="w-full border-b border-zinc-200 py-16 md:py-24 dark:border-zinc-800">
      <div className="container mx-auto space-y-12 px-6 lg:px-8">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            {title}
          </h2>
          <div className="h-1 w-20 rounded bg-black dark:bg-gradient-to-r dark:from-cyan-400 dark:to-emerald-400"></div>
        </div>
        {children}
      </div>
    </section>
  );
}

export default function EventResourceSystemPage() {
  return (
    <>
      <Navbar />
      <main className="leading-relaxed">
        <div className="relative w-full overflow-hidden border-b border-zinc-200 py-16 md:py-24 dark:border-zinc-800">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          <div className="container relative mx-auto space-y-6 px-6 lg:px-8">
            <Link
              href="/#projects"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-zinc-700 transition-colors hover:text-cyan-700 dark:text-zinc-300 dark:hover:text-cyan-400"
            >
              <ArrowLeft className="h-4 w-4" />
              All projects
            </Link>
            <p className="w-fit rounded-full border border-green-600 bg-green-50/50 px-3 py-1 text-xs font-medium text-green-700 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-green-400">
              Personal project, tested as a pilot. Not yet used by a real
              company.
            </p>
            <h1 className="w-fit text-4xl font-bold tracking-tighter text-zinc-900 sm:text-5xl xl:text-6xl dark:bg-gradient-to-r dark:from-cyan-400 dark:to-emerald-400 dark:bg-clip-text dark:text-transparent">
              Event Resource System
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground md:text-xl/relaxed">
              Less admin for event companies: one place for your people,
              suppliers, bookings, contracts and payment tracking.
            </p>
          </div>
        </div>

        <Section title="The problem">
          <p className="max-w-2xl text-lg text-muted-foreground">
            Staffing an event means a lot of repeated work: collecting
            applications, checking who is free, agreeing rates, chasing signed
            contracts and keeping track of who still needs to be paid. When that
            lives in chats and separate spreadsheets, details get missed.
          </p>
        </Section>

        <Section title="What it handles">
          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tasks.map(([title, text]) => (
              <div key={title} className={`${card} space-y-2`}>
                <dt className="text-lg font-bold">{title}</dt>
                <dd className="text-sm text-muted-foreground">{text}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="You still make the decisions">
          <ol className="max-w-3xl space-y-3">
            {lifecycle.map(([step, decision]) => (
              <li key={step} className={`${card} grid gap-1 sm:grid-cols-2`}>
                <span>{step}</span>
                <span className="font-semibold text-cyan-700 dark:text-cyan-400">
                  {decision}
                </span>
              </li>
            ))}
          </ol>
          <p className="max-w-2xl text-muted-foreground">
            The system moves no money, uses no paid AI and never deletes records
            on its own.
          </p>
        </Section>

        {screenshots.length > 0 && (
          <Section title="A look inside">
            <p className="text-sm text-muted-foreground">
              Select an image to open it full size.
            </p>
            <div className="grid items-start gap-8 md:grid-cols-2">
              {screenshots.map((shot) => (
                <figure
                  key={shot.file}
                  className={`${card} space-y-4 ${shot.wide ? 'md:col-span-2' : ''}`}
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
                          ? '(min-width: 1536px) 1420px, 100vw'
                          : '(min-width: 768px) 50vw, 100vw'
                      }
                      className="h-auto w-full rounded-md border border-zinc-200 dark:border-zinc-800"
                    />
                  </a>
                  <figcaption className="text-sm text-muted-foreground">
                    {shot.caption} Sample data only.
                  </figcaption>
                </figure>
              ))}
            </div>
          </Section>
        )}

        <Section title="How it works">
          <ol className="grid gap-6 md:grid-cols-3">
            {architecture.map(([title, text]) => (
              <li key={title} className={`${card} space-y-2`}>
                <p className="text-lg font-bold">{title}</p>
                <p className="text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
          <ul className="max-w-2xl list-disc space-y-2 pl-5 text-muted-foreground">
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
        </Section>

        <Section title="What your company would need">
          <ul className="max-w-2xl list-disc space-y-2 pl-5 text-muted-foreground">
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
        </Section>

        <Section title="Could this help your events?">
          <p className="max-w-2xl text-lg text-muted-foreground">
            Tell me how you handle bookings today and we can see what would fit.
          </p>
          <Link href="/#contact" className={buttonVariants({ size: 'lg' })}>
            Contact me
          </Link>
        </Section>
      </main>
      <Footer />
    </>
  );
}
