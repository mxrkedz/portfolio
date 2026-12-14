'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type Screenshot = {
  src: string;
  caption: string;
  // Card colour, if the image's bottom left pixel isn't its background.
  background?: string;
};

const FLARE = 0.4; // how much taller a card gets at the screen edge
const PUSH = 0.35; // how hard it is pulled sideways there

// A row of cards drawn on a canvas, which smear as they leave the screen.
// The canvas is only the picture: the caption, link and buttons are real HTML.
export function ScreenshotCarousel({ shots }: { shots: Screenshot[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Scrolls to a position counted in cards. Set up by the effect below.
  const move = useRef<(to: number) => void>(() => {});
  const target = useRef(0);
  const [index, setIndex] = useState(0);
  const count = shots.length;
  const shot = shots[index];

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wrap = (n: number) => ((n % count) + count) % count;
    let pos = target.current;
    let frame = 0;
    let width = 0;
    let height = 0;
    let cardW = 0;
    let cardH = 0;
    let cards: ReturnType<typeof makeCard>[] = [];

    // Each screenshot is pasted whole onto a card filled with its own
    // background colour, so no shape gets cropped.
    const images = shots.map(({ src }) => {
      const image = new window.Image();
      image.src = src;
      return image;
    });

    const makeCard = (image: HTMLImageElement, i: number) => {
      if (!cardW || !image.complete || !image.naturalWidth) return null;
      const dpr = Math.min(window.devicePixelRatio, 2);
      const card = document.createElement('canvas');
      card.width = Math.round(cardW * dpr);
      card.height = Math.round(cardH * dpr);
      const c = card.getContext('2d')!;
      c.scale(dpr, dpr);
      c.beginPath();
      c.roundRect(0, 0, cardW, cardH, 14);
      c.clip();
      // Sampled bottom left: the top row of a table is its header colour.
      const { background } = shots[i];
      if (background) {
        c.fillStyle = background;
        c.fillRect(0, 0, cardW, cardH);
      } else {
        // Smoothing off, or neighbouring pixels tint the fill.
        c.imageSmoothingEnabled = false;
        c.drawImage(image, 2, image.naturalHeight - 3, 1, 1, 0, 0, cardW, cardH);
        c.imageSmoothingEnabled = true;
      }
      const fit = Math.min(
        (cardW - 24) / image.naturalWidth,
        (cardH - 24) / image.naturalHeight,
      );
      const w = image.naturalWidth * fit;
      const h = image.naturalHeight * fit;
      c.drawImage(image, (cardW - w) / 2, (cardH - h) / 2, w, h);
      c.strokeStyle = 'rgba(128,128,128,0.35)';
      c.lineWidth = 2;
      c.stroke();
      // A very narrow copy. Stretched back out, it is a sideways-only blur.
      const streak = document.createElement('canvas');
      streak.width = Math.ceil(card.width / 40);
      streak.height = card.height;
      const s = streak.getContext('2d')!;
      s.imageSmoothingQuality = 'high';
      s.drawImage(card, 0, 0, streak.width, streak.height);
      return { card, streak };
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const half = width / 2;
      const gap = cardW * 0.08;
      // The smear starts past the centre card, so a card at rest stays flat.
      const start = Math.max(0.55, (cardW / 2 + gap / 2) / half);
      const amount = (x: number) =>
        Math.max(0, Math.abs(x / half) - start) / Math.max(0.05, 1 - start);
      const warp = (x: number) =>
        half + x + Math.sign(x) * PUSH * amount(x) ** 3 * half;
      const edge = start * half;

      cards.forEach((made, i) => {
        if (!made) return;
        const { card, streak } = made;
        // The row loops: take the copy of this card nearest the centre.
        const offset = wrap(i - pos + count / 2) - count / 2;
        const left = offset * (cardW + gap) - cardW / 2;
        const right = left + cardW;
        const scale = card.width / cardW;
        const slice = (from: number, to: number) => {
          const x0 = warp(from);
          const x1 = warp(to);
          if (x1 < 0 || x0 > width) return;
          const t = Math.min(1, amount((from + to) / 2));
          const h = cardH * (1 + FLARE * t ** 2);
          const paint = (image: HTMLCanvasElement) => {
            const k = (image.width / card.width) * scale;
            ctx.drawImage(
              image,
              (from - left) * k,
              0,
              (to - from) * k,
              image.height,
              x0,
              (height - h) / 2,
              x1 - x0 + 0.5,
              h,
            );
          };
          paint(card);
          if (t < 0.1) return;
          ctx.globalAlpha = Math.min(1, t * 1.6);
          paint(streak);
          ctx.globalAlpha = 1;
        };
        // Flat part in one piece, smeared parts in vertical strips. Two pixels
        // wide keeps the draw calls per frame low.
        const flatLeft = Math.max(left, -edge);
        const flatRight = Math.min(right, edge);
        if (flatRight > flatLeft) slice(flatLeft, flatRight);
        for (let x = left; x < Math.min(right, -edge); x += 2)
          slice(x, Math.min(x + 2, right, -edge));
        for (let x = Math.max(left, edge); x < right; x += 2)
          slice(x, Math.min(x + 2, right));
      });

      // Fade the streaks out at both sides.
      const fade = ctx.createLinearGradient(0, 0, width, 0);
      fade.addColorStop(0, '#000');
      fade.addColorStop(0.05, 'transparent');
      fade.addColorStop(0.95, 'transparent');
      fade.addColorStop(1, '#000');
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = fade;
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'source-over';
    };

    const show = () => {
      setIndex(wrap(Math.round(pos)));
      draw();
    };

    let last = 0;
    const tick = (now: number) => {
      const ease = reduced.matches
        ? 1
        : 1 - Math.exp(-Math.min(now - last, 50) / 110);
      last = now;
      pos += (target.current - pos) * ease;
      const done = Math.abs(target.current - pos) < 0.001;
      if (done) pos = target.current;
      show();
      frame = done ? 0 : requestAnimationFrame(tick);
    };
    const go = (to: number) => {
      target.current = to;
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    move.current = go;

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      cardH = height / (1 + FLARE);
      cardW = (cardH * 4) / 3;
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cards = images.map(makeCard);
      draw();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    images.forEach((image, i) => {
      image.onload = () => {
        cards[i] = makeCard(image, i);
        draw();
      };
    });

    // Drag and swipe. `touch-pan-y` leaves vertical swipes to the page.
    let drag: { x: number; from: number; time: number; speed: number } | null =
      null;
    let moved = 0;
    let lastX = 0;
    // Never 0: the canvas can have no size yet, and dividing by it breaks `pos`.
    const step = () => cardW * 1.08 || 1;
    const down = (event: PointerEvent) => {
      if (event.button !== 0) return;
      canvas.setPointerCapture(event.pointerId);
      cancelAnimationFrame(frame);
      frame = 0;
      drag = { x: event.clientX, from: pos, time: event.timeStamp, speed: 0 };
      lastX = event.clientX;
      moved = 0;
    };
    const drift = (event: PointerEvent) => {
      if (!drag) return;
      const dx = event.clientX - lastX;
      drag.speed = dx / Math.max(1, event.timeStamp - drag.time);
      drag.time = event.timeStamp;
      lastX = event.clientX;
      moved = Math.max(moved, Math.abs(event.clientX - drag.x));
      pos = drag.from - (event.clientX - drag.x) / step();
      target.current = pos;
      show();
    };
    const up = (event: PointerEvent) => {
      if (!drag) return;
      const { from, x, speed, time } = drag;
      drag = null;
      // The page took the gesture over to scroll.
      if (event.type === 'pointercancel') return go(Math.round(pos));
      // A click opens the middle card, or brings a side card to the middle.
      if (moved < 6) {
        const box = canvas.getBoundingClientRect();
        const from = event.clientX - box.left - box.width / 2;
        if (Math.abs(from) <= cardW / 2)
          window.open(shots[wrap(Math.round(pos))].src, '_blank', 'noopener');
        else go(Math.round(pos) + Math.sign(from));
        return;
      }
      // A flick carries on; a slow drag settles on the nearest card.
      const flick = event.timeStamp - time < 80 ? speed * 200 : 0;
      let to = Math.round(pos - flick / step());
      if (to === Math.round(from) && Math.abs(event.clientX - x) > 50)
        to -= Math.sign(event.clientX - x);
      go(to);
    };

    // Sideways scrolling on a trackpad.
    let idle = 0;
    const wheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      cancelAnimationFrame(frame);
      frame = 0;
      pos += event.deltaX / step();
      target.current = pos;
      show();
      window.clearTimeout(idle);
      idle = window.setTimeout(() => go(Math.round(pos)), 120);
    };

    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', drift);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('wheel', wheel, { passive: false });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(idle);
      observer.disconnect();
      images.forEach((image) => (image.onload = null));
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', drift);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', up);
      canvas.removeEventListener('wheel', wheel);
    };
  }, [shots, count]);

  // Counts from the card being headed for, so quick presses all register.
  const step = (by: number) => move.current(Math.round(target.current) + by);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Screenshots"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') step(-1);
        if (event.key === 'ArrowRight') step(1);
      }}
      className="space-y-4 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block h-[min(78vw,37.5rem)] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
      />
      <div className="space-y-2 px-6 text-center">
        <div aria-live="polite">
          {/* The key restarts the rise-in on every change. */}
          <p
            key={index}
            className="mx-auto min-h-[3em] max-w-xl font-medium motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-500"
          >
            {shot.caption} Sample data only.
            <span className="sr-only">
              {' '}
              {index + 1} of {count}
            </span>
          </p>
        </div>
        <a
          href={shot.src}
          target="_blank"
          className="inline-flex min-h-11 items-center text-sm underline underline-offset-4 hover:text-cyan-700 dark:hover:text-cyan-400"
        >
          Open full size
        </a>
      </div>
      <div className="flex items-center justify-center gap-4">
        <Button variant="outline" size="icon" onClick={() => step(-1)}>
          <ChevronLeft />
          <span className="sr-only">Previous screenshot</span>
        </Button>
        <span aria-hidden="true" className="font-mono text-sm tabular-nums">
          {index + 1} / {count}
        </span>
        <Button variant="outline" size="icon" onClick={() => step(1)}>
          <ChevronRight />
          <span className="sr-only">Next screenshot</span>
        </Button>
      </div>
    </div>
  );
}
