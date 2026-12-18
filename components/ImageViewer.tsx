'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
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

// Where the frame sits when it's at rest, and how far it has been moved and
// enlarged from there.
type Box = { cx: number; cy: number; w: number; h: number };
type View = { scale: number; x: number; y: number };
const REST: View = { scale: 1, x: 0, y: 0 };

const SWIPE = 60; // px sideways before letting go changes the image
const DISMISS = 110; // px downwards before letting go closes the viewer
const DOUBLE_TAP = 320; // ms

type Gesture = {
  mode: 'idle' | 'undecided' | 'swipe' | 'dismiss' | 'pan' | 'pinch';
  x: number;
  y: number;
  view: View;
  /** Distance between two fingers when a pinch began. */
  spread: number;
  /** Whether it began on the image, not on the space around it. */
  onImage: boolean;
  moved: boolean;
};

// The transform that puts the frame over the thumbnail that was clicked, so it
// looks like it grows out of it. Falls back to a small lift when the thumbnail
// is off screen.
function fromThumb(box: Box, thumb: HTMLElement | null) {
  const from = thumb?.getBoundingClientRect();
  const visible = from && from.bottom > 0 && from.top < window.innerHeight;
  if (!from || !visible || !box.w) return 'translateY(24px) scale(0.94)';
  const dx = from.left + from.width / 2 - box.cx;
  const dy = from.top + from.height / 2 - box.cy;
  const scale = Math.min(from.width / box.w, from.height / box.h);
  return `translate(${dx}px, ${dy}px) scale(${scale})`;
}

// A full-screen viewer in the site's glass style. The frame grows out of the
// clicked thumbnail and shrinks back on close.
//
// Moving between images: arrow keys, the buttons, the scroll wheel, or drag
// the image sideways. Closing: Escape, the button, a tap outside the image, or
// drag it down. Zooming: double-tap or double-click, pinch, Ctrl + wheel, the
// button, or the + and - keys; then drag to move around.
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
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const picture = useRef<HTMLImageElement>(null);
  const controls = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const lastWheel = useRef(0);
  const view = useRef<View>(REST);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<Gesture>({
    mode: 'idle',
    x: 0,
    y: 0,
    view: REST,
    spread: 0,
    onImage: false,
    moved: false,
  });
  const lastTap = useRef({ time: 0, x: 0, y: 0 });
  const [direction, setDirection] = useState<1 | -1>(1);
  const [zoomed, setZoomed] = useState(false);
  const open = index !== null;
  const image = open ? images[index] : null;
  // The last file to finish loading. A cached one reports in straight away.
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const loaded = !!image && loadedSrc === image.src;

  // The frame's resting box. The stage centres it, so the stage's middle is
  // the frame's, whatever transform the frame has at the moment.
  const box = useCallback((): Box => {
    const around = stage.current?.getBoundingClientRect();
    const el = frame.current;
    if (!around || !el) return { cx: 0, cy: 0, w: 0, h: 0 };
    return {
      cx: around.left + around.width / 2,
      cy: around.top + around.height / 2,
      w: el.offsetWidth,
      h: el.offsetHeight,
    };
  }, []);

  // Moves and scales the frame. `glide` eases it there; otherwise it follows
  // the finger exactly.
  const apply = useCallback((next: View, glide = false) => {
    view.current = next;
    const el = frame.current;
    if (!el) return;
    const rest = next.scale === 1 && !next.x && !next.y;
    el.style.transition = glide && !still() ? `transform 320ms ${ease}` : 'none';
    el.style.transform = rest
      ? ''
      : `translate3d(${next.x}px, ${next.y}px, 0) scale(${next.scale})`;
    setZoomed(next.scale > 1.01);
  }, []);

  // How many times larger than it is shown the file really is.
  const natural = useCallback(() => {
    const shown = picture.current?.clientWidth;
    return image && shown ? image.width / shown : 1;
  }, [image]);
  const maxScale = useCallback(() => Math.min(Math.max(4, natural()), 8), [natural]);

  // Keeps a zoomed image covering the screen: it can't be dragged off to leave
  // a gap, and an edge that fits on screen stays centred.
  const within = useCallback(
    ({ scale, x, y }: View): View => {
      const s = Math.min(Math.max(scale, 1), maxScale());
      if (s === 1) return REST;
      const b = box();
      const fit = (size: number, centre: number, screen: number, value: number) => {
        const half = (size * s) / 2;
        if (half * 2 <= screen) return 0;
        return Math.min(Math.max(value, screen - centre - half), half - centre);
      };
      return {
        scale: s,
        x: fit(b.w, b.cx, window.innerWidth, x),
        y: fit(b.h, b.cy, window.innerHeight, y),
      };
    },
    [box, maxScale]
  );

  // Zooms so the point under the finger or cursor stays under it.
  const zoomAt = useCallback(
    (px: number, py: number, scale: number, from: View, glide = false) => {
      const b = box();
      const ratio = scale / from.scale;
      apply(
        within({
          scale,
          x: px - b.cx - ratio * (px - b.cx - from.x),
          y: py - b.cy - ratio * (py - b.cy - from.y),
        }),
        glide
      );
    },
    [apply, box, within]
  );

  // In, or back out. Goes to the file's real size where that's a useful jump;
  // a short, wide image goes far enough to read.
  const toggleZoom = useCallback(
    (px?: number, py?: number) => {
      if (view.current.scale > 1) return apply(REST, true);
      const b = box();
      const target = Math.max(
        2,
        Math.min(natural(), Math.max(2.5, (0.6 * window.innerHeight) / (b.h || 1)))
      );
      zoomAt(px ?? b.cx, py ?? b.cy, target, view.current, true);
    },
    [apply, box, natural, zoomAt]
  );

  const step = useCallback(
    (by: 1 | -1) => {
      if (index === null || images.length < 2) return;
      setDirection(by);
      onChange((index + by + images.length) % images.length);
    },
    [index, images.length, onChange]
  );

  // A new image starts at rest.
  useLayoutEffect(() => {
    apply(REST);
  }, [index, apply]);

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
    frame.current?.animate(
      [
        { transform: fromThumb(box(), thumb(index)), opacity: 0.2 },
        { transform: 'none', opacity: 1 },
      ],
      timing
    );
    controls.current?.animate(
      [
        { transform: 'translateY(16px)', opacity: 0 },
        { transform: 'none', opacity: 1 },
      ],
      { ...timing, delay: 120, fill: 'backwards' }
    );
  }, [open, index, thumb, box]);

  useEffect(
    () => () => {
      document.documentElement.style.overflow = '';
    },
    []
  );

  // Closing: shrink back into the current image's thumbnail, from wherever
  // the frame has been dragged or zoomed to, then close.
  const close = useCallback(async () => {
    const el = dialog.current;
    if (!el || closing.current || index === null) return;
    closing.current = true;
    if (!still()) {
      const timing = { duration: 320, easing: 'cubic-bezier(0.4, 0, 1, 1)', fill: 'forwards' as const };
      const dimmed = backdrop.current?.style.opacity || '1';
      const runs = [
        backdrop.current?.animate({ opacity: [dimmed, '0'] }, timing),
        controls.current?.animate({ opacity: [1, 0] }, { ...timing, duration: 160 }),
        frame.current?.animate(
          [
            { transform: frame.current.style.transform || 'none', opacity: 1 },
            { transform: fromThumb(box(), thumb(index)), opacity: 0 },
          ],
          timing
        ),
      ];
      await Promise.all(runs.map((run) => run?.finished.catch(() => {})));
      el.close();
      runs.forEach((run) => run?.cancel());
      return;
    }
    el.close();
  }, [index, thumb, box]);

  // The wheel. Listened to directly: React's own wheel listener is passive, so
  // it couldn't stop Ctrl + wheel from zooming the whole page.
  useEffect(() => {
    const el = dialog.current;
    if (!el || !open) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const now = view.current;
      // A trackpad pinch arrives as Ctrl + wheel.
      if (event.ctrlKey || event.metaKey) {
        zoomAt(event.clientX, event.clientY, now.scale * Math.exp(-event.deltaY * 0.01), now);
        return;
      }
      if (now.scale > 1) {
        apply(within({ ...now, x: now.x - event.deltaX, y: now.y - event.deltaY }));
        return;
      }
      // One image per flick of the wheel or trackpad, not one per tick.
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (Math.abs(delta) < 20 || event.timeStamp - lastWheel.current < 450) return;
      lastWheel.current = event.timeStamp;
      step(delta > 0 ? 1 : -1);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [open, apply, step, within, zoomAt]);

  // Touch, pen and mouse, all as pointers. One finger drags; two pinch.
  function begin(onImage: boolean) {
    const points = [...pointers.current.values()];
    const [a, b] = points;
    if (frame.current) frame.current.style.transition = 'none';
    gesture.current =
      points.length > 1
        ? {
            mode: 'pinch',
            x: (a.x + b.x) / 2,
            y: (a.y + b.y) / 2,
            view: view.current,
            spread: Math.hypot(a.x - b.x, a.y - b.y) || 1,
            onImage,
            moved: true,
          }
        : {
            mode: view.current.scale > 1 ? 'pan' : 'undecided',
            x: a.x,
            y: a.y,
            view: view.current,
            spread: 0,
            onImage,
            moved: false,
          };
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    const target = event.target as Element;
    if (target.closest('[data-controls]')) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    begin(!!frame.current?.contains(target));
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!pointers.current.has(event.pointerId)) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const g = gesture.current;
    const points = [...pointers.current.values()];

    if (g.mode === 'pinch' && points.length > 1) {
      const [a, b] = points;
      const spread = Math.hypot(a.x - b.x, a.y - b.y);
      // Zooming about where the fingers began, then following where they go.
      const scale = Math.min(Math.max((g.view.scale * spread) / g.spread, 1), maxScale());
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      const moved = { ...g.view, x: g.view.x + mx - g.x, y: g.view.y + my - g.y };
      zoomAt(mx, my, scale, moved);
      return;
    }

    const dx = event.clientX - g.x;
    const dy = event.clientY - g.y;
    if (!g.moved && Math.hypot(dx, dy) > 8) g.moved = true;
    if (g.mode === 'undecided' && g.moved) {
      g.mode = Math.abs(dx) > Math.abs(dy) ? 'swipe' : dy > 0 ? 'dismiss' : 'idle';
    }
    if (g.mode === 'swipe') {
      // With nothing to swipe to, it gives a little and no more.
      apply({ scale: 1, x: images.length > 1 ? dx : dx * 0.25, y: 0 });
    } else if (g.mode === 'dismiss') {
      const pull = Math.max(dy, 0);
      apply({ scale: Math.max(0.85, 1 - pull / 1200), x: dx * 0.4, y: pull });
      if (backdrop.current) backdrop.current.style.opacity = String(Math.max(0.3, 1 - pull / 500));
    } else if (g.mode === 'pan') {
      apply(within({ ...g.view, x: g.view.x + dx, y: g.view.y + dy }));
    }
  }

  function onPointerUp(event: React.PointerEvent<HTMLDivElement>) {
    if (!pointers.current.delete(event.pointerId)) return;
    const g = gesture.current;
    // One finger lifted from a pinch: the other carries on, moving the image.
    if (pointers.current.size) {
      begin(g.onImage);
      gesture.current.moved = true;
      return;
    }
    gesture.current = { ...g, mode: 'idle' };
    const dx = event.clientX - g.x;
    const dy = event.clientY - g.y;
    const cancelled = event.type === 'pointercancel';

    if (g.mode === 'swipe') {
      if (!cancelled && images.length > 1 && Math.abs(dx) > SWIPE) {
        apply(REST);
        step(dx < 0 ? 1 : -1);
      } else apply(REST, true);
      return;
    }
    if (g.mode === 'dismiss') {
      if (!cancelled && dy > DISMISS) return void close();
      apply(REST, true);
      if (backdrop.current) backdrop.current.style.opacity = '';
      return;
    }
    if (g.mode === 'pinch' || g.mode === 'pan') apply(within(view.current), true);
    if (g.moved || cancelled) return;

    // A tap. Outside the image it closes; twice on the image it zooms.
    if (!g.onImage) return void close();
    const last = lastTap.current;
    const again =
      event.timeStamp - last.time < DOUBLE_TAP &&
      Math.hypot(event.clientX - last.x, event.clientY - last.y) < 30;
    lastTap.current = again
      ? { time: 0, x: 0, y: 0 }
      : { time: event.timeStamp, x: event.clientX, y: event.clientY };
    if (again) toggleZoom(event.clientX, event.clientY);
  }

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
        pointers.current.clear();
        apply(REST);
        if (backdrop.current) backdrop.current.style.opacity = '';
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') step(-1);
        if (event.key === 'ArrowRight') step(1);
        const now = view.current;
        const b = box();
        if (event.key === '+' || event.key === '=') zoomAt(b.cx, b.cy, now.scale * 1.5, now, true);
        if (event.key === '-') zoomAt(b.cx, b.cy, now.scale / 1.5, now, true);
        if (event.key === '0') apply(REST, true);
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-transparent p-0 text-foreground backdrop:bg-transparent"
    >
      <div ref={backdrop} className="absolute inset-0 bg-background/70 backdrop-blur-xl" />

      {image && index !== null && (
        // The whole screen takes the gestures, so a pinch can start with a
        // finger off the image, and a tap on the space around it closes.
        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="relative flex h-full touch-none flex-col select-none items-center px-3 pt-20 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6"
        >
          <div ref={stage} className="flex min-h-0 w-full flex-1 items-center justify-center">
            <div
              ref={frame}
              className={cn(
                'glass max-w-full rounded-3xl border p-2 shadow-2xl shadow-black/20 will-change-transform sm:p-3 dark:shadow-black/50',
                // Everything between the picture and the screen's edges: the
                // margins, this frame, and a screenshot's own surround.
                image.background
                  ? '[--viewer-gap:calc(4rem_+_2px)] sm:[--viewer-gap:calc(7rem_+_2px)]'
                  : '[--viewer-gap:calc(2.5rem_+_2px)] sm:[--viewer-gap:calc(4.5rem_+_2px)]',
                zoomed ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'
              )}
            >
              {/* Keyed by image, so each one slides in from the side it came from. */}
              <div
                key={index}
                style={{ background: image.background }}
                className={cn(
                  'flex items-center justify-center overflow-hidden rounded-2xl motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]',
                  direction === 1 ? 'motion-safe:slide-in-from-right-16' : 'motion-safe:slide-in-from-left-16',
                  image.background && 'p-3 sm:p-5'
                )}
              >
                {/* The box takes the picture's final size at once, worked out
                    from its shape, so the frame never opens small and jumps
                    when the file arrives. */}
                <div
                  aria-busy={!loaded}
                  style={{
                    aspectRatio: `${image.width} / ${image.height}`,
                    width: `min(${image.width}px, 72rem, calc(100vw - var(--viewer-gap)), calc((100dvh - 15rem) * ${image.width / image.height}))`,
                  }}
                  className="relative max-w-full overflow-hidden rounded-xl"
                >
                  {/* Until the file loads: the thumbnail that is already on
                      the page, blurred, and a light sweeping across. With no
                      thumbnail to borrow, a plain panel. */}
                  <div
                    aria-hidden
                    className={cn(
                      'absolute inset-0 bg-muted transition-opacity duration-500 motion-reduce:transition-none',
                      loaded && 'opacity-0'
                    )}
                  >
                    <div
                      ref={(el) => {
                        const small = thumb(index)?.querySelector('img');
                        if (el && small?.complete && small.naturalWidth) {
                          el.style.backgroundImage = `url("${small.currentSrc}")`;
                        }
                      }}
                      className="absolute -inset-4 bg-cover bg-center blur-lg"
                    />
                    {!loaded && <div className="skeleton-sweep" />}
                  </div>
                  <Image
                    ref={picture}
                    src={image.src}
                    width={image.width}
                    height={image.height}
                    alt={image.alt}
                    // Zoomed in, ask for the larger file.
                    sizes={zoomed ? '400vw' : '95vw'}
                    draggable={false}
                    onLoad={() => setLoadedSrc(image.src)}
                    className={cn(
                      'relative block size-full transition-opacity duration-300 select-none motion-reduce:transition-none',
                      !loaded && 'opacity-0'
                    )}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* At the foot of the screen, so the buttons stay under the thumb
              from one image to the next. */}
          <div
            ref={controls}
            data-controls
            className="relative z-10 mt-4 flex max-w-2xl flex-col items-center gap-3"
          >
            {image.caption && (
              <p
                className={cn(
                  'text-center text-sm text-muted-foreground transition-opacity',
                  zoomed && 'opacity-0'
                )}
              >
                {image.caption}
              </p>
            )}
            <div
              className={cn(
                'glass flex items-center gap-1 rounded-full border p-1.5 shadow-xl shadow-black/15 dark:shadow-black/50',
                zoomed && solid
              )}
            >
              {images.length > 1 && (
                <>
                  <button type="button" onClick={() => step(-1)} className={round}>
                    <ChevronLeft className="size-5" />
                    <span className="sr-only">Previous image</span>
                  </button>
                  <span aria-live="polite" className="min-w-14 text-center text-sm tabular-nums">
                    {index + 1} / {images.length}
                  </span>
                  <button type="button" onClick={() => step(1)} className={round}>
                    <ChevronRight className="size-5" />
                    <span className="sr-only">Next image</span>
                  </button>
                  <span aria-hidden className="mx-1 h-5 w-px bg-foreground/20" />
                </>
              )}
              <button
                type="button"
                onClick={() => toggleZoom()}
                aria-pressed={zoomed}
                className={round}
              >
                {zoomed ? <ZoomOut className="size-5" /> : <ZoomIn className="size-5" />}
                <span className="sr-only">Zoom</span>
              </button>
            </div>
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
        className={cn(
          'glass absolute top-4 right-4 z-10 flex size-12 items-center justify-center rounded-full border text-muted-foreground shadow-xl shadow-black/15 transition-colors hover:text-foreground sm:top-6 sm:right-6 dark:shadow-black/50',
          zoomed && solid
        )}
      >
        <X className="size-5" />
        <span className="sr-only">Close</span>
      </button>
    </dialog>
  );
}

// A zoomed image runs under the buttons, and glass over a white screenshot
// would leave them unreadable, so they get a backing.
const solid = 'bg-background/85 text-foreground';

const round =
  'flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none';
