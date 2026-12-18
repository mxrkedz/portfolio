'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Download, RotateCw } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const MAX_TILT = 12; // degrees
// How long the live feed stays on one event before cutting to the next.
const HOLD = 3500; // ms

export type Show = { name: string; slug: string; src: string };

const face =
  'absolute inset-0 overflow-hidden rounded-2xl border [backface-visibility:hidden]';

// The photo as a card: it leans towards the cursor. On the live feed it turns
// into the programme monitor, cutting from one event to the next. Once there
// is a resume, a click turns the card over to it.
export function PhotoCard({
  showResume,
  shows = [],
  live = false,
}: {
  showResume: boolean;
  shows?: Show[];
  live?: boolean;
}) {
  const [flipped, setFlipped] = useState(false);
  const [frame, setFrame] = useState(0);
  const [held, setHeld] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const turnButton = useRef<HTMLButtonElement>(null);
  const backButton = useRef<HTMLButtonElement>(null);

  const tick = useRef(0);

  // Hard cuts, the way a show is switched. Stops while the pointer or focus
  // is on the card, and never starts with reduced motion.
  const count = shows.length;
  useEffect(() => {
    if (!live || held || count < 2) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setFrame((f) => (f + 1) % count), HOLD);
    return () => clearInterval(timer);
  }, [live, held, count]);
  const show = shows[frame % (count || 1)];

  // CSS variables, so the pointer moving doesn't re-render anything. At most
  // one update per frame, with a short ease so the card keeps up with the cursor.
  function tilt(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    cancelAnimationFrame(tick.current);
    tick.current = requestAnimationFrame(() => {
      const style = card.current!.style;
      style.transitionDuration = '80ms';
      style.setProperty('--rx', `${(0.5 - y) * MAX_TILT}deg`);
      style.setProperty('--ry', `${(x - 0.5) * MAX_TILT}deg`);
      style.setProperty('--mx', `${x * 100}%`);
      style.setProperty('--my', `${y * 100}%`);
    });
  }

  // Settles back slowly.
  function level() {
    cancelAnimationFrame(tick.current);
    const style = card.current!.style;
    style.transitionDuration = '500ms';
    style.setProperty('--rx', '0deg');
    style.setProperty('--ry', '0deg');
  }

  function turn(to: boolean) {
    setFlipped(to);
    // The side turning away goes inert, so move focus to the other one.
    requestAnimationFrame(() =>
      (to ? backButton : turnButton).current?.focus({ preventScroll: true })
    );
  }

  return (
    <div
      onPointerMove={tilt}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => {
        setHeld(false);
        level();
      }}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      className="group hero-wipe relative aspect-[4/5] w-full max-w-md [perspective:1000px] md:max-w-none"
    >
      <div
        ref={card}
        className="size-full transition-transform duration-500 ease-out will-change-transform [transform-style:preserve-3d] motion-safe:[transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] motion-safe:group-hover:scale-[1.02]"
      >
        <div
          className={cn(
            'relative size-full rounded-2xl shadow-2xl transition-transform duration-700 [transform-style:preserve-3d] motion-reduce:transition-none',
            flipped && '[transform:rotateY(180deg)]'
          )}
        >
          <div className={face} inert={flipped}>
            <Image
              src="/profile.JPG"
              alt="John Mark Pabelico"
              fill
              sizes="(max-width: 767px) 100vw, 460px"
              className="object-cover"
              style={{ objectPosition: 'center 20%' }}
              loading="eager"
              fetchPriority="high"
            />
            {showResume && (
              <>
                <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1.5 text-xs font-medium text-white">
                  <RotateCw className="size-3.5 transition-transform duration-500 group-hover:rotate-180" aria-hidden />
                  Flip card
                </span>
                <button
                  ref={turnButton}
                  type="button"
                  onClick={() => turn(true)}
                  aria-label="Flip the card to see my resume"
                  className="absolute inset-0 cursor-pointer rounded-2xl focus-visible:ring-4 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset"
                />
              </>
            )}

            {/* The live feed wipes over the portrait and back off it. Every
                event photo is stacked here and only the current one shows. */}
            {count > 0 && (
              <div
                inert={!live}
                className={cn(
                  'absolute inset-0 bg-black transition-[clip-path] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                  live ? '[clip-path:inset(0)]' : '[clip-path:inset(0_100%_0_0)]'
                )}
              >
                {shows.map(({ src, slug }, i) => (
                  <Image
                    key={slug}
                    src={src}
                    alt=""
                    fill
                    // Wide photos, cropped to the card's height: ask for about
                    // twice the card's width.
                    sizes="(max-width: 767px) 200vw, 960px"
                    className={cn('object-cover', i !== frame % count && 'invisible')}
                  />
                ))}
                <Link
                  href={`/events/${show.slug}`}
                  className="absolute bottom-3 left-3 flex max-w-[calc(100%-1.5rem)] items-center gap-2 rounded-full bg-black/70 px-3 py-1.5 text-xs font-medium text-white hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span aria-hidden className="size-2 shrink-0 rounded-full bg-signal" />
                  <span className="truncate">{show.name}</span>
                </Link>
              </div>
            )}
          </div>

          {showResume && (
            <div
              className={cn(face, 'bg-card [transform:rotateY(180deg)]')}
              inert={!flipped}
            >
              {/* Clicking anywhere but the resume button turns it back. */}
              <button
                ref={backButton}
                type="button"
                onClick={() => turn(false)}
                aria-label="Flip back to my photo"
                className="absolute inset-0 cursor-pointer rounded-2xl focus-visible:ring-4 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset"
              />
              <div className="pointer-events-none absolute inset-4 rounded-xl border border-dashed" />
              <div className="pointer-events-none relative flex size-full flex-col items-center justify-center gap-5 p-8 text-center">
                <Image src="/logo.png" alt="" width={56} height={71} className="dark:invert" />
                <div>
                  <p className="font-display text-2xl font-extrabold tracking-tight">
                    John Mark Pabelico
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Full Stack Web Developer
                  </p>
                </div>
                <span className="h-1 w-12 rounded-full bg-signal" />
                <a
                  href="/resume.pdf"
                  download="John-Mark-Pabelico-Resume.pdf"
                  className={cn(
                    buttonVariants({ size: 'lg' }),
                    'pointer-events-auto rounded-full px-6 font-semibold'
                  )}
                >
                  <Download aria-hidden />
                  Download resume
                </a>
              </div>
            </div>
          )}
        </div>
        {/* Light that follows the cursor. */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_var(--mx,50%)_var(--my,50%),rgb(255_255_255/0.18),transparent_55%)] opacity-0 transition-opacity duration-300 [transform:translateZ(1px)] group-hover:opacity-100 motion-reduce:hidden"
        />
      </div>
    </div>
  );
}
