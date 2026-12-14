import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { EventInfo } from '@/lib/events';

export function EventFields({ event }: { event?: EventInfo }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2">
        <Label htmlFor="name">Event name</Label>
        <Input id="name" name="name" defaultValue={event?.name} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="date">Date</Label>
        <Input
          id="date"
          name="date"
          type="date"
          defaultValue={event?.date}
          required
        />
      </div>
      <div className="space-y-2 sm:col-span-2">
        <Label htmlFor="role">Your role</Label>
        <Input id="role" name="role" defaultValue={event?.role} />
      </div>
      <div className="space-y-2 sm:col-span-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          name="description"
          defaultValue={event?.description}
        />
      </div>
    </div>
  );
}
