'use client';

import { useCallback, useRef, useState } from 'react';
import Image from 'next/image';
import { ImageViewer } from '@/components/ImageViewer';
import type { Photo } from '@/lib/events';

export function EventGallery({
  photos,
  name,
}: {
  photos: Photo[];
  name: string;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);
  const thumb = useCallback((i: number) => tiles.current[i], []);

  return (
    <>
      {/* Every tile is the same square, whatever the photo's shape. The viewer
          shows it whole. */}
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4">
        {photos.map((item, i) => (
          <li key={item.pathname}>
            <button
              ref={(el) => {
                tiles.current[i] = el;
              }}
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block aspect-square w-full cursor-zoom-in overflow-hidden rounded-xl border bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <Image
                src={item.url}
                alt={`${name}, photo ${i + 1}`}
                fill
                sizes="(min-width: 640px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      <ImageViewer
        label={`${name} photo viewer`}
        images={photos.map((photo, i) => ({
          src: photo.url,
          width: photo.width,
          height: photo.height,
          alt: `${name}, photo ${i + 1}`,
        }))}
        index={index}
        onChange={setIndex}
        onClose={() => setIndex(null)}
        thumb={thumb}
      />
    </>
  );
}
