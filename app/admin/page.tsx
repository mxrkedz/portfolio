import Link from 'next/link';
import { createEvent, logout } from '@/app/admin/actions';
import { ActionForm } from '@/components/admin/ActionForm';
import { EventFields } from '@/components/admin/EventFields';
import { Button } from '@/components/ui/button';
import { requireAdmin } from '@/lib/auth';
import { getEvents } from '@/lib/events';

export default async function AdminPage() {
  await requireAdmin();
  const events = await getEvents();

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Events</h1>
        <form action={logout}>
          <Button type="submit" variant="outline">
            Sign out
          </Button>
        </form>
      </div>

      {!process.env.BLOB_READ_WRITE_TOKEN && (
        <p role="alert" className="text-destructive">
          Photo storage is not connected. Set BLOB_READ_WRITE_TOKEN first.
        </p>
      )}

      {events.length > 0 && (
        <ul className="divide-y border-y">
          {events.map((event) => (
            <li key={event.slug}>
              <Link
                href={`/admin/${event.slug}`}
                className="flex justify-between gap-4 py-4 text-lg hover:underline"
              >
                <span className="font-semibold">{event.name}</span>
                <span className="text-muted-foreground">
                  {event.photos.length} photos
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <ActionForm
        action={createEvent}
        success="Event created"
        label="Create event"
        pendingLabel="Creating…"
        resetOnSuccess
        size="lg"
        className="space-y-4"
      >
        <h2 className="text-2xl font-semibold">New event</h2>
        <EventFields />
      </ActionForm>
    </>
  );
}
