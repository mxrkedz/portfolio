import { del, list, put } from '@vercel/blob';
import { unstable_cache } from 'next/cache';

export const EVENTS_TAG = 'events';

export type EventInfo = {
  name: string;
  date: string;
  role: string;
  description: string;
  cover?: string;
};

export type Photo = {
  url: string;
  pathname: string;
  width: number;
  height: number;
};

export type PortfolioEvent = EventInfo & {
  slug: string;
  photos: Photo[];
  coverPhoto?: Photo;
};

// Blob is the database:
//   events/<slug>/info-<random>.json
//   events/<slug>/photos/<time>-<width>x<height>-<random>.jpg
async function listAll(prefix: string) {
  const blobs = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix, cursor, limit: 1000 });
    blobs.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return blobs;
}

type Blob = Awaited<ReturnType<typeof listAll>>[number];

const newest = (blobs: Blob[]) =>
  [...blobs].sort((a, b) => +new Date(b.uploadedAt) - +new Date(a.uploadedAt))[0];

async function fetchInfo(blob: Blob): Promise<EventInfo> {
  const response = await fetch(blob.url);
  if (!response.ok) throw new Error(`Could not read ${blob.pathname}`);
  return response.json();
}

const isInfo = (pathname: string) => /\/info[^/]*\.json$/.test(pathname);

async function loadEvents(): Promise<PortfolioEvent[]> {
  const folders = new Map<string, Blob[]>();
  for (const blob of await listAll('events/')) {
    const slug = blob.pathname.split('/')[1];
    folders.set(slug, [...(folders.get(slug) ?? []), blob]);
  }

  const events = await Promise.all(
    [...folders].map(async ([slug, blobs]) => {
      const infoBlob = newest(blobs.filter((b) => isInfo(b.pathname)));
      if (!infoBlob) return null;
      const info = await fetchInfo(infoBlob);
      const photos = blobs
        .flatMap((b) => {
          const size = b.pathname.match(/\/photos\/\d+-(\d+)x(\d+)[^/]*\.jpg$/);
          return size
            ? [
                {
                  url: b.url,
                  pathname: b.pathname,
                  width: Number(size[1]),
                  height: Number(size[2]),
                },
              ]
            : [];
        })
        .sort((a, b) => a.pathname.localeCompare(b.pathname));
      const coverPhoto =
        photos.find((p) => p.pathname === info.cover) ?? photos[0];
      return { ...info, slug, photos, coverPhoto };
    })
  );

  return events
    .filter((event) => event !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
}

// list() counts against a small monthly quota, so only re-read after a change.
const cachedEvents = unstable_cache(loadEvents, [EVENTS_TAG], {
  tags: [EVENTS_TAG],
});

export async function getEvents() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    if (process.env.NODE_ENV !== 'development') return [];
    return (await import('@/lib/mock-events')).mockEvents;
  }
  return cachedEvents();
}

export async function getEvent(slug: string) {
  return (await getEvents()).find((event) => event.slug === slug);
}

export async function readInfo(slug: string) {
  const blob = newest(await listAll(`events/${slug}/info`));
  return blob ? fetchInfo(blob) : null;
}

// A new file per edit, so a CDN-cached older copy is never read back.
export async function writeInfo(slug: string, info: EventInfo) {
  const previous = await listAll(`events/${slug}/info`);
  await put(`events/${slug}/info.json`, JSON.stringify(info), {
    access: 'public',
    addRandomSuffix: true,
    contentType: 'application/json',
  });
  if (previous.length) await del(previous.map((b) => b.url));
}

export async function removeEvent(slug: string) {
  const blobs = await listAll(`events/${slug}/`);
  if (blobs.length) await del(blobs.map((b) => b.url));
}
