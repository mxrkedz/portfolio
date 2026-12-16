import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';

// Turn on once public/resume.pdf is the real resume, not the sample.
const SHOW_RESUME: boolean = false;

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-3.5rem)] w-full items-center overflow-hidden bg-white dark:bg-zinc-950 py-16"
    >
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="container relative z-10 mx-auto w-full px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          <div className="flex flex-col justify-center space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <div className="mx-auto lg:mx-0 flex w-fit items-center gap-2 rounded-full border border-green-600 bg-green-50/50 dark:border-zinc-800 dark:bg-zinc-900/50 px-3 py-1 text-xs font-medium text-green-700 dark:text-green-400 pointer-events-none">
                <span className="relative flex h-2 w-2">
                  <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Available for new projects!
              </div>
              <p className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-300 sm:text-3xl">
                Hi, I&apos;m
              </p>
              <h1 className="mx-auto w-fit lg:mx-0 text-4xl font-bold tracking-tighter bg-gradient-to-r from-cyan-600 to-emerald-600 bg-clip-text text-transparent dark:from-cyan-400 dark:to-emerald-400 sm:text-5xl lg:text-4xl xl:text-5xl 2xl:text-6xl">
                John Mark Pabelico
              </h1>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-300 sm:text-3xl">
                Full Stack Web Developer
              </h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mx-auto lg:mx-0">
                I craft modern, responsive web applications with a focus on
                clean design and seamless user experiences. I also freelance
                in event production. Let&apos;s build something amazing together!
              </p>
            </div>
            <div className="flex flex-col gap-3 min-[400px]:flex-row justify-center lg:justify-start">
              <Link href="#projects" className={buttonVariants({ size: 'lg' })}>
                View Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
              {SHOW_RESUME && (
                <a
                  href="/resume.pdf"
                  download="John-Mark-Pabelico-Resume.pdf"
                  className={buttonVariants({
                    size: 'lg',
                    variant: 'outline',
                    className: 'border-zinc-300 dark:border-zinc-700',
                  })}
                >
                  Download Resume
                  <Download className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[500px] aspect-square lg:mr-0">
            <div className="relative h-full w-full overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/50 shadow-2xl">
              <Image
                src="/profile.JPG"
                alt="John Mark Pabelico"
                fill
                sizes="(max-width: 548px) 100vw, 500px"
                className="object-cover object-center"
                style={{ objectPosition: 'center 20%' }}
                loading="eager"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60"></div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white dark:from-zinc-950 to-transparent"></div>
    </section>
  );
}
