import type { Metadata } from 'next';
import { Bricolage_Grotesque, Figtree } from 'next/font/google';
import './globals.css';
import { SkipLink } from '@/components/SkipLink';
import { siteUrl } from '@/lib/site';
import { ThemeProvider } from '@/components/theme-provider';

// The optical-size axis: big headings get the tighter display cut of the
// typeface, and small text keeps the sturdier one.
const display = Bricolage_Grotesque({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-display',
});

const body = Figtree({
  subsets: ['latin'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'John Mark Pabelico - Full Stack Web Developer',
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
      className={`${display.variable} ${body.variable} motion-safe:scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased transition-colors duration-300">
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
