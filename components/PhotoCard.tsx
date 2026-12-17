'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { Download, RotateCw } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const MAX_TILT = 12; // degrees

const face =
  'absolute inset-0 overflow-hidden rounded-2xl border [backface-visibility:hidden]';

// The photo as a card: it leans towards the cursor, and a click turns it over to
// the resume.
export function PhotoCard({ showResume }: { showResume: boolean }) {
  const [flipped, setFlipped] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const turnButton = useRef<HTMLButtonElement>(null);
  const backButton = useRef<HTMLButtonElement>(null);

  const frame = useRef(0);

  // CSS variables, so the pointer moving doesn't re-render anything. At most
  // one update per frame, with a short ease so the card keeps up with the cursor.
  function tilt(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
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
    cancelAnimationFrame(frame.current);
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
      onPointerLeave={level}
      className="group relative hidden aspect-[4/5] [perspective:1000px] md:block"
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
              // Hidden on phones, so ask for the smallest file there.
              sizes="(max-width: 767px) 1px, 460px"
              className="object-cover"
              style={{ objectPosition: 'center 20%' }}
              loading="eager"
              fetchPriority="high"
            />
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
          </div>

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
              {showResume ? (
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
              ) : (
                <span className="glass rounded-full border px-6 py-2.5 text-sm font-semibold text-muted-foreground">
                  Resume coming soon
                </span>
              )}
            </div>
          </div>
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
