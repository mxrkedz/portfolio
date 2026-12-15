import type { MetadataRoute } from 'next';
import { getEvents } from '@/lib/events';
import { siteUrl } from '@/lib/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const events = (await getEvents()).filter((event) => event.photos.length);
  return [
    { url: siteUrl },
    { url: `${siteUrl}/projects/event-resource-system` },
    ...(events.length ? [{ url: `${siteUrl}/events` }] : []),
    ...events.map((event) => ({ url: `${siteUrl}/events/${event.slug}` })),
  ];
}
