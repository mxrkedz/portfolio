'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import {
  ArrowUp,
  CalendarDays,
  FolderOpen,
  House,
  Mail,
  Moon,
  Sun,
  UserRound,
} from 'lucide-react';

import { Button, buttonVariants } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

// Menu rows arrive one after another.
const slideIn =
  'motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-6 motion-safe:duration-300 fill-mode-both';

// Past this many pixels of scrolling, the top bar is gone and the dock rises.
const DOCK_AT = 120;
// The dock and the back-to-top button slide up from below the screen.
const rise =
  'transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none';
const away = 'translate-y-[150%] opacity-0 motion-reduce:translate-y-0';

export default function Navbar({ showEvents }: { showEvents?: boolean }) {
  const { setTheme, resolvedTheme } = useTheme();
  // Section chosen in the mobile menu; focus moves into it instead of back to the toggle.
  const chosen = React.useRef<HTMLElement | null>(null);
  const choose = (href: string) => {
    const id = href.split('#')[1];
    const section = id ? document.getElementById(id) : null;
    if (section) section.tabIndex = -1;
    chosen.current = section;
  };
  // On the home page, scroll ourselves: Next's Link doesn't when the address has
  // a query, and a plain anchor breaks Back. Elsewhere Link navigates as usual.
  const scrollHere = (event: React.MouseEvent) => {
    const { hash } = event.currentTarget as HTMLAnchorElement;
    const section =
      location.pathname === '/' && document.getElementById(hash.slice(1));
    const newTab =
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (!section || newTab) return;
    event.preventDefault();
    history.pushState(null, '', hash);
    section.scrollIntoView();
  };
  // Which home section is in view, to mark its link.
  const onHome = usePathname() === '/';
  const [active, setActive] = React.useState('');
  React.useEffect(() => {
    if (!onHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      // A thin line a little above the middle of the screen.
      { rootMargin: '-40% 0px -55% 0px' }
    );
    for (const section of document.querySelectorAll('section[id]')) {
      observer.observe(section);
    }
    return () => observer.disconnect();
  }, [onHome]);
  const [docked, setDocked] = React.useState(false);
  React.useEffect(() => {
    const update = () => setDocked(window.scrollY > DOCK_AT);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  const pathname = usePathname();
  // On the home page Events scrolls to its section (when there is one);
  // everywhere else it opens the events page.
  const navLinks = [
    { name: 'Home', href: '/#home', Icon: House },
    { name: 'About', href: '/#about', Icon: UserRound },
    { name: 'Projects', href: '/#projects', Icon: FolderOpen },
    ...(!onHome
      ? [{ name: 'Events', href: '/events', Icon: CalendarDays }]
      : showEvents
        ? [{ name: 'Events', href: '/#events', Icon: CalendarDays }]
        : []),
  ];
  // Marks the link for where we are: a home section, or the events pages.
  const current = (href: string) =>
    (onHome && href === `/#${active}`) ||
    (href === '/events' && pathname.startsWith('/events'))
      ? ('location' as const)
      : undefined;

  const toggleTheme = () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  // Back to the top; focus goes to the page too, so the next Tab starts there.
  const toTop = () => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    document.getElementById('main')?.focus({ preventScroll: true });
  };
  const dockLink =
    'group/dock flex h-10 min-w-10 items-center justify-center rounded-full px-[0.6875rem] text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground aria-[current]:bg-signal/25 aria-[current]:text-foreground';
  // The name of the section you're in opens out beside its icon. Not on
  // phones, where the dock would reach the back-to-top button.
  const dockLabel =
    'hidden grid-cols-[0fr] transition-[grid-template-columns] duration-300 ease-out motion-reduce:transition-none group-aria-[current]/dock:grid-cols-[1fr] sm:grid';

  return (
    <>
      {/* A floating bar at the top of the page. It scrolls away with the page;
          the dock below takes over. The header is see-through, so the hero's
          grain shows around the bar. */}
      <header className="pointer-events-none relative z-50 h-18 w-full px-3 pt-4 sm:px-5">
        <div className="pointer-events-auto glass relative mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full border pr-2 pl-5 shadow-lg shadow-black/10 dark:shadow-black/40">
          {/* Logo */}
          <div className="flex items-center">
            <Link
              href="/"
              className="flex items-center gap-2 font-logo text-xl font-thin uppercase tracking-wide"
            >
              <Image
                src="/logo.png"
                alt=""
                width={30}
                height={38}
                className="dark:invert"
                loading="eager"
              />
              <span>MXRKEDZ</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main"
            className="hidden md:flex items-center gap-8 text-sm font-medium"
          >
            {navLinks.map(({ name, href }) => (
              <Link
                key={name}
                href={href}
                onClick={scrollHere}
                aria-current={current(href)}
                className="py-1 text-muted-foreground underline-offset-8 transition-colors hover:text-foreground aria-[current]:text-foreground aria-[current]:underline aria-[current]:decoration-signal aria-[current]:decoration-2"
              >
                {name}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions (Theme + Contact) */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="rounded-full"
            >
              <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>

            <Link
              href="/#contact"
              onClick={scrollHere}
              className={cn(buttonVariants({ size: 'lg' }), 'glass-rim rounded-full px-5 font-semibold')}
            >
              Contact Me
            </Link>
          </div>

          {/* Mobile Actions (Theme + Burger Menu) */}
          <div className="flex items-center gap-2 md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
            >
              <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
  
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button variant="ghost" size="icon" className="rounded-full" />}
              >
                {/* Three lines that fold into a cross while the menu is open. */}
                <span aria-hidden className="relative block h-3.5 w-5">
                  <span className="absolute left-0 h-0.5 rounded-full bg-current transition-all duration-300 motion-reduce:transition-none top-0 w-5 group-aria-expanded/button:top-1.5 group-aria-expanded/button:rotate-45" />
                  <span className="absolute left-0 h-0.5 rounded-full bg-current transition-all duration-300 motion-reduce:transition-none top-1.5 w-3.5 group-hover/button:w-5 group-aria-expanded/button:opacity-0" />
                  <span className="absolute left-0 h-0.5 rounded-full bg-current transition-all duration-300 motion-reduce:transition-none top-3 w-5 group-aria-expanded/button:top-1.5 group-aria-expanded/button:-rotate-45" />
                </span>
                <span className="sr-only">Toggle menu</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                finalFocus={() => {
                  const section = chosen.current;
                  chosen.current = null;
                  if (!section) return true;
                  // Focused here: Base UI would pick the first link inside instead.
                  section.focus({ preventScroll: true });
                  return false;
                }}
                sideOffset={14}
                className="glass relative w-[calc(100vw-2.5rem)] max-w-xs rounded-3xl border bg-background/50 p-2 shadow-2xl ring-0 duration-300 data-closed:duration-200"
              >
                {navLinks.map((link, index) => (
                  <DropdownMenuItem
                    key={link.name}
                    className={cn('cursor-pointer text-base font-semibold', slideIn)}
                    style={{ animationDelay: `${80 + index * 60}ms` }}
                    render={<Link href={link.href} />}
                    onClick={(event) => {
                      choose(link.href);
                      scrollHere(event);
                    }}
                  >
                    {link.name}
                  </DropdownMenuItem>
                ))}
                <DropdownMenuItem
                  className={cn(
                    buttonVariants(),
                    'glass-rim mt-1 h-11 w-full cursor-pointer justify-center rounded-full font-bold focus:bg-primary/80 focus:text-primary-foreground',
                    slideIn
                  )}
                  style={{ animationDelay: `${80 + navLinks.length * 60}ms` }}
                  render={<Link href="/#contact" />}
                  onClick={(event) => {
                    choose('/#contact');
                    scrollHere(event);
                  }}
                >
                  Contact Me
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* The dock: once the top bar has scrolled away, an icon bar rises at the
          bottom of the screen, on phones too. Only places to go: the theme
          switch stays in the top bar, and Home is the back-to-top button.
          Hidden, both are inert, so Tab skips them. */}
      <div
        inert={!docked}
        className={cn(
          'pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-3',
          rise,
          docked ? 'translate-y-0 opacity-100' : away
        )}
      >
        <nav
          aria-label="Quick"
          className="pointer-events-auto glass flex h-14 items-center gap-1 rounded-full border px-2 shadow-xl shadow-black/15 dark:shadow-black/50"
        >
          {navLinks.slice(1).map(({ name, href, Icon }) => (
            <Link
              key={name}
              href={href}
              onClick={scrollHere}
              aria-label={name}
              title={name}
              aria-current={current(href)}
              className={dockLink}
            >
              <Icon className="size-[1.15rem] shrink-0" aria-hidden />
              <span aria-hidden className={dockLabel}>
                <span className="overflow-hidden text-sm font-semibold whitespace-nowrap">
                  <span className="pr-0.5 pl-2">{name}</span>
                </span>
              </span>
            </Link>
          ))}
          <Link
            href="/#contact"
            onClick={scrollHere}
            aria-label="Contact Me"
            title="Contact Me"
            className="glass-rim ml-1 flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md shadow-signal/25 transition-colors hover:bg-primary/80"
          >
            <Mail className="size-[1.15rem]" aria-hidden />
          </Link>
        </nav>
      </div>

      {/* Back to top: its own glass button in the bottom right corner, level
          with the dock. */}
      <button
        type="button"
        inert={!docked}
        onClick={toTop}
        title="Back to top"
        className={cn(
          'glass fixed right-4 bottom-5 z-50 flex size-12 items-center justify-center rounded-full border text-muted-foreground shadow-xl shadow-black/15 transition-colors hover:text-foreground sm:right-6 dark:shadow-black/50',
          rise,
          docked ? 'translate-y-0 opacity-100' : away
        )}
      >
        <ArrowUp className="size-5" aria-hidden />
        <span className="sr-only">Back to top</span>
      </button>
    </>
  );
}
