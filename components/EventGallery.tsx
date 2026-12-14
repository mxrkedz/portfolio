'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Photo } from '@/lib/events';

export function EventGallery({
  photos,
  name,
}: {
  photos: Photo[];
  name: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const swipeStart = useRef<number | null>(null);
  const photo = photos[index];
  const step = (by: number) =>
    setIndex((i) => (i + by + photos.length) % photos.length);

  return (
    <>
      {/* Every tile is the same square, whatever the photo's shape. The viewer
          shows it whole. */}
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4">
        {photos.map((item, i) => (
          <li key={item.pathname}>
            <button
              type="button"
              onClick={() => {
                setIndex(i);
                setOpen(true);
                dialog.current?.showModal();
              }}
              className="group relative block aspect-square w-full cursor-zoom-in overflow-hidden rounded-lg border border-zinc-200 bg-zinc-200/60 dark:border-zinc-800 dark:bg-zinc-900"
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

      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        aria-label={`${name} photo viewer`}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') step(-1);
          if (event.key === 'ArrowRight') step(1);
        }}
        className="m-auto w-fit max-w-[95vw] rounded-lg bg-background p-3 text-foreground backdrop:bg-black/80"
      >
        {photo && (
          <Image
            key={photo.pathname}
            src={photo.url}
            alt={`${name}, photo ${index + 1}`}
            width={photo.width}
            height={photo.height}
            sizes="95vw"
            draggable={false}
            onPointerDown={(event) => {
              swipeStart.current = event.clientX;
            }}
            onPointerUp={(event) => {
              if (swipeStart.current === null) return;
              const moved = event.clientX - swipeStart.current;
              swipeStart.current = null;
              if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
            }}
            onPointerCancel={() => {
              swipeStart.current = null;
            }}
            className="mx-auto h-auto max-h-[calc(100dvh-8rem)] w-auto max-w-full touch-pan-y touch-pinch-zoom select-none rounded-md"
          />
        )}
        {/* Fetch the neighbours so stepping through doesn't wait. */}
        {open &&
          photos.length > 1 &&
          [1, -1].map((by) => {
            const next = photos[(index + by + photos.length) % photos.length];
            return (
              <Image
                key={by}
                src={next.url}
                alt=""
                width={next.width}
                height={next.height}
                sizes="95vw"
                loading="eager"
                className="hidden"
              />
            );
          })}
        {/* Equal side columns keep the counter centred, with Close apart. */}
        <div className="mt-3 grid grid-cols-[2.5rem_1fr_2.5rem] items-center gap-4">
          <div className="col-start-2 flex items-center justify-center gap-4">
            <Button variant="outline" size="icon" onClick={() => step(-1)}>
              <ChevronLeft />
              <span className="sr-only">Previous photo</span>
            </Button>
            <span aria-live="polite" className="text-sm">
              {index + 1} / {photos.length}
            </span>
            <Button variant="outline" size="icon" onClick={() => step(1)}>
              <ChevronRight />
              <span className="sr-only">Next photo</span>
            </Button>
          </div>
          <Button variant="ghost" size="icon" onClick={() => dialog.current?.close()}>
            <X />
            <span className="sr-only">Close</span>
          </Button>
        </div>
      </dialog>
    </>
  );
}
