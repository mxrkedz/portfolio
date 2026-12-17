import type { Metadata } from 'next';
import { EventCard } from '@/components/Events';
import { Footer } from '@/components/layouts/Footer';
import Navbar from '@/components/layouts/Navbar';
import { PageHeader } from '@/components/PageHeader';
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
      <main id="main" tabIndex={-1} className="min-h-[70vh]">
        <PageHeader back={{ href: '/#events', label: 'Back to home' }} title="Events">
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Production events I&apos;ve worked on as a freelancer.
          </p>
        </PageHeader>
        <section className="mx-auto w-full max-w-6xl py-16 md:py-20">
          <div className="px-5 sm:px-8">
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
