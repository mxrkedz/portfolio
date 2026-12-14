import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  deleteEvent,
  deletePhoto,
  setCover,
  updateEvent,
} from '@/app/admin/actions';
import { ActionForm } from '@/components/admin/ActionForm';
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
                <ActionForm
                  action={setCover.bind(null, event.slug, photo.pathname)}
                  success="Cover photo changed"
                  label="Make cover"
                  pendingLabel="Saving…"
                  variant="outline"
                />
              )}
              <ConfirmDelete
                label="Delete"
                title="Delete this photo?"
                success="Photo deleted"
                action={deletePhoto.bind(null, event.slug, photo.pathname)}
              />
            </div>
          </li>
        ))}
      </ul>

      <ActionForm
        action={updateEvent.bind(null, event.slug)}
        success="Details saved"
        label="Save details"
        pendingLabel="Saving…"
        size="lg"
        className="space-y-4 border-t pt-8"
      >
        <h2 className="text-2xl font-semibold">Details</h2>
        {/* Remounts after a save, so the fields take the new defaults. */}
        <EventFields
          key={[event.name, event.date, event.role, event.description].join()}
          event={event}
        />
      </ActionForm>

      <ConfirmDelete
        label="Delete event"
        title={`Delete ${event.name} and all its photos?`}
        success="Event deleted"
        action={deleteEvent.bind(null, event.slug)}
      />
    </>
  );
}
