'use client';

import { useEffect, useRef } from 'react';

// How far up the screen the read line sits, and where reading starts.
const START = 0.85;
const END = 0.45;
// Words ahead of the read line that are part-lit, so the light has a soft edge.
const RAMP = 3;

// Text that reads like a teleprompter script: scrolling runs the script, each
// word lights as it is reached, and an arrow marks the line being read. With
// reduced motion, or no JavaScript, it is ordinary text.
export function Prompter({ text, className }: { text: string; className?: string }) {
  const script = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = script.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const words = [...el.querySelectorAll<HTMLElement>('[data-word]')];
    let frame = 0;

    const read = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const start = innerHeight * START;
      const end = innerHeight * END;
      const progress = Math.min(
        Math.max((start - box.top) / (box.height + start - end), 0),
        1
      );
      el.style.setProperty('--lit', String(progress * (words.length + RAMP)));
      const word = words[Math.min(Math.floor(progress * words.length), words.length - 1)];
      el.style.setProperty('--cue-y', `${word.offsetTop + word.offsetHeight / 2}px`);
      el.toggleAttribute('data-reading', progress > 0 && progress < 1);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(read);
    };

    read();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <p ref={script} className={`prompter ${className ?? ''}`}>
      <span aria-hidden className="prompter-cue" />
      {text.split(' ').map((word, i) => (
        <span key={i}>
          <span data-word style={{ '--i': i } as React.CSSProperties}>
            {word}
          </span>{' '}
        </span>
      ))}
    </p>
  );
}
