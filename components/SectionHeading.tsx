export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
      {children}
    </h2>
  );
}
