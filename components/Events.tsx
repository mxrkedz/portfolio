import { SectionHeading } from '@/components/SectionHeading';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import type { PortfolioEvent } from '@/lib/events';
import { formatDate } from '@/lib/format';

// Phones show the first PHONE_COUNT, wider screens the first WIDE_COUNT.
const PHONE_COUNT = 3;
const WIDE_COUNT = 6;

export function EventCard({ event }: { event: PortfolioEvent }) {
  return (
    <Link
      href={`/events/${event.slug}`}
      className="group block h-full overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-900/30 transition-colors hover:border-zinc-300 dark:hover:border-zinc-700"
    >
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={event.coverPhoto!.url}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="space-y-2 p-6">
        <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
          {event.name}
        </h3>
        <p className="text-sm text-muted-foreground">
          {[formatDate(event.date), event.role].filter(Boolean).join(' · ')}
        </p>
      </div>
    </Link>
  );
}

export function Events({ events }: { events: PortfolioEvent[] }) {
  if (!events.length) return null;

  return (
    <section
      id="events"
      className="w-full bg-white dark:bg-zinc-950 py-16 md:py-24 border-b border-zinc-200 dark:border-zinc-800"
    >
      <div className="container mx-auto px-6 lg:px-8">
        <div className="mb-16 space-y-4">
          <SectionHeading>Events</SectionHeading>
          <p className="max-w-2xl text-muted-foreground text-lg">
            Production events I&apos;ve worked on as a freelancer.
          </p>
        </div>
        <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, WIDE_COUNT).map((event, index) => (
            <li key={event.slug} className={index >= PHONE_COUNT ? 'hidden md:block' : undefined}>
              <EventCard event={event} />
            </li>
          ))}
        </ul>
        {events.length > PHONE_COUNT && (
          <div
            className={
              events.length > WIDE_COUNT
                ? 'mt-12 flex justify-center'
                : 'mt-12 flex justify-center md:hidden'
            }
          >
            <Link href="/events" className={buttonVariants({ size: 'lg' })}>
              View all events
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
