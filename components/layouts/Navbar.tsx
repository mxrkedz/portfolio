'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';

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

export default function Navbar({ showEvents }: { showEvents?: boolean }) {
  const { setTheme, resolvedTheme } = useTheme();
  // Section chosen in the mobile menu; focus moves into it instead of back to the toggle.
  const chosen = React.useRef<HTMLElement | null>(null);
  const choose = (href: string) => {
    const section = document.getElementById(href.split('#')[1]);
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
  const navLinks = [
    { name: 'Home', href: '/#home' },
    { name: 'About', href: '/#about' },
    { name: 'Projects', href: '/#projects' },
    ...(showEvents ? [{ name: 'Events', href: '/#events' }] : []),
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Logo */}
        <div className="flex items-center">
          <Link
            href="/"
            className="flex items-center gap-2 font-display text-lg font-bold tracking-tight"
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
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={scrollHere}
              aria-current={
                onHome && link.href === `/#${active}` ? 'location' : undefined
              }
              className="py-1 text-muted-foreground underline-offset-8 transition-colors hover:text-foreground aria-[current]:text-foreground aria-[current]:underline aria-[current]:decoration-signal aria-[current]:decoration-2"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions (Theme + Contact) */}
        <div className="hidden md:flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
            className="rounded-full"
          >
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          <Link
            href="/#contact"
            onClick={scrollHere}
            className={cn(buttonVariants({ size: 'lg' }), 'rounded-full px-5 font-semibold')}
          >
            Contact Me
          </Link>
        </div>

        {/* Mobile Actions (Theme + Burger Menu) */}
        <div className="flex items-center gap-2 md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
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
              className="w-[calc(100vw-2.5rem)] max-w-xs rounded-2xl p-2 shadow-2xl duration-300 data-closed:duration-200"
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
                  'mt-1 h-11 w-full cursor-pointer justify-center rounded-full font-bold focus:bg-primary/80 focus:text-primary-foreground',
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
  );
}
