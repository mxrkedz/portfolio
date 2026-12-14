// Section title with its accent bar. Sits inside a `space-y-4` wrapper.
export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <>
      <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
        {children}
      </h2>
      <div className="h-1 w-20 rounded bg-gradient-to-r from-cyan-600 to-emerald-600 dark:from-cyan-400 dark:to-emerald-400"></div>
    </>
  );
}
