import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { TechTags } from '@/components/TechTags';
import type { Project } from '@/lib/projects';

// Large-type project index, each row with its picture beside it (below it on
// phones). The whole row opens the case study; the other links sit above that.
export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="mt-10 border-t">
      {projects.map(({ title, description, image, tags, links }) => {
        const { caseStudy, demo, github } = links;
        const main = caseStudy ?? demo ?? github ?? '#';
        const extra = [
          demo && demo !== main && { href: demo, text: 'Live demo' },
          github && github !== main && { href: github, text: 'Source code' },
        ].filter((link) => !!link);
        return (
          <li
            key={title}
            className="group relative grid gap-7 border-b py-8 sm:py-10 md:grid-cols-[1.25fr_1fr] md:items-center md:gap-12"
          >
            <div>
              <h3 className="font-display text-4xl font-bold tracking-[-0.03em] sm:text-6xl">
                {/* Stretched over the row, so the picture is clickable too.
                    The words move inside the link: moving the link or the
                    heading would shrink the stretched area to fit them. */}
                <Link
                  href={main}
                  className="rounded-sm after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-2 motion-reduce:transition-none">
                    {title}
                  </span>
                </Link>
              </h3>
              <p className="mt-3 max-w-[60ch] text-muted-foreground">{description}</p>
              <TechTags tags={tags} />
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
                {main === caseStudy && (
                  <span className="underline decoration-signal decoration-2 underline-offset-8">
                    Read the case study
                  </span>
                )}
                {extra.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="relative z-10 inline-flex min-h-11 items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.text}
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                ))}
              </div>
            </div>
            <Reveal className="wipe relative aspect-video overflow-hidden rounded-xl border bg-[#09090b]">
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 768px) 480px, 100vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
              />
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
