import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  deleteEvent,
  deletePhoto,
  setCover,
  updateEvent,
} from '@/app/admin/actions';
import { ConfirmDelete } from '@/components/admin/ConfirmDelete';
import { EventFields } from '@/components/admin/EventFields';
import { PhotoUploader } from '@/components/admin/PhotoUploader';
import { Button } from '@/components/ui/button';
import { requireAdmin } from '@/lib/auth';
import { getEvent } from '@/lib/events';

export default async function AdminEventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await requireAdmin();
  const event = await getEvent((await params).slug);
  if (!event) notFound();

  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h1 className="text-3xl font-bold">{event.name}</h1>
        <div className="flex gap-4 underline underline-offset-4">
          <Link href="/admin">All events</Link>
          <Link href={`/events/${event.slug}`}>View page</Link>
        </div>
      </div>

      <PhotoUploader slug={event.slug} />

      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {event.photos.map((photo, index) => (
          <li key={photo.pathname} className="space-y-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm border">
              <Image
                src={photo.url}
                alt={`Photo ${index + 1}`}
                fill
                sizes="(min-width: 640px) 280px, 50vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {photo.pathname === event.coverPhoto?.pathname ? (
                <Button variant="secondary" disabled>
                  Cover
                </Button>
              ) : (
                <form action={setCover.bind(null, event.slug, photo.pathname)}>
                  <Button type="submit" variant="outline">
                    Make cover
                  </Button>
                </form>
              )}
              <ConfirmDelete
                label="Delete"
                title="Delete this photo?"
                action={deletePhoto.bind(null, event.slug, photo.pathname)}
              />
            </div>
          </li>
        ))}
      </ul>

      <form
        action={updateEvent.bind(null, event.slug)}
        className="space-y-4 border-t pt-8"
      >
        <h2 className="text-2xl font-semibold">Details</h2>
        <EventFields event={event} />
        <Button type="submit" size="lg">
          Save details
        </Button>
      </form>

      <ConfirmDelete
        label="Delete event"
        title={`Delete ${event.name} and all its photos?`}
        action={deleteEvent.bind(null, event.slug)}
      />
    </>
  );
}
