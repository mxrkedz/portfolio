'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Download } from 'lucide-react';
import { HeroBackdrop, SocialRow } from '@/components/HeroExtras';
import { PhotoCard, type Show } from '@/components/PhotoCard';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Turn on once public/resume.pdf is the real resume, not the sample.
const SHOW_RESUME: boolean = false;

// Each block rises in turn. Text only moves, so it paints at once.
const rise =
  'motion-safe:animate-in motion-safe:slide-in-from-bottom-6 motion-safe:duration-700 fill-mode-both';

// The two feeds. Like sources on a vision mixer: pick one and the text, the
// button and the photo card all cut to it.
const feeds = {
  dev: {
    tab: 'Full stack web developer',
    blurb:
      'I build websites, web apps and the automations that run behind them. I also have a background in graphic design and video editing, so I care how things look as much as how they work.',
    cta: { href: '#projects', text: 'See my work' },
  },
  live: {
    tab: 'Live event crew',
    blurb:
      'On show days I’m on the production crew: running the teleprompter, directing cameras and mixing the live feed for esports tournaments and product launches.',
    cta: { href: '#events', text: 'See the events' },
  },
};
type Feed = keyof typeof feeds;
const order: Feed[] = ['dev', 'live'];

// `shows` are the events the photo card cuts between on the live feed. With
// none, there is one feed and no switch.
export function Hero({ shows = [] }: { shows?: Show[] }) {
  const [feed, setFeed] = useState<Feed>('dev');
  // Load the event photos once the switch is about to be used, not before.
  const [armed, setArmed] = useState(false);
  // No entrance on the first paint; only when the feed is cut.
  const [cut, setCut] = useState(false);
  const { cta } = feeds[feed];

  const take = (next: Feed) => {
    setArmed(true);
    setCut(true);
    setFeed(next);
  };
  // Arrow keys move between the two, as on any tab list.
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    const next = order[(order.indexOf(feed) + 1) % order.length];
    take(next);
    document.getElementById(`feed-${next}`)?.focus();
  };

  return (
    <section
      id="home"
      // Pulled up under the floating nav, so the grain runs behind it.
      className="relative isolate -mt-18 flex min-h-svh w-full flex-col pt-34 pb-16"
    >
      <HeroBackdrop />
      <div className="mx-auto my-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 md:grid-cols-[1.35fr_1fr] md:gap-10 lg:gap-16">
        <div>
          <h1 className="font-display text-[clamp(3.25rem,15.5vw,5.5rem)] leading-[0.9] font-extrabold tracking-[-0.01em] md:text-[clamp(3.5rem,8.5vw,7rem)]">
            <span className="line-mask">
              <span className="line-rise">John Mark</span>
            </span>
            <span className="line-mask pl-[0.6em]">
              <span
                className="line-rise"
                style={{ '--reveal-delay': '90ms' } as React.CSSProperties}
              >
                Pabelico
              </span>
            </span>
          </h1>

          <div className={`mt-8 md:mt-10 ${rise} delay-200`}>
            {shows.length ? (
              <div
                role="tablist"
                aria-label="What I do"
                onKeyDown={onKeyDown}
                className="flex flex-wrap gap-x-7"
              >
                {order.map((id) => (
                  <button
                    key={id}
                    id={`feed-${id}`}
                    type="button"
                    role="tab"
                    aria-selected={feed === id}
                    aria-controls="feed-panel"
                    tabIndex={feed === id ? 0 : -1}
                    onClick={() => take(id)}
                    onPointerEnter={() => setArmed(true)}
                    onFocus={() => setArmed(true)}
                    className="group/tab flex min-h-11 cursor-pointer items-center gap-2.5 rounded-sm font-display text-xl font-semibold tracking-tight text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 aria-selected:text-foreground sm:text-2xl"
                  >
                    {/* The lamp on the button: lit for the feed that's on. */}
                    <span
                      aria-hidden
                      className="size-2.5 rounded-full border border-current transition-[background-color,border-color,box-shadow] group-aria-selected/tab:border-signal group-aria-selected/tab:bg-signal group-aria-selected/tab:shadow-[0_0_12px_var(--color-signal)]"
                    />
                    {feeds[id].tab}
                  </button>
                ))}
              </div>
            ) : (
              <p className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                {feeds.dev.tab}
              </p>
            )}
            <div
              id="feed-panel"
              role={shows.length ? 'tabpanel' : undefined}
              aria-labelledby={shows.length ? `feed-${feed}` : undefined}
            >
              {/* Both are laid in the same spot and one is shown, so the
                  block is as tall as the longer one and nothing below jumps. */}
              <div className="mt-3 grid max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
                {(shows.length ? order : order.slice(0, 1)).map((id) => (
                  <p
                    key={id}
                    aria-hidden={feed !== id}
                    className={cn(
                      'col-start-1 row-start-1',
                      feed !== id
                        ? 'invisible'
                        : cut &&
                            'motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-300'
                    )}
                  >
                    {feeds[id].blurb}
                  </p>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={cta.href}
                  className={cn(buttonVariants({
                    size: 'lg',
                    className: 'glass-rim rounded-full px-6 font-semibold shadow-lg shadow-signal/20',
                  }))}
                >
                  {cta.text}
                </Link>
                {SHOW_RESUME && (
                  <a
                    href="/resume.pdf"
                    download="John-Mark-Pabelico-Resume.pdf"
                    className={cn(buttonVariants({
                      size: 'lg',
                      variant: 'outline',
                      className: 'glass rounded-full bg-transparent px-6 dark:bg-transparent',
                    }))}
                  >
                    <Download aria-hidden />
                    Download resume
                  </a>
                )}
                <Link
                  href="#contact"
                  className={cn(
                    buttonVariants({ size: 'lg', variant: 'outline' }),
                    'glass rounded-full bg-transparent px-6 font-semibold shadow-lg shadow-black/5 dark:bg-transparent dark:shadow-black/30'
                  )}
                >
                  Contact me
                </Link>
              </div>
            </div>
            <SocialRow />
          </div>
        </div>

        <PhotoCard
          showResume={SHOW_RESUME}
          shows={armed ? shows : []}
          live={feed === 'live'}
        />
      </div>
    </section>
  );
}
