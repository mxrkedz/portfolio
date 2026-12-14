import { SectionHeading } from '@/components/SectionHeading';
import { CalendarDays, Mail } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { bookingUrl, email, socials } from '@/lib/socials';

export function Contact() {
  return (
    <section
      id="contact"
      className="relative w-full bg-white dark:bg-zinc-950 py-16 md:py-24"
    >
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <SectionHeading>Let&apos;s Work Together</SectionHeading>
            <p className="max-w-md text-zinc-700 dark:text-zinc-400 text-lg leading-relaxed">
              Have a project in mind or just want to say hi? I&apos;m currently
              open to new opportunities.
            </p>
          </div>

          <div className="space-y-8 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/20 p-5 shadow-2xl sm:p-8">
            {bookingUrl && (
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                  Book a meeting
                </h3>
                <p className="text-zinc-700 dark:text-zinc-400">
                  Pick a time that is open on my calendar.
                </p>
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ size: 'lg', className: 'w-full' })}
                >
                  <CalendarDays className="h-4 w-4" />
                  Choose a date
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            )}

            <div className="space-y-3">
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                Email me
              </h3>
              <a
                href={`mailto:${email}`}
                className="flex min-h-11 items-center gap-3 break-all text-sm sm:text-base text-zinc-700 underline-offset-4 hover:text-cyan-700 hover:underline dark:text-zinc-300 dark:hover:text-cyan-400"
              >
                <Mail className="h-5 w-5 shrink-0" />
                {email}
              </a>
            </div>

            <div className="space-y-3">
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                Find me online
              </h3>
              <div className="flex flex-wrap gap-4">
                {socials
                  .filter(({ name }) => name !== 'Email')
                  .map(({ name, href, Icon }) => (
                    <a
                      key={name}
                      href={href}
                      aria-label={name}
                      className="flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900 transition-all hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-700 dark:hover:text-cyan-400 text-zinc-600 dark:text-zinc-400"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
