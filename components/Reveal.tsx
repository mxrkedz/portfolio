'use client';

import { useEffect, useRef } from 'react';

// Marks its element when it scrolls into view, for the .cue and .wipe
// animations in globals.css. Anything already on screen when the page loads
// is left alone, and so is everything when reduced motion is on.
export function Reveal({
  as: Tag = 'div',
  delay,
  className,
  children,
}: {
  as?: 'div' | 'span';
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.dataset.reveal = 'wait';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.reveal = 'go';
        observer.disconnect();
      },
      // A little way in, so the animation isn't over before it's seen.
      { rootMargin: '0px 0px -12% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement & HTMLSpanElement>}
      className={className}
      style={delay ? ({ '--reveal-delay': `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
