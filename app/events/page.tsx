import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { EventCard } from '@/components/Events';
import { Footer } from '@/components/layouts/Footer';
import Navbar from '@/components/layouts/Navbar';
import { getEvents } from '@/lib/events';

export const metadata: Metadata = {
  title: 'Events - John Mark Pabelico',
  description: "Production events I've worked on as a freelancer.",
};

export default async function EventsPage() {
  const events = (await getEvents()).filter((event) => event.photos.length);

  return (
    <>
      <Navbar showEvents={events.length > 0} />
      <main id="main" tabIndex={-1} className="alternate min-h-[70vh]">
        <div className="relative w-full overflow-hidden border-b border-zinc-200 py-16 md:py-24 dark:border-zinc-800">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          <div className="container relative mx-auto space-y-6 px-6 lg:px-8">
            <Link
              href="/#events"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-zinc-700 transition-colors hover:text-cyan-700 dark:text-zinc-300 dark:hover:text-cyan-400"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to home
            </Link>
            <h1 className="w-fit bg-gradient-to-r from-cyan-600 to-emerald-600 bg-clip-text text-4xl font-bold tracking-tighter text-transparent sm:text-5xl xl:text-6xl dark:from-cyan-400 dark:to-emerald-400">
              Events
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Production events I&apos;ve worked on as a freelancer.
            </p>
          </div>
        </div>
        <section className="w-full border-b border-zinc-200 py-16 md:py-24 dark:border-zinc-800">
          <div className="container mx-auto px-6 lg:px-8">
            {events.length ? (
              <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {events.map((event) => (
                  <li key={event.slug}>
                    <EventCard event={event} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">No events yet.</p>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
