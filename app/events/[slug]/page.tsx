import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { EventGallery } from '@/components/EventGallery';
import { Footer } from '@/components/layouts/Footer';
import Navbar from '@/components/layouts/Navbar';
import { SectionHeading } from '@/components/SectionHeading';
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
      <main id="main" tabIndex={-1} className="alternate min-h-[70vh]">
        <div className="relative w-full overflow-hidden border-b border-zinc-200 py-16 md:py-24 dark:border-zinc-800">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          <div className="container relative mx-auto space-y-6 px-6 lg:px-8">
            <Link
              href="/#events"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-zinc-700 transition-colors hover:text-cyan-700 dark:text-zinc-300 dark:hover:text-cyan-400"
            >
              <ArrowLeft className="h-4 w-4" />
              All events
            </Link>
            <ul className="flex flex-wrap gap-2">
              {[event.role, formatDate(event.date)].filter(Boolean).map((fact) => (
                <li
                  key={fact}
                  className="rounded-full border border-zinc-300 bg-white px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-300"
                >
                  {fact}
                </li>
              ))}
            </ul>
            <h1 className="w-fit bg-gradient-to-r from-cyan-600 to-emerald-600 bg-clip-text text-4xl font-bold tracking-tighter text-transparent sm:text-5xl xl:text-6xl dark:from-cyan-400 dark:to-emerald-400">
              {event.name}
            </h1>
            {event.description && (
              <p className="max-w-2xl whitespace-pre-line text-lg leading-relaxed text-muted-foreground">
                {event.description}
              </p>
            )}
          </div>
        </div>
        <section className="w-full border-b border-zinc-200 py-16 md:py-24 dark:border-zinc-800">
          <div className="container mx-auto space-y-12 px-6 lg:px-8">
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
      </main>
      <Footer />
    </>
  );
}
