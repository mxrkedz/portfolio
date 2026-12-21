import { SectionHeading } from '@/components/SectionHeading';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Footer } from '@/components/layouts/Footer';
import Navbar from '@/components/layouts/Navbar';
import { NextLink } from '@/components/NextLink';
import { PageHeader } from '@/components/PageHeader';
import { ScreenshotGrid, type Screenshot } from '@/components/ScreenshotGrid';
import { TechTags } from '@/components/TechTags';
import { buttonVariants } from '@/components/ui/button';
import { nextProject, projects } from '@/lib/projects';
import { cn } from '@/lib/utils';

const href = '/projects/event-resource-system';
const project = projects.find((p) => p.links.caseStudy === href);
const next = nextProject(href);
// The simulation is a separate static site (simulation/ in the system's repo), deployed on Vercel.
const simulation = 'https://event-resource-simulation.vercel.app';

const description =
  'A case study: applications, bookings, contracts and payment tracking for event staffing, built on Google Workspace and n8n.';

export const metadata: Metadata = {
  title: 'Event Resource System - John Mark Pabelico',
  description,
};

// Images are in public/projects/event-resource-system/. Each sits in a frame
// filled with its own edge colour, like the Dragon AI case study's panels.
// `wide` spans both columns at its natural shape.
const img = (name: string) => `/projects/event-resource-system/${name}.png`;
const screenshots: Screenshot[] = [
  {
    src: img('freelancer-form'),
    width: 690,
    height: 736,
    background: '#eeedfc',
    alt: 'The first page of a Google Form titled Freelancer Application: a privacy notice and a consent tick box.',
    caption: 'Every form opens with a privacy notice and consent.',
  },
  {
    src: img('contract'),
    width: 780,
    height: 762,
    background: '#ffffff',
    alt: 'A services agreement filled in from a template, with the event, fees and payment terms.',
    caption: 'A contract drafted from a template.',
  },
  {
    src: img('reports-tab'),
    width: 700,
    height: 632,
    background: '#ffffff',
    alt: 'A Reports tab in Google Sheets with counts of applications, people by classification and projects by status.',
    caption: 'Live counts and totals, with no personal data.',
  },
  {
    src: img('rate-step'),
    width: 862,
    height: 539,
    background: '#aaabad',
    alt: 'A pop-up form over the spreadsheet titled Add rate step, with fields for the booking, step, daily rate and notes.',
    caption: 'A pop-up form records each rate step, so staff never type IDs.',
  },
  {
    src: img('shortlist'),
    width: 862,
    height: 262,
    background: '#f9fafe',
    alt: 'A Shortlisted Candidates tab: each row links a position, project and person by ID, with a match score, an explanation and an availability check.',
    caption: 'Matching is rule-based and explained; a manager makes the pick.',
    wide: true,
  },
  {
    src: img('intake-workflow'),
    width: 1082,
    height: 294,
    background: '#171717',
    alt: 'An n8n workflow for freelancer intake, laid out in four coloured stages: start and read, find what is new, process one at a time, and HR digest.',
    caption: 'Every workflow follows the same layout, in coloured stages.',
    wide: true,
  },
  {
    src: img('failure-alerts'),
    width: 1280,
    height: 759,
    background: '#171717',
    alt: 'The n8n failure alerts workflow in four stages: catch the error, build the alert, hourly limit and email.',
    caption: 'One error workflow covers every scheduled workflow.',
    wide: true,
  },
  {
    src: img('weekly-report'),
    width: 648,
    height: 1310,
    background: '#161826',
    alt: 'A dark weekly summary email with counts for recruitment, projects, bookings and finance, and a list of IDs that need attention.',
    caption: 'A weekly summary by email: counts and IDs only.',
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
    'Contracts are drafted from your template and sent once approved. People sign by returning the PDF by email or by accepting online through a one-time link; signed copies are filed, and unsigned ones followed up.',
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

// What the simulation takes from the real system, and what it only imitates.
const simulationFacts = [
  [
    'Taken from the real system',
    'Tab and column names, dropdown values, workflow and node names, schedules, email wording, match scores (the real ranking code, run on invented profiles) and the rules that undo a wrong change.',
  ],
  [
    'Mock-up',
    'The screens, the timing (a scheduled run takes two seconds instead of up to 15 minutes), the shortened workflow diagrams, and every name and amount.',
  ],
];

const card = 'rounded-xl border bg-card p-6';

// A full-width band with the home page's container, heading and accent bar.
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

function SimulationButton({ label = 'Try the simulation' }: { label?: string }) {
  return (
    <a
      href={simulation}
      target="_blank"
      rel="noreferrer"
      className={cn(
        buttonVariants({ size: 'lg', className: 'rounded-full px-6 font-semibold' }),
      )}
    >
      {label}
      <ArrowUpRight className="size-4" aria-hidden />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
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
          <div className="space-y-3">
            <SimulationButton />
            <p className="text-sm text-muted-foreground">
              An interactive simulation of the system I built, with invented
              data.
            </p>
          </div>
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
          {/* A numbered line: these do happen in this order. */}
          <div className="max-w-3xl">
            <p
              aria-hidden
              className="hidden grid-cols-2 gap-x-8 pb-5 pl-12 text-sm text-muted-foreground sm:grid"
            >
              <span>What happens</span>
              <span>Who decides</span>
            </p>
            <ol>
              {lifecycle.map(([step, decision], i) => (
                <li
                  key={step}
                  className="relative grid gap-x-8 gap-y-0.5 pb-8 pl-12 last:pb-0 sm:grid-cols-2"
                >
                  {i < lifecycle.length - 1 && (
                    <span aria-hidden className="absolute top-8 bottom-0 left-[0.9375rem] w-px bg-border" />
                  )}
                  <span
                    aria-hidden
                    className="absolute top-0 left-0 flex size-8 items-center justify-center rounded-full border bg-card text-sm font-semibold tabular-nums"
                  >
                    {i + 1}
                  </span>
                  <span className="pt-1">{step}</span>
                  <span className="font-semibold sm:pt-1">{decision}</span>
                </li>
              ))}
            </ol>
          </div>
          <p className="max-w-2xl text-muted-foreground">
            The system moves no money, uses no paid AI and never deletes records
            on its own. In the simulation you play each of these people in turn.
          </p>
        </Section>

        <Section title="Try the Simulation">
          <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-center">
            <div className="space-y-6">
              <p className="max-w-2xl text-lg text-muted-foreground">
                Follow one freelancer from application to payment in seven
                steps, in about five minutes. A mock browser holds the
                database, three forms, an inbox and the workflow runs; you
                submit forms, pick values in cells and watch the scheduled
                workflows answer. At the contract you choose how the
                freelancer signs: a PDF returned by email, or an online
                acceptance form.
              </p>
              <dl className="space-y-4">
                {simulationFacts.map(([title, text]) => (
                  <div key={title} className="space-y-1">
                    <dt className="font-bold">{title}</dt>
                    <dd className="text-sm text-muted-foreground">{text}</dd>
                  </div>
                ))}
              </dl>
              <SimulationButton label="Open the simulation" />
            </div>
            <a
              href={simulation}
              target="_blank"
              rel="noreferrer"
              className="block overflow-hidden rounded-xl border bg-[#cfd5de] transition-opacity hover:opacity-90"
            >
              <Image
                src="/projects/event-resource-system/simulation.png"
                width={1200}
                height={630}
                sizes="(min-width: 768px) 560px, 100vw"
                alt="The simulation: a spreadsheet of ranked candidate matches beside a dark guide panel that leads through seven steps."
              />
              <span className="sr-only">Open the simulation (opens in a new tab)</span>
            </a>
          </div>
        </Section>

        <Section title="A Look Inside">
          <p className="max-w-2xl text-lg text-muted-foreground">
            Sample data only. Select a screenshot to see it larger.
          </p>
          <ScreenshotGrid shots={screenshots} label="Event Resource System screenshots" />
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
            <li>
              Every scheduled run stamps its time on a Workflow Status tab, and
              any failure emails the admin.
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
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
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
            <a
              href={simulation}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold underline-offset-4 hover:underline"
            >
              Or try the simulation first
              <ArrowUpRight className="size-4" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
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
