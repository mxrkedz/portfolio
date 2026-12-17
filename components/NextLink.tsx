import Link from 'next/link';

// "Next event" / "Next project" at the bottom of a detail page.
export function NextLink({ label, href, title }: { label: string; href: string; title: string }) {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pb-20 sm:px-8">
      <Link href={href} className="group block border-t pt-8">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="mt-2 block font-display text-4xl font-bold tracking-[-0.03em] transition-transform duration-300 group-hover:translate-x-2 sm:text-6xl">
          {title}
        </span>
      </Link>
    </div>
  );
}
