import { SectionHeading } from '@/components/SectionHeading';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/layouts/Footer';
import Navbar from '@/components/layouts/Navbar';
import { NextLink } from '@/components/NextLink';
import { PageHeader } from '@/components/PageHeader';
import { ScreenshotCarousel } from '@/components/ScreenshotCarousel';
import { TechTags } from '@/components/TechTags';
import { buttonVariants } from '@/components/ui/button';
import { nextProject, projects } from '@/lib/projects';
import { cn } from '@/lib/utils';

const href = '/projects/event-resource-system';
const project = projects.find((p) => p.links.caseStudy === href);
const next = nextProject(href);

const description =
  'A case study: applications, bookings, contracts and payment tracking for event staffing, built on Google Workspace and n8n.';

export const metadata: Metadata = {
  title: 'Event Resource System - John Mark Pabelico',
  description,
};

// Images are in public/projects/event-resource-system/.
const screenshots = [
  {
    src: '/projects/event-resource-system/form.png',
    caption: 'People apply through an online form.',
  },
  {
    src: '/projects/event-resource-system/resources.png',
    caption: 'One list of everyone you book, with their approval level.',
    background: '#ffffff',
  },
  {
    src: '/projects/event-resource-system/reports.png',
    caption: 'Live counts of applications, people and projects.',
    background: '#ffffff',
  },
  {
    src: '/projects/event-resource-system/contract.png',
    caption: 'A contract drafted from a template.',
  },
  {
    src: '/projects/event-resource-system/workflow.png',
    caption:
      'Part of one automation: an application is checked for duplicates.',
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

const card = 'rounded-xl border bg-card p-6';

// A full-width band with the home page's container, heading and accent bar.
// `bleed` goes below the container, edge to edge.
function Section({
  title,
  children,
  bleed,
}: {
  title: string;
  children: React.ReactNode;
  bleed?: React.ReactNode;
}) {
  return (
    <section className="w-full py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl space-y-10 px-5 sm:px-8">
        <div className="space-y-4">
          <SectionHeading>{title}</SectionHeading>
        </div>
        {children}
      </div>
      {bleed && <div className="mt-12">{bleed}</div>}
    </section>
  );
}

export default function EventResourceSystemPage() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="leading-relaxed">
        <PageHeader
          back={{ href: '/#projects', label: 'All projects' }}
          title="Event Resource System"
          details={
            project && [
              { label: 'Built with', value: <TechTags tags={project.tags} /> },
            ]
          }
        >
          <p className="flex w-fit flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-signal/60 bg-signal/10 px-4 py-3 font-medium">
            <span className="rounded-full bg-signal px-3 py-1 text-xs font-bold tracking-wider text-primary-foreground uppercase">
              Personal project
            </span>
            Tested as a pilot. Not yet used by a real company.
          </p>
          <p className="max-w-2xl text-lg text-muted-foreground md:text-xl/relaxed">
            Less admin for event companies: one place for your people,
            suppliers, bookings, contracts and payment tracking.
          </p>
        </PageHeader>

        <Section title="The Problem">
          <p className="max-w-2xl text-lg text-muted-foreground">
            Staffing an event means a lot of repeated work: collecting
            applications, checking who is free, agreeing rates, chasing signed
            contracts and keeping track of who still needs to be paid. When that
            lives in chats and separate spreadsheets, details get missed.
          </p>
        </Section>

        <Section title="What It Handles">
          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tasks.map(([title, text]) => (
              <div key={title} className={`${card} space-y-2`}>
                <dt className="text-lg font-bold">{title}</dt>
                <dd className="text-sm text-muted-foreground">{text}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="You Still Make the Decisions">
          <ol className="max-w-3xl space-y-3">
            {lifecycle.map(([step, decision]) => (
              <li key={step} className={`${card} grid gap-1 sm:grid-cols-2`}>
                <span>{step}</span>
                <span className="font-semibold">{decision}</span>
              </li>
            ))}
          </ol>
          <p className="max-w-2xl text-muted-foreground">
            The system moves no money, uses no paid AI and never deletes records
            on its own.
          </p>
        </Section>

        <Section
          title="A Look Inside"
          bleed={<ScreenshotCarousel shots={screenshots} />}
        >
          <p className="text-sm text-muted-foreground">
            Drag, swipe or use the arrows. Select the middle image to open it
            full size.
          </p>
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
              Every record gets a permanent ID, so names never get mixed up.
            </li>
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

        <Section title="What Your Company Would Need">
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

        <Section title="Could This Help Your Events?">
          <p className="max-w-2xl text-lg text-muted-foreground">
            Tell me how you handle bookings today and we can see what would fit.
          </p>
          <Link
            href="/#contact"
            className={cn(
              buttonVariants({
                size: 'lg',
                className: 'rounded-full px-6 font-semibold',
              }),
            )}
          >
            Contact me
          </Link>
        </Section>
        {next?.links.caseStudy && (
          <NextLink
            label="Next project"
            href={next.links.caseStudy}
            title={next.title}
          />
        )}
      </main>
      <Footer />
    </>
  );
}
