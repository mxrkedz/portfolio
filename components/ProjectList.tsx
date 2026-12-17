'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { TechTags } from '@/components/TechTags';
import type { Project } from '@/lib/projects';

// Large-type project index. With a mouse, a preview follows the cursor over a
// row; touch screens show no picture. The tech stack
// sits in a column on the right on wide screens.
export function ProjectList({ projects }: { projects: Project[] }) {
  const [hover, setHover] = useState<{ image: string; x: number; y: number }>();

  return (
    <>
      <ul className="mt-10 border-t">
        {projects.map(({ title, description, image, tags, links }) => {
          const { caseStudy, demo, github } = links;
          const main = caseStudy ?? demo ?? github ?? '#';
          const extra = [
            demo && demo !== main && { href: demo, text: 'Live demo' },
            github && github !== main && { href: github, text: 'Source code' },
          ].filter((link) => !!link);
          return (
            <li key={title} className="border-b py-7 sm:py-9">
              <Link
                href={main}
                onPointerMove={(event) => {
                  if (event.pointerType !== 'mouse') return;
                  setHover({ image, x: event.clientX, y: event.clientY });
                }}
                onPointerLeave={() => setHover(undefined)}
                className="group block"
              >
                <span className="grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-start">
                  <span className="block">
                    <h3 className="font-display text-4xl font-bold tracking-[-0.03em] transition-transform duration-300 group-hover:translate-x-2 sm:text-6xl">
                      {title}
                    </h3>
                    <p className="mt-3 max-w-[60ch] text-muted-foreground">{description}</p>
                  </span>
                  <span className="block md:pt-2">
                    <span className="block text-sm text-muted-foreground">Built with</span>
                    <TechTags tags={tags} />
                  </span>
                </span>
              </Link>
              {extra.length > 0 && (
                <div className="mt-4 flex gap-5 text-sm font-semibold">
                  {extra.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                      {link.text}
                    </a>
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {hover && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-40 hidden aspect-video w-80 overflow-hidden rounded-xl bg-[#09090b] shadow-2xl motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 md:[@media(hover:hover)]:block"
          style={{ left: hover.x + 24, top: hover.y - 90 }}
        >
          <Image src={hover.image} alt="" fill sizes="320px" className="object-contain" />
        </div>
      )}
    </>
  );
}
