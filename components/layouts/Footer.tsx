import Link from 'next/link';
import { socials } from '@/lib/socials';

export function Footer() {
  return (
    // Extra room at the bottom, so the dock never covers the footer.
    <footer className="w-full border-t pb-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} John Mark Pabelico
        </p>
        <nav aria-label="Social links" className="flex gap-1">
          {socials.map(({ name, href, Icon }) => (
            <Link
              key={name}
              href={href}
              aria-label={name}
              className="flex h-11 w-11 items-center justify-center text-muted-foreground hover:text-foreground"
            >
              <Icon className="h-5 w-5" />
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
