import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, FolderGit2 } from 'lucide-react';
import { IconBrandGithub } from '@tabler/icons-react';
import { Badge } from '@/components/ui/badge';

type ProjectLinks = { demo?: string; github?: string; caseStudy?: string };

const linkClass =
  'inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors';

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
    {
      title: 'Taguig Linguistic Exchange',
      description:
        'A feature-rich language application boasting real-time chat, AI speech, and gamified progress tracking.',
      image: '/TLEX.png',
      tags: [
        'React.js',
        'Vite',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'Supabase',
        'JWT',
        'Hugging Face',
      ],

      links: {},
    },
    {
      title: 'Mokidex',
      description:
        'Mokidex is a specialized real-time market dashboard and portfolio tracker designed for the Moku ecosystem on the Ronin Network.',
      image: '/Mokidex.png',
      tags: [
        'Next.js',
        'Typescript',
        'Tailwind CSS',
        'Shadcn UI',
        'Ronin GraphQL API',
        'CoinGecko API',
      ],

      links: {
        demo: 'https://mokidex.vercel.app/',
        github: 'https://github.com/mxrkedz/mokidex',
      },
    },
  ];

  return (
    <section
      id="projects"
      className="relative w-full bg-white dark:bg-zinc-950 py-24 border-b border-zinc-200 dark:border-zinc-800"
    >
      <div className="container mx-auto px-6 lg:px-8">
        <div className="mb-16 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
              Projects
            </h2>
            <div className="h-1 w-20 rounded bg-black dark:bg-gradient-to-r dark:from-cyan-400 dark:to-emerald-400"></div>
            <p className="max-w-2xl text-muted-foreground text-lg">
              A collection of personal experiments and professional client
              projects.
            </p>
          </div>

          {/* <Button
            variant="outline"
            className="border-zinc-800 bg-zinc-950 text-zinc-300 hover:bg-zinc-900 hover:text-cyan-400 hidden md:flex"
          >
            View All Archive
          </Button> */}
        </div>
        <div className="grid gap-8 md:grid-cols-2">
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
                className="group relative flex flex-col overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-900/30 transition-all duration-300 hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-zinc-100/50 dark:hover:bg-zinc-900/50 hover:shadow-2xl hover:shadow-blue-900/10 dark:hover:shadow-cyan-900/10"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-950">
                  <div className="absolute inset-0 bg-zinc-200/50 dark:bg-zinc-800/50 flex items-center justify-center text-zinc-400 dark:text-zinc-700">
                    <FolderGit2 className="w-12 h-12 opacity-20" />
                  </div>
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Mouse shortcut to the links below, so hidden from touch,
                      keyboard and screen readers. */}
                  {actions.length > 0 && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center gap-4 bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [@media(hover:none)]:hidden"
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
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex-1 space-y-4">
                    <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                      {project.title}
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
                    <div className="mt-8 flex flex-wrap gap-x-6 border-t border-zinc-200 dark:border-zinc-800 pt-4">
                      {actions.map(({ href, text, label, Icon, external }) => (
                        <Link
                          key={href}
                          href={href}
                          target={external ? '_blank' : undefined}
                          aria-label={`${label} ${project.title}`}
                          className={linkClass}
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
