'use client';

import { Button } from '@/components/ui/button';

export default function Error({ retry }: { retry: () => void }) {
  return (
    <main id="main" tabIndex={-1} className="container mx-auto flex min-h-[70vh] flex-col items-start justify-center gap-6 px-6 lg:px-8">
      <h1 className="text-4xl font-bold sm:text-5xl">Something went wrong</h1>
      <p className="max-w-md text-lg text-muted-foreground">
        This page didn&apos;t load. Try again in a moment.
      </p>
      <Button size="lg" onClick={retry}>
        Try again
      </Button>
    </main>
  );
}
