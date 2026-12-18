'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ImageViewer } from '@/components/ImageViewer';
import { cn } from '@/lib/utils';

export type Shot = { src: string; width: number; height: number; alt: string };

// The two labels under each pair: [name, what it is]. A case study can pass
// its own; the default is the Dragon AI wording.
export type Sides = readonly [readonly [string, string], readonly [string, string]];

const defaultSides: Sides = [
  ['Before', 'dragonai.ph'],
  ['After', 'redesign concept'],
];

const frame = 'overflow-hidden rounded-xl border bg-[#09090b]';

function Caption({ side }: { side: Sides[number] }) {
  return (
    <figcaption className="text-sm text-muted-foreground">
      <span className="font-semibold text-foreground">{side[0]}</span> {side[1]}
    </figcaption>
  );
}

// Before and after, side by side, for each first screen. Every picture opens
// in the viewer, where stepping from one to the next flips between the two.
export function FirstScreens({
  groups,
  label,
  sides = defaultSides,
}: {
  groups: { title: string; narrow?: boolean; before: Shot; after: Shot }[];
  label: string;
  sides?: Sides;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const frames = useRef<(HTMLButtonElement | null)[]>([]);
  const thumb = useCallback((i: number) => frames.current[i], []);

  const shots = groups.flatMap(({ title, before, after }) =>
    [before, after].map((shot, i) => ({
      ...shot,
      caption: `${sides[i][0]}: ${sides[i][1]}. ${title}.`,
    }))
  );

  return (
    <div className="space-y-12">
      {groups.map(({ title, narrow, before, after }, g) => (
        <div key={title} className="space-y-4">
          <h3 className="text-lg font-bold">{title}</h3>
          <div
            className={cn(
              'grid gap-4 sm:gap-6',
              // Phone screenshots are narrow enough to pair up on a phone.
              narrow ? 'mx-auto max-w-2xl grid-cols-2' : 'md:grid-cols-2'
            )}
          >
            {[before, after].map((shot, i) => (
              <figure key={shot.src} className="space-y-3">
                <button
                  ref={(el) => {
                    frames.current[g * 2 + i] = el;
                  }}
                  type="button"
                  onClick={() => setIndex(g * 2 + i)}
                  className={cn(
                    frame,
                    'group block w-full cursor-zoom-in transition-colors hover:border-foreground/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none'
                  )}
                >
                  <Image
                    src={shot.src}
                    width={shot.width}
                    height={shot.height}
                    alt={shot.alt}
                    sizes={narrow ? '(min-width: 768px) 320px, 50vw' : '(min-width: 768px) 560px, 100vw'}
                    className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
                  />
                </button>
                <Caption side={sides[i]} />
              </figure>
            ))}
          </div>
        </div>
      ))}

      <ImageViewer
        label={label}
        images={shots}
        index={index}
        onChange={setIndex}
        onClose={() => setIndex(null)}
        thumb={thumb}
      />
    </div>
  );
}

// How far the page scrolls while the two screenshots are held in place.
const TRAVEL = 'md:motion-safe:h-[260vh]';

// Two full-length pages, side by side.
//
// On a phone each is small enough to show whole, so they are simply two
// pictures. On wider screens they are held in place while the page scrolls,
// and both move through their length together: one scroll, no panels to
// scroll one at a time. With reduced motion they are two panels to scroll.
export function ScrollCompare({
  before,
  after,
  sides = defaultSides,
}: {
  before: Shot;
  after: Shot;
  sides?: Sides;
}) {
  const track = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const windows = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const panels = () => windows.current.filter((el) => !!el);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let tick = 0;

    const run = () => {
      tick = 0;
      const held = pin.current && getComputedStyle(pin.current).position === 'sticky';
      for (const panel of panels()) {
        // Only the hand-scrolled panels need to take keyboard focus.
        panel.tabIndex = reduced.matches ? 0 : -1;
        const page = panel.firstElementChild as HTMLElement;
        if (!held || !track.current || !pin.current) {
          page.style.transform = '';
          continue;
        }
        const top = parseFloat(getComputedStyle(pin.current).top) || 0;
        const span = track.current.offsetHeight - pin.current.offsetHeight;
        const scrolled = top - track.current.getBoundingClientRect().top;
        const progress = span > 0 ? Math.min(Math.max(scrolled / span, 0), 1) : 0;
        const hidden = Math.max(page.offsetHeight - panel.clientHeight, 0);
        page.style.transform = `translate3d(0, ${-progress * hidden}px, 0)`;
      }
    };
    const queue = () => {
      tick ||= requestAnimationFrame(run);
    };

    run();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    reduced.addEventListener('change', queue);
    return () => {
      cancelAnimationFrame(tick);
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
      reduced.removeEventListener('change', queue);
    };
  }, []);

  return (
    <div ref={track} className={TRAVEL}>
      <div
        ref={pin}
        className="grid grid-cols-2 gap-3 sm:gap-6 md:motion-safe:sticky md:motion-safe:top-6"
      >
        {[before, after].map((shot, i) => (
          <figure key={shot.src} className="space-y-3">
            <Caption side={sides[i]} />
            <div
              ref={(el) => {
                windows.current[i] = el;
              }}
              role="group"
              aria-label={`${sides[i][0]}: ${sides[i][1]}, full length`}
              className={cn(
                frame,
                'focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                // Room below for the dock.
                'md:h-[calc(100svh-11rem)] md:motion-reduce:h-[40rem] md:motion-reduce:overflow-y-auto'
              )}
            >
              <Image
                src={shot.src}
                width={shot.width}
                height={shot.height}
                alt={shot.alt}
                sizes="(min-width: 768px) 560px, 50vw"
                className="block h-auto w-full will-change-transform"
              />
            </div>
          </figure>
        ))}
      </div>
    </div>
  );
}
