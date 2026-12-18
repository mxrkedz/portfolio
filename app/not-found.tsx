import Link from 'next/link';
import { Footer } from '@/components/layouts/Footer';
import Navbar from '@/components/layouts/Navbar';
import { buttonVariants } from '@/components/ui/button';

export const metadata = { title: 'Page not found - John Mark Pabelico' };

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="mx-auto flex w-full max-w-6xl min-h-[70vh] flex-col items-start justify-center gap-6 px-5 sm:px-8">
        <h1 className="font-display text-5xl font-extrabold tracking-[-0.025em] sm:text-7xl">Page not found</h1>
        <p className="max-w-md text-lg text-muted-foreground">
          This page doesn&apos;t exist or has been removed.
        </p>
        <Link href="/" className={buttonVariants({ size: 'lg' })}>
          Back to home
        </Link>
      </main>
      <Footer />
    </>
  );
}
