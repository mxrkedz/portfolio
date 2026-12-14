'use client';

import { SectionHeading } from '@/components/SectionHeading';
import { useState } from 'react';
import Link from 'next/link';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { socials } from '@/lib/socials';

const focusOnMount = (node: HTMLElement | null) => node?.focus();

// `required` lets a spaces-only value through; the API rejects it.
function rejectBlank({
  currentTarget: field,
}: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
  field.setCustomValidity(
    field.value && !field.value.trim() ? 'Please enter some text.' : ''
  );
}

export function Contact() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [sentBefore, setSentBefore] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isLoading) return;
    setIsLoading(true);
    setHasError(false);

    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Failed to send message');

      setIsSuccess(true);
    } catch (error) {
      console.error(error);
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section
      id="contact"
      className="relative w-full bg-white dark:bg-zinc-950 py-16 md:py-24"
    >
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2">
          <div className="flex flex-col space-y-8">
            <div className="space-y-4">
              <SectionHeading>Let&apos;s Work Together</SectionHeading>
              <p className="max-w-md text-zinc-700 dark:text-zinc-400 text-lg leading-relaxed">
                Have a project in mind or just want to say hi? I&apos;m
                currently open to new opportunities.
              </p>
            </div>

            {/* Social Links */}
            <div className="space-y-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                Connect on Socials
              </h3>
              <div className="flex gap-4">
                {socials.map(({ name, href, Icon }) => (
                  <Link
                    key={name}
                    href={href}
                    aria-label={name}
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900 transition-all hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-700 dark:hover:text-cyan-400 text-zinc-600 dark:text-zinc-400"
                  >
                    <Icon className="h-5 w-5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/20 p-8 shadow-2xl">
            {isSuccess ? (
              <div
              ref={focusOnMount}
              tabIndex={-1}
              role="status"
              className="flex h-full flex-col items-center justify-center text-center space-y-4 py-12 outline-none"
            >
                <div className="rounded-full bg-emerald-500/10 p-4 text-emerald-500">
                  <Send className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                  Message Sent!
                </h3>
                <p className="text-zinc-700 dark:text-zinc-400">
                  Thanks for reaching out. I&apos;ll get back to you shortly.
                </p>
                <Button
                  onClick={() => {
                    setIsSuccess(false);
                    setSentBefore(true);
                  }}
                  variant="outline"
                  className="mt-4 border-zinc-100 dark:border-zinc-700 text-zinc-800 dark:text-zinc-300"
                >
                  Send Another
                </Button>
              </div>
            ) : (
              <form method="post" onSubmit={onSubmit} className="space-y-6">
                {/* Honeypot for spam bots. */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label
                      htmlFor="name"
                      className="text-sm font-medium text-zinc-600 dark:text-zinc-400"
                    >
                      Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      autoComplete="name"
                      autoFocus={sentBefore}
                      onChange={rejectBlank}
                      maxLength={100}
                      placeholder="John Doe"
                      required
                      className="bg-white dark:bg-zinc-950"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="text-sm font-medium text-zinc-600 dark:text-zinc-400"
                    >
                      Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      autoComplete="email"
                    maxLength={200}
                      type="email"
                      placeholder="john@example.com"
                      required
                      className="bg-white dark:bg-zinc-950"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="type"
                    className="text-sm font-medium text-zinc-600 dark:text-zinc-400"
                  >
                    What is this about?
                  </label>
                  <select
                    id="type"
                    name="type"
                    className="h-11 w-full rounded-md border border-zinc-500 bg-white px-2 text-base outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring md:text-sm dark:bg-zinc-950"
                  >
                    <option>Job</option>
                    <option>Freelance project</option>
                    <option>Event crew</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="subject"
                    className="text-sm font-medium text-zinc-600 dark:text-zinc-400"
                  >
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    onChange={rejectBlank}
                    maxLength={200}
                    placeholder="Project Inquiry"
                    required
                    className="bg-white dark:bg-zinc-950"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="text-sm font-medium text-zinc-600 dark:text-zinc-400"
                  >
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    onChange={rejectBlank}
                    maxLength={5000}
                    placeholder="Tell me about your project..."
                    className="min-h-[150px] bg-white dark:bg-zinc-950 resize-none"
                    required
                  />
                </div>

                {hasError && (
                  <p role="alert" className="text-sm text-destructive">
                    Your message wasn&apos;t sent. Try again, or reach me
                    through one of the social links.
                  </p>
                )}

                <Button type="submit" className="w-full" aria-disabled={isLoading}>
                  {isLoading ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
