'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Photo } from '@/lib/events';

export function EventGallery({ photos, name }: { photos: Photo[]; name: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  const step = (by: number) =>
    setIndex((i) => (i + by + photos.length) % photos.length);

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {photos.map((item, i) => (
          <li key={item.pathname}>
            <button
              type="button"
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
              className="relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-sm border"
            >
              <Image
                src={item.url}
                alt={`${name}, photo ${i + 1}`}
                fill
                sizes="(min-width: 1024px) 352px, 50vw"
                className="object-cover"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={`${name} photo viewer`}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') step(-1);
          if (event.key === 'ArrowRight') step(1);
        }}
        className="m-auto w-fit max-w-[95vw] bg-background p-3 text-foreground backdrop:bg-black/80"
      >
        {photo && (
          <Image
            key={photo.pathname}
            src={photo.url}
            alt={`${name}, photo ${index + 1}`}
            width={photo.width}
            height={photo.height}
            sizes="95vw"
            className="h-auto max-h-[80vh] w-auto max-w-full"
          />
        )}
        <div className="mt-3 flex items-center justify-between gap-4">
          <Button variant="outline" size="icon" onClick={() => step(-1)}>
            <ChevronLeft />
            <span className="sr-only">Previous photo</span>
          </Button>
          <span className="text-sm">
            {index + 1} / {photos.length}
          </span>
          <Button variant="outline" size="icon" onClick={() => step(1)}>
            <ChevronRight />
            <span className="sr-only">Next photo</span>
          </Button>
          <Button variant="ghost" size="icon" onClick={() => dialog.current?.close()}>
            <X />
            <span className="sr-only">Close</span>
          </Button>
        </div>
      </dialog>
    </>
  );
}
