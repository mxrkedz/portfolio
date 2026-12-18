import { SectionHeading } from '@/components/SectionHeading';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { PortfolioEvent } from '@/lib/events';
import { formatDate } from '@/lib/format';

// Phones show the first PHONE_COUNT, wider screens the first WIDE_COUNT.
const PHONE_COUNT = 3;
const WIDE_COUNT = 6;

export function EventCard({
  event,
  delay,
  shape,
  sizes = '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw',
}: {
  event: PortfolioEvent;
  delay?: number;
  // Classes for a tile that isn't the usual 16:9.
  shape?: string;
  sizes?: string;
}) {
  return (
    <Link href={`/events/${event.slug}`} className="group block h-full">
      {/* The yellow frame is the tally light: this is the shot being taken. */}
      <div className="rounded-xl outline-2 outline-offset-4 outline-transparent transition-[outline-color] duration-200 group-hover:outline-signal">
        <Reveal
          delay={delay}
          className={cn(
            'wipe relative aspect-video overflow-hidden rounded-xl border bg-muted',
            shape
          )}
        >
          <Image
            src={event.coverPhoto!.url}
            alt=""
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
          />
        </Reveal>
      </div>
      <h3 className="mt-5 font-display text-2xl font-bold tracking-tight">
        {event.name}
      </h3>
      {/* The job on the left, the day on the right. */}
      <p className="mt-1.5 flex flex-wrap justify-between gap-x-4 text-sm">
        <span className="font-medium">{event.role}</span>
        {event.date && (
          <time dateTime={event.date} className="text-muted-foreground tabular-nums">
            {formatDate(event.date)}
          </time>
        )}
      </p>
    </Link>
  );
}

// How many of the first tiles are half-width on wide screens, so that the
// last row of three is never left with a gap: 5 events are 2 + 3, 4 are 2 + 2.
const halves = (count: number) => ({ 0: 0, 1: 4, 2: 2 })[count % 3]!;

// `phoneCount` hides the tiles after it on phones.
export function EventGrid({
  events,
  phoneCount = Infinity,
}: {
  events: PortfolioEvent[];
  phoneCount?: number;
}) {
  const wideTiles = events.length === 1 ? 1 : halves(events.length);
  const odd = events.length % 2 === 1;

  return (
    <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-6">
      {events.map((event, index) => {
        const wide = index < wideTiles;
        // Alone on its row between the two layouts.
        const rowOnTablet = odd && index === 0;
        return (
          <li
            key={event.slug}
            className={cn(
              index >= phoneCount && 'hidden md:block',
              // Two columns: with an odd number, the first one takes the row.
              rowOnTablet && 'md:col-span-2',
              events.length === 1 ? 'lg:col-span-6' : wide ? 'lg:col-span-3' : 'lg:col-span-2'
            )}
          >
            <EventCard
              event={event}
              shape={cn(
                rowOnTablet && 'md:max-lg:aspect-[21/9]',
                wide && 'lg:aspect-[2/1]'
              )}
              sizes={
                wide || rowOnTablet
                  ? '(min-width: 1024px) 50vw, 100vw'
                  : undefined
              }
              delay={(index % 3) * 90}
            />
          </li>
        );
      })}
    </ul>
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
      <EventGrid events={events.slice(0, WIDE_COUNT)} phoneCount={PHONE_COUNT} />
      {events.length > PHONE_COUNT && (
        <div
          className={
            events.length > WIDE_COUNT
              ? 'mt-12 flex justify-center'
              : 'mt-12 flex justify-center md:hidden'
          }
        >
          <Link
            href="/events"
            className={cn(buttonVariants({ size: 'lg', className: 'rounded-full px-6 font-semibold' }))}
          >
            View all events
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </section>
  );
}
