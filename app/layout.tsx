import type { Metadata } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SkipLink } from '@/components/SkipLink';
import { siteUrl } from '@/lib/site';
import { ThemeProvider } from '@/components/theme-provider';

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Portfolio - John Mark Pabelico',
  description: 
    'Portfolio of a full stack web developer and freelance event production crew member.',
  openGraph: {
    type: 'website',
    siteName: 'John Mark Pabelico',
  },
  twitter: { card: 'summary_large_image', creator: '@mxrkedz' },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jetbrainsMono.variable} motion-safe:scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="antialiased bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-300">
        <SkipLink />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
