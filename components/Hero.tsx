import Link from 'next/link';
import { Download } from 'lucide-react';
import { HeroBackdrop, SocialRow } from '@/components/HeroExtras';
import { PhotoCard } from '@/components/PhotoCard';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Turn on once public/resume.pdf is the real resume, not the sample.
const SHOW_RESUME: boolean = false;

// Each line rises in turn. Text only moves, so it paints at once.
const rise =
  'motion-safe:animate-in motion-safe:slide-in-from-bottom-6 motion-safe:duration-700 fill-mode-both';

export function Hero() {
  return (
    <section
      id="home"
      // Pulled up under the floating nav, so the grain runs behind it.
      className="relative isolate -mt-18 flex min-h-svh w-full flex-col pt-34 pb-16"
    >
      <HeroBackdrop />
      <div className="mx-auto my-auto grid w-full max-w-6xl items-center px-5 sm:px-8 gap-8 md:grid-cols-[1.35fr_1fr] md:gap-10 lg:gap-16">
        <div className="text-center md:text-left">
          <h1 className="font-display text-[clamp(3.25rem,14vw,5rem)] md:text-[clamp(3.5rem,8.5vw,7rem)] leading-[0.88] font-extrabold tracking-[-0.045em]">
            <span className={`block ${rise} delay-75`}>John Mark</span>
            <span className={`block text-muted-foreground md:pl-[0.6em] ${rise} delay-150`}>
              Pabelico
            </span>
          </h1>

          <div className={`mt-8 md:mt-10 ${rise} delay-200`}>
            <p className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Full Stack Web Developer
            </p>
            <p className="mx-auto mt-3 max-w-[52ch] md:mx-0 text-lg leading-relaxed text-muted-foreground">
              I craft modern, responsive web applications with a focus on clean
              design and seamless user experiences. I also freelance in event
              production. Let&apos;s build something amazing together!
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
              <Link
                href="#projects"
                className={cn(buttonVariants({
                  size: 'lg',
                  className: 'glass-rim rounded-full px-6 font-semibold shadow-lg shadow-signal/20',
                }))}
              >
                See my work
              </Link>
              {SHOW_RESUME && (
                <a
                  href="/resume.pdf"
                  download="John-Mark-Pabelico-Resume.pdf"
                  className={cn(buttonVariants({
                    size: 'lg',
                    variant: 'outline',
                    className: 'glass rounded-full bg-transparent px-6 dark:bg-transparent',
                  }))}
                >
                  <Download aria-hidden />
                  Download resume
                </a>
              )}
              <Link
                href="#contact"
                className={cn(
                  buttonVariants({ size: 'lg', variant: 'outline' }),
                  'glass rounded-full bg-transparent px-6 font-semibold shadow-lg shadow-black/5 md:hidden dark:bg-transparent dark:shadow-black/30'
                )}
              >
                Contact Me
              </Link>
            </div>
            <SocialRow />
          </div>
        </div>

        <PhotoCard showResume={SHOW_RESUME} />
      </div>
    </section>
  );
}
