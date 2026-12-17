'use client';

import { Button } from '@/components/ui/button';

export default function Error({ retry }: { retry: () => void }) {
  return (
    <main id="main" tabIndex={-1} className="mx-auto flex w-full max-w-6xl min-h-[70vh] flex-col items-start justify-center gap-6 px-5 sm:px-8">
      <h1 className="font-display text-5xl font-extrabold tracking-[-0.04em] sm:text-7xl">Something went wrong</h1>
      <p className="max-w-md text-lg text-muted-foreground">
        This page didn&apos;t load. Try again in a moment.
      </p>
      <Button size="lg" onClick={retry}>
        Try again
      </Button>
    </main>
  );
}
