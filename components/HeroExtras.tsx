import { socials } from '@/lib/socials';

// A fine, still film grain: SVG noise drawn once and tiled. Black specks on
// the light theme, inverted to white specks on the dark one.
const grain =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export function HeroBackdrop() {
  return (
    // Fades out toward the bottom, so the grain doesn't stop at a hard edge.
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [mask-image:linear-gradient(to_bottom,black_60%,transparent)] dark:opacity-[0.12] dark:invert"
      style={{ backgroundImage: grain }}
    />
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
          className="flex size-11 items-center justify-center rounded-full border glass text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
        >
          <Icon className="size-5" />
        </a>
      ))}
    </nav>
  );
}
