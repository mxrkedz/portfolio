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
      className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
        <SectionHeading>Contact</SectionHeading>
        <div className="mt-10 grid gap-14 md:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col space-y-8">
            <div className="space-y-4">
              <p className="font-display text-4xl leading-tight font-bold tracking-[-0.03em] sm:text-5xl">
                Let&apos;s Work Together.
              </p>
              <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
                Have a project in mind or just want to say hi? I&apos;m
                currently open to new opportunities.
              </p>
            </div>

            {/* Social Links */}
            <div className="space-y-6">
              <h3 className="text-sm font-semibold text-muted-foreground">
                Connect on Socials
              </h3>
              <div className="flex gap-4">
                {socials.map(({ name, href, Icon }) => (
                  <Link
                    key={name}
                    href={href}
                    aria-label={name}
                    className="flex h-11 w-11 items-center justify-center rounded-full border glass text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                  >
                    <Icon className="h-5 w-5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div>
            {isSuccess ? (
              <div
              ref={focusOnMount}
              tabIndex={-1}
              role="status"
              className="flex h-full flex-col items-center justify-center text-center space-y-4 py-12 outline-none"
            >
                <div className="rounded-full bg-signal p-4 text-[#14204a]">
                  <Send className="h-8 w-8" />
                </div>
                <h3 className="font-display text-2xl font-bold">
                  Message Sent!
                </h3>
                <p className="text-muted-foreground">
                  Thanks for reaching out. I&apos;ll get back to you shortly.
                </p>
                <Button
                  onClick={() => {
                    setIsSuccess(false);
                    setSentBefore(true);
                  }}
                  variant="outline"
                  className="mt-4 rounded-full"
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
                      className="text-sm font-medium"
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
                      className="bg-card"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="text-sm font-medium"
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
                      className="bg-card"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="type"
                    className="text-sm font-medium"
                  >
                    What is this about?
                  </label>
                  <select
                    id="type"
                    name="type"
                    className="h-11 w-full rounded-md border border-zinc-500 bg-card px-2 text-base outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring md:text-sm"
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
                    className="text-sm font-medium"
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
                    className="bg-card"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="text-sm font-medium"
                  >
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    onChange={rejectBlank}
                    maxLength={5000}
                    placeholder="Tell me about your project..."
                    className="min-h-[150px] bg-card resize-none"
                    required
                  />
                </div>

                {hasError && (
                  <p role="alert" className="text-sm text-destructive">
                    Your message wasn&apos;t sent. Try again, or reach me
                    through one of the social links.
                  </p>
                )}

                <Button type="submit" size="lg" className="rounded-full px-7 font-semibold" aria-disabled={isLoading}>
                  {isLoading ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            )}
          </div>
        </div>
    </section>
  );
}
