import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

// Top of every page below the home page. `details` sit in a column on the
// right on wide screens, and in a row under the title on phones.
export function PageHeader({
  back,
  title,
  details,
  children,
}: {
  back: { href: string; label: string };
  title: string;
  details?: { label: string; value: React.ReactNode }[];
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-5 pt-10 pb-16 sm:px-8 sm:pt-14">
      <Link
        href={back.href}
        className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        {back.label}
      </Link>
      <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-start">
        <div className="space-y-6">
          <h1 className="max-w-[16ch] font-display text-5xl leading-[0.95] font-extrabold tracking-[-0.025em] text-balance sm:text-7xl">
            {title}
          </h1>
          {children}
        </div>
        {details && details.length > 0 && (
          <dl className="flex flex-wrap gap-x-8 gap-y-4 border-t pt-5 text-sm md:flex-col md:border-t-0 md:border-l md:pt-2 md:pl-8">
            {details.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="mt-0.5 font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
}
