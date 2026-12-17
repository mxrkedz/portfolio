'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ViewerImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  /** Fills the frame behind the image, for screenshots with a solid edge. */
  background?: string;
};

const ease = 'cubic-bezier(0.22, 1, 0.36, 1)';
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Where the frame should start (or end) so it looks like it grows out of the
// thumbnail that was clicked. Falls back to a small lift when the thumbnail is
// off screen.
function fromThumb(frame: HTMLElement, thumb: HTMLElement | null) {
  const to = frame.getBoundingClientRect();
  const from = thumb?.getBoundingClientRect();
  const visible = from && from.bottom > 0 && from.top < window.innerHeight;
  if (!from || !visible || !to.width) return 'translateY(24px) scale(0.94)';
  const dx = from.left + from.width / 2 - (to.left + to.width / 2);
  const dy = from.top + from.height / 2 - (to.top + to.height / 2);
  const scale = Math.min(from.width / to.width, from.height / to.height);
  return `translate(${dx}px, ${dy}px) scale(${scale})`;
}

// A full-screen viewer in the site's glass style. The frame grows out of the
// clicked thumbnail, slides between images, and shrinks back on close.
// Arrow keys, swipes, the scroll wheel and the buttons all move between images.
export function ImageViewer({
  images,
  label,
  index,
  onChange,
  onClose,
  thumb,
}: {
  images: ViewerImage[];
  label: string;
  /** The open image, or null when the viewer is closed. */
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
  /** The thumbnail for an image, to animate from and back to. */
  thumb: (index: number) => HTMLElement | null;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const controls = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const lastWheel = useRef(0);
  const swipeStart = useRef<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const open = index !== null;
  const image = open ? images[index] : null;

  const step = useCallback(
    (by: 1 | -1) => {
      if (index === null || images.length < 2) return;
      setDirection(by);
      onChange((index + by + images.length) % images.length);
    },
    [index, images.length, onChange]
  );

  // Opening: show the dialog, then grow the frame out of the thumbnail.
  const wasOpen = useRef(false);
  useLayoutEffect(() => {
    const el = dialog.current;
    if (!el || !open || wasOpen.current) {
      wasOpen.current = open;
      return;
    }
    wasOpen.current = true;
    closing.current = false;
    el.showModal();
    document.documentElement.style.overflow = 'hidden';
    if (still()) return;
    const timing = { duration: 500, easing: ease };
    backdrop.current?.animate({ opacity: [0, 1] }, { duration: 300 });
    if (frame.current) {
      frame.current.animate(
        [
          { transform: fromThumb(frame.current, thumb(index)), opacity: 0.2 },
          { transform: 'none', opacity: 1 },
        ],
        timing
      );
    }
    controls.current?.animate(
      [
        { transform: 'translateY(16px)', opacity: 0 },
        { transform: 'none', opacity: 1 },
      ],
      { ...timing, delay: 120, fill: 'backwards' }
    );
  }, [open, index, thumb]);

  useEffect(
    () => () => {
      document.documentElement.style.overflow = '';
    },
    []
  );

  // Closing: shrink back into the current image's thumbnail, then close.
  const close = useCallback(async () => {
    const el = dialog.current;
    if (!el || closing.current || index === null) return;
    closing.current = true;
    if (!still()) {
      const timing = { duration: 320, easing: 'cubic-bezier(0.4, 0, 1, 1)', fill: 'forwards' as const };
      const runs = [
        backdrop.current?.animate({ opacity: [1, 0] }, timing),
        controls.current?.animate({ opacity: [1, 0] }, { ...timing, duration: 160 }),
        frame.current?.animate(
          [
            { transform: 'none', opacity: 1 },
            { transform: fromThumb(frame.current, thumb(index)), opacity: 0 },
          ],
          timing
        ),
      ];
      await Promise.all(runs.map((run) => run?.finished.catch(() => {})));
      runs.forEach((run) => run?.cancel());
    }
    el.close();
  }, [index, thumb]);

  return (
    <dialog
      ref={dialog}
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClose={() => {
        document.documentElement.style.overflow = '';
        wasOpen.current = false;
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') step(-1);
        if (event.key === 'ArrowRight') step(1);
      }}
      onWheel={(event) => {
        // One image per flick of the wheel or trackpad, not one per tick.
        const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
        if (Math.abs(delta) < 20 || event.timeStamp - lastWheel.current < 450) return;
        lastWheel.current = event.timeStamp;
        step(delta > 0 ? 1 : -1);
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-transparent p-0 text-foreground backdrop:bg-transparent"
    >
      <div
        ref={backdrop}
        onClick={close}
        className="absolute inset-0 bg-background/70 backdrop-blur-xl"
      />

      {image && index !== null && (
        <div className="pointer-events-none relative flex h-full flex-col items-center justify-center gap-4 px-3 pt-16 pb-5 sm:px-6">
          {/* Keyed by image, so each one slides in from the side it came from. */}
          <div
            ref={frame}
            className="pointer-events-auto glass max-w-full rounded-3xl border p-2 shadow-2xl shadow-black/20 sm:p-3 dark:shadow-black/50"
          >
            <div
              key={index}
              style={{ background: image.background }}
              className={cn(
                'flex items-center justify-center overflow-hidden rounded-2xl motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]',
                direction === 1 ? 'motion-safe:slide-in-from-right-16' : 'motion-safe:slide-in-from-left-16',
                image.background && 'p-3 sm:p-5'
              )}
            >
              <Image
                src={image.src}
                width={image.width}
                height={image.height}
                alt={image.alt}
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
                className="h-auto max-h-[calc(100dvh-14rem)] w-auto max-w-[min(100%,72rem)] touch-pan-y touch-pinch-zoom rounded-xl select-none"
              />
            </div>
          </div>

          <div ref={controls} className="pointer-events-auto flex max-w-2xl flex-col items-center gap-3">
            {image.caption && (
              <p className="text-center text-sm text-muted-foreground">{image.caption}</p>
            )}
            {images.length > 1 && (
              <div className="glass flex items-center gap-1 rounded-full border p-1.5 shadow-xl shadow-black/15 dark:shadow-black/50">
                <button type="button" onClick={() => step(-1)} className={round}>
                  <ChevronLeft className="size-5" />
                  <span className="sr-only">Previous image</span>
                </button>
                <span aria-live="polite" className="min-w-16 text-center text-sm tabular-nums">
                  {index + 1} / {images.length}
                </span>
                <button type="button" onClick={() => step(1)} className={round}>
                  <ChevronRight className="size-5" />
                  <span className="sr-only">Next image</span>
                </button>
              </div>
            )}
          </div>

          {/* Fetch the neighbours so stepping through doesn't wait. */}
          {images.length > 1 &&
            [1, -1].map((by) => {
              const next = images[(index + by + images.length) % images.length];
              return (
                <Image
                  key={by}
                  src={next.src}
                  alt=""
                  width={next.width}
                  height={next.height}
                  sizes="95vw"
                  loading="eager"
                  className="hidden"
                />
              );
            })}
        </div>
      )}

      <button
        type="button"
        onClick={close}
        title="Close"
        className="glass absolute top-4 right-4 flex size-12 items-center justify-center rounded-full border text-muted-foreground shadow-xl shadow-black/15 transition-colors hover:text-foreground sm:top-6 sm:right-6 dark:shadow-black/50"
      >
        <X className="size-5" />
        <span className="sr-only">Close</span>
      </button>
    </dialog>
  );
}

const round =
  'flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none';
