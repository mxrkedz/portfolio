import Image from 'next/image';
import Link from 'next/link';
import type { PortfolioEvent } from '@/lib/events';
import { formatDate } from '@/lib/format';

export function Events({ events }: { events: PortfolioEvent[] }) {
  if (!events.length) return null;

  return (
    <section
      id="events"
      className="w-full bg-white dark:bg-zinc-950 py-24 border-b border-zinc-200 dark:border-zinc-800"
    >
      <div className="container mx-auto px-6 lg:px-8">
        <div className="mb-16 space-y-4">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
            Events
          </h2>
          <div className="h-1 w-20 rounded bg-black dark:bg-gradient-to-r dark:from-cyan-400 dark:to-emerald-400"></div>
          <p className="max-w-2xl text-muted-foreground text-lg">
            Production events I&apos;ve worked on as a freelancer.
          </p>
        </div>
        <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <li key={event.slug}>
              <Link
                href={`/events/${event.slug}`}
                className="group block h-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-900/30 transition-colors hover:border-zinc-300 dark:hover:border-zinc-700"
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
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
