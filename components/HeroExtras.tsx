import { socials } from '@/lib/socials';

// A dot grid with drifting light. Phones get one yellow light behind the name;
// wider screens get a cluster of warm shades, each drifting at its own pace.
const light =
  'absolute -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl motion-safe:animate-[drift_9s_ease-in-out_infinite_alternate]';

// Placed inside the content column. Timing goes inline so each one moves apart.
const lights = [
  { className: 'left-[22%] top-[40%] size-[26rem] bg-signal opacity-20 dark:opacity-10', time: 11, delay: 0, reverse: false },
  { className: 'left-[40%] top-[75%] size-72 bg-[#ff9f43] opacity-15 dark:opacity-[0.08]', time: 14, delay: -4, reverse: true },
  { className: 'left-[60%] top-[20%] size-64 bg-[#ffe28a] opacity-25 dark:opacity-10', time: 9, delay: -2, reverse: false },
  { className: 'left-[80%] top-[52%] size-[24rem] bg-signal opacity-30 dark:opacity-15', time: 12, delay: 0, reverse: true },
  { className: 'left-[94%] top-[15%] size-56 bg-[#ff7a59] opacity-15 dark:opacity-[0.08]', time: 16, delay: -7, reverse: false },
];

export function HeroBackdrop() {
  return (
    // Fades out toward the bottom, so the lights don't stop at a hard edge.
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle,var(--border)_1.5px,transparent_1.5px)] bg-[size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]" />
      {/* Same width as the content, so the lights stay with their columns. */}
      <div className="relative mx-auto h-full max-w-6xl">
        <div className={`${light} top-[45%] left-1/2 size-80 bg-signal opacity-25 md:hidden dark:opacity-15`} />
        {lights.map(({ className, time, delay, reverse }) => (
          <div
            key={className}
            className={`${light} ${className} hidden md:block`}
            style={{
              animationDuration: `${time}s`,
              animationDelay: `${delay}s`,
              animationDirection: reverse ? 'alternate-reverse' : 'alternate',
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function SocialRow() {
  return (
    <nav aria-label="Social links" className="mt-6 flex justify-center gap-3 md:hidden">
      {socials.map(({ name, href, Icon }) => (
        <a
          key={name}
          href={href}
          aria-label={name}
          className="flex size-11 items-center justify-center rounded-full border bg-card text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
        >
          <Icon className="size-5" />
        </a>
      ))}
    </nav>
  );
}
