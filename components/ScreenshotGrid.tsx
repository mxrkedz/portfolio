'use client';

import { useCallback, useRef, useState } from 'react';
import Image from 'next/image';
import { ImageViewer, type ViewerImage } from '@/components/ImageViewer';
import { cn } from '@/lib/utils';

export type Screenshot = ViewerImage & { caption: string; wide?: boolean };

// Screenshots in frames filled with their own edge colour. `wide` spans both
// columns at its natural shape. Selecting one opens it in the image viewer.
export function ScreenshotGrid({ shots, label }: { shots: Screenshot[]; label: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const frames = useRef<(HTMLButtonElement | null)[]>([]);
  const thumb = useCallback((i: number) => frames.current[i], []);

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {shots.map((shot, i) => (
          <figure key={shot.src} className={cn('space-y-3', shot.wide && 'md:col-span-2')}>
            <button
              ref={(el) => {
                frames.current[i] = el;
              }}
              type="button"
              onClick={() => setIndex(i)}
              style={{ background: shot.background }}
              className={cn(
                'group flex w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-xl border p-4 transition-colors hover:border-foreground/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:p-6',
                !shot.wide && 'aspect-[4/3]'
              )}
            >
              <Image
                src={shot.src}
                width={shot.width}
                height={shot.height}
                alt={shot.alt}
                sizes={shot.wide ? '(min-width: 1152px) 1056px, 100vw' : '(min-width: 768px) 520px, 100vw'}
                // Sized by the frame, not the file: on high-DPI screens the
                // browser picks a version wider than the file and would
                // otherwise show it at a fraction of the frame.
                className={cn(
                  'transition-transform duration-500 group-hover:scale-[1.02]',
                  shot.wide ? 'h-auto w-full' : 'size-full object-contain'
                )}
              />
            </button>
            <figcaption className="text-sm text-muted-foreground">{shot.caption}</figcaption>
          </figure>
        ))}
      </div>

      <ImageViewer
        label={label}
        images={shots}
        index={index}
        onChange={setIndex}
        onClose={() => setIndex(null)}
        thumb={thumb}
      />
    </>
  );
}
