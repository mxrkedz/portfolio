import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { EventGallery } from '@/components/EventGallery';
import { Footer } from '@/components/layouts/Footer';
import Navbar from '@/components/layouts/Navbar';
import { getEvent } from '@/lib/events';
import { formatDate } from '@/lib/format';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const event = await getEvent((await params).slug);
  if (!event) return {};
  return {
    title: `${event.name} - John Mark Pabelico`,
    description: event.description || `Photos from ${event.name}.`,
    // Only when there is a cover, so the site-wide preview image stays otherwise.
    ...(event.coverPhoto && {
      openGraph: {
        // Setting openGraph replaces the root one, so repeat these two.
        type: 'website',
        siteName: 'John Mark Pabelico',
        images: [event.coverPhoto.url],
      },
    }),
  };
}

export default async function EventPage({ params }: Props) {
  const event = await getEvent((await params).slug);
  if (!event) notFound();

  return (
    <>
      <Navbar showEvents />
      <main id="main" tabIndex={-1} className="mx-auto min-h-[70vh] container space-y-10 px-6 py-16 lg:px-8">
        <div className="space-y-4">
          <Link
            href="/#events"
            className="inline-block font-semibold underline underline-offset-4"
          >
            All events
          </Link>
          <h1 className="text-4xl font-bold sm:text-5xl">{event.name}</h1>
          <p className="text-lg text-muted-foreground">
            {[formatDate(event.date), event.role].filter(Boolean).join(' · ')}
          </p>
          {event.description && (
            <p className="max-w-2xl whitespace-pre-line text-lg leading-relaxed">
              {event.description}
            </p>
          )}
        </div>
        {event.photos.length ? (
          <EventGallery photos={event.photos} name={event.name} />
        ) : (
          <p className="text-muted-foreground">No photos yet.</p>
        )}
      </main>
      <Footer />
    </>
  );
}
