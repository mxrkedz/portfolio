import type { Metadata } from 'next';
import Link from 'next/link';
import { Toaster } from '@/components/ui/toast';

export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <main id="main" tabIndex={-1} className="mx-auto min-h-screen max-w-4xl space-y-10 px-6 py-12">
      <Link href="/" className="inline-block font-semibold underline underline-offset-4">
        Back to site
      </Link>
      {children}
      <Toaster />
    </main>
  );
}
