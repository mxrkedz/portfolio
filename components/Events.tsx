import { SectionHeading } from '@/components/SectionHeading';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { PortfolioEvent } from '@/lib/events';
import { formatDate } from '@/lib/format';

// Phones show the first PHONE_COUNT, wider screens the first WIDE_COUNT.
const PHONE_COUNT = 3;
const WIDE_COUNT = 6;

export function EventCard({ event }: { event: PortfolioEvent }) {
  return (
    <Link href={`/events/${event.slug}`} className="group block h-full">
      <div className="relative aspect-video overflow-hidden rounded-xl border">
        <Image
          src={event.coverPhoto!.url}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <h3 className="mt-4 font-display text-2xl font-bold tracking-tight decoration-signal decoration-4 underline-offset-8 group-hover:underline">
        {event.name}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {[formatDate(event.date), event.role].filter(Boolean).join(' · ')}
      </p>
    </Link>
  );
}

export function Events({ events }: { events: PortfolioEvent[] }) {
  if (!events.length) return null;

  return (
    <section
      id="events"
      className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
        <div className="mb-10 space-y-3">
          <SectionHeading>Events</SectionHeading>
          <p className="max-w-2xl text-lg text-muted-foreground">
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
            <Link href="/events" className={cn(buttonVariants({ size: 'lg', className: 'rounded-full px-6 font-semibold' }))}>
              View all events
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
    </section>
  );
}
