import Link from 'next/link';
import Image from 'next/image';
import { socials } from '@/lib/socials';

export function Footer() {
  return (
    <footer className="w-full bg-zinc-950 border-t border-zinc-800">
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <Image
              src="/mxrkedz logo-black.svg"
              alt="MXRKEDZ.DEV Logo"
              width={24}
              height={24}
              className="h-6 w-6 invert"
            />
            <span className="text-lg font-bold tracking-tight text-zinc-100">
              MXRKEDZ
            </span>
          </div>
          <nav aria-label="Social links" className="flex gap-1">
            {socials.map(({ name, href, Icon }) => (
              <Link
                key={name}
                href={href}
                aria-label={name}
                className="flex h-11 w-11 items-center justify-center text-zinc-400 hover:text-white"
              >
                <Icon className="h-5 w-5" />
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-12 border-t border-zinc-900 pt-8">
          <p className="text-center text-xs leading-5 text-zinc-400">
            &copy; Copyright {new Date().getFullYear()}. Made by{' '}
            <span className="font-bold underline">John Mark Pabelico</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
