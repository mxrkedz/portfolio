import { SectionHeading } from '@/components/SectionHeading';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { IconBrandGithub } from '@tabler/icons-react';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type ProjectLinks = { demo?: string; github?: string; caseStudy?: string };

export function Projects() {
  const projects = [
    {
      title: 'Event Resource System',
      description:
        'Automates applications, bookings, contracts and payment tracking for event staffing. A personal project, tested as a pilot.',
      image: '/projects/event-resource-system/cover.svg',
      tags: ['n8n', 'Google Sheets', 'Google Forms', 'Apps Script', 'Gmail'],

      links: {
        caseStudy: '/projects/event-resource-system',
      },
    },
  ];

  // A lone card sits image-beside-text so it fills the row.
  const single = projects.length === 1;

  return (
    <section
      id="projects"
      className="relative w-full bg-white dark:bg-zinc-950 py-16 md:py-24 border-b border-zinc-200 dark:border-zinc-800"
    >
      <div className="container mx-auto px-6 lg:px-8">
        <div className="mb-16 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-4">
            <SectionHeading>Projects</SectionHeading>
            <p className="max-w-2xl text-muted-foreground text-lg">
              Things I have built.
            </p>
          </div>

          {/* <Button
            variant="outline"
            className="border-zinc-800 bg-zinc-950 text-zinc-300 hover:bg-zinc-900 hover:text-cyan-400 hidden md:flex"
          >
            View All Archive
          </Button> */}
        </div>
        <div className={cn('grid gap-8', !single && 'md:grid-cols-2')}>
          {projects.map((project, index) => {
            const { demo, github, caseStudy } = project.links as ProjectLinks;
            const actions = [
              demo && {
                href: demo,
                text: 'Live demo',
                label: 'Live demo of',
                Icon: ArrowUpRight,
                external: true,
              },
              github && {
                href: github,
                text: 'Source code',
                label: 'Source code of',
                Icon: IconBrandGithub,
                external: true,
              },
              caseStudy && {
                href: caseStudy,
                text: 'Read case study',
                label: 'Read case study:',
                Icon: BookOpen,
                external: false,
              },
            ].filter((action) => !!action);
            return (
              <div
                key={index}
                className={cn(
                  'group relative flex flex-col overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-900/30 transition-all duration-300 hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-zinc-100/50 dark:hover:bg-zinc-900/50 hover:shadow-2xl hover:shadow-cyan-900/10 dark:hover:shadow-cyan-900/10',
                  single && 'lg:flex-row'
                )}
              >
                <div
                className={cn(
                  // The cover art's own background, so no edge shows around it.
                  'group/image relative aspect-video w-full overflow-hidden bg-[#09090b]',
                  single && 'lg:w-1/2 lg:shrink-0'
                )}
              >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-contain transition-transform duration-500 group-hover/image:scale-105"
                  />
                  {/* Mouse shortcut to the links below, so hidden from touch,
                      keyboard and screen readers. */}
                  {actions.length > 0 && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center gap-4 bg-black/60 opacity-0 transition-opacity duration-300 group-hover/image:opacity-100 [@media(hover:none)]:hidden"
                    >
                      {actions.map(({ href, text, Icon, external }) => (
                        <Link
                          key={href}
                          href={href}
                          target={external ? '_blank' : undefined}
                          tabIndex={-1}
                          title={text}
                          className="rounded-full border border-zinc-300 bg-white p-3 text-zinc-950 shadow-lg transition-transform hover:scale-110 hover:bg-cyan-400"
                        >
                          <Icon className="h-5 w-5" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-center p-6">
                  <div className={cn('space-y-4', !single && 'flex-1')}>
                    <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                      {actions[0] ? (
                        <Link
                          href={actions[0].href}
                          target={actions[0].external ? '_blank' : undefined}
                          className="transition-colors hover:text-cyan-600 dark:hover:text-cyan-400"
                        >
                          {project.title}
                        </Link>
                      ) : (
                        project.title
                      )}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="bg-zinc-100 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 text-zinc-700 dark:text-zinc-400 px-2 py-0.5 text-xs font-normal"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  {actions.length > 0 && (
                    <div className="mt-8 flex flex-wrap gap-3 border-t border-zinc-200 dark:border-zinc-800 pt-4">
                      {actions.map(({ href, text, label, Icon, external }) => (
                        <Link
                          key={href}
                          href={href}
                          target={external ? '_blank' : undefined}
                          aria-label={`${label} ${project.title}`}
                          className={buttonVariants({
                            variant: 'outline',
                            size: 'lg',
                            className: 'border-zinc-300 dark:border-zinc-700',
                          })}
                        >
                          {text}
                          <Icon className="h-4 w-4" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        {/* <div className="mt-12 flex justify-center md:hidden">
          <Button
            variant="outline"
            className="w-full border-zinc-800 bg-zinc-950 text-zinc-300"
          >
            View All Archive
          </Button>
        </div> */}
      </div>
    </section>
  );
}
