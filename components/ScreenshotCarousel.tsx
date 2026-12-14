'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type Screenshot = { src: string; caption: string };

// Native scroll-snap does the sliding and swiping; the buttons only scroll it.
export function ScreenshotCarousel({ shots }: { shots: Screenshot[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  const go = (to: number) => {
    const el = track.current;
    el?.scrollTo({
      left: ((to + shots.length) % shots.length) * el.clientWidth,
    });
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Screenshots"
      className="mx-auto max-w-3xl space-y-4"
    >
      <ul
        ref={track}
        tabIndex={0}
        onScroll={({ currentTarget: el }) =>
          setIndex(Math.round(el.scrollLeft / el.clientWidth))
        }
        className="flex snap-x snap-mandatory overflow-x-auto rounded-lg border border-zinc-200 bg-white [scrollbar-width:none] motion-safe:scroll-smooth dark:border-zinc-800 dark:bg-zinc-900"
      >
        {shots.map((shot, i) => (
          <li
            key={shot.src}
            // Keeps Tab from jumping to a slide that is off screen.
            inert={i !== index}
            className="w-full shrink-0 snap-center"
          >
            <figure>
              {/* One frame for every shape, so nothing jumps between slides. */}
              <a
                href={shot.src}
                target="_blank"
                className="relative m-4 block aspect-[4/3] md:aspect-[16/10]"
              >
                <Image
                  src={shot.src}
                  alt={shot.caption}
                  fill
                  sizes="(min-width: 768px) 768px, 100vw"
                  className="object-contain"
                />
              </a>
              <figcaption className="border-t border-zinc-200 px-4 py-3 text-center text-sm text-muted-foreground dark:border-zinc-800">
                {shot.caption} Sample data only.
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-center gap-4">
        <Button variant="outline" size="icon" onClick={() => go(index - 1)}>
          <ChevronLeft />
          <span className="sr-only">Previous screenshot</span>
        </Button>
        <span aria-live="polite" className="text-sm tabular-nums">
          {index + 1} / {shots.length}
        </span>
        <Button variant="outline" size="icon" onClick={() => go(index + 1)}>
          <ChevronRight />
          <span className="sr-only">Next screenshot</span>
        </Button>
      </div>
    </div>
  );
}
