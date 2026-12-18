import { Reveal } from '@/components/Reveal';

export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl">
      <Reveal as="span" className="cue">
        <span>{children}</span>
      </Reveal>
    </h2>
  );
}
