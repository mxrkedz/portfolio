import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { EventGallery } from '@/components/EventGallery';
import { Footer } from '@/components/layouts/Footer';
import Navbar from '@/components/layouts/Navbar';
import { NextLink } from '@/components/NextLink';
import { PageHeader } from '@/components/PageHeader';
import { SectionHeading } from '@/components/SectionHeading';
import { getEvent, getEvents } from '@/lib/events';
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
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) notFound();

  // Same list and order as the events page; wraps round to the first.
  const listed = (await getEvents()).filter((e) => e.photos.length || e.slug === slug);
  const next =
    listed.length > 1
      ? listed[(listed.findIndex((e) => e.slug === slug) + 1) % listed.length]
      : undefined;

  return (
    <>
      <Navbar showEvents />
      <main id="main" tabIndex={-1} className="min-h-[70vh]">
        <PageHeader
          back={{ href: '/#events', label: 'All events' }}
          title={event.name}
          details={[
            { label: 'Role', value: event.role },
            { label: 'Date', value: event.date && formatDate(event.date) },
          ].filter((d) => d.value)}
        >
          {event.description && (
            <p className="max-w-2xl whitespace-pre-line text-lg leading-relaxed text-muted-foreground">
              {event.description}
            </p>
          )}
        </PageHeader>
        <section className="mx-auto w-full max-w-6xl py-16 md:py-20">
          <div className="space-y-10 px-5 sm:px-8">
            <div className="space-y-4">
              <SectionHeading>Photos</SectionHeading>
            </div>
            {event.photos.length ? (
              <EventGallery photos={event.photos} name={event.name} />
            ) : (
              <p className="text-muted-foreground">No photos yet.</p>
            )}
          </div>
        </section>
        {next && <NextLink label="Next event" href={`/events/${next.slug}`} title={next.name} />}
      </main>
      <Footer />
    </>
  );
}
