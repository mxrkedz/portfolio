'use client';

import { useTransition, type ComponentProps, type ReactNode } from 'react';
import { unstable_rethrow, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toast';

type Props = {
  action: (formData: FormData) => Promise<unknown>;
  success: string;
  label: string;
  pendingLabel: string;
  resetOnSuccess?: boolean;
  variant?: ComponentProps<typeof Button>['variant'];
  size?: ComponentProps<typeof Button>['size'];
  className?: string;
  children?: ReactNode;
};

// A form for a server action that says what happened in a toast.
export function ActionForm({
  action,
  success,
  label,
  pendingLabel,
  resetOnSuccess,
  variant,
  size,
  className,
  children,
}: Props) {
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  // onSubmit rather than action, so a failed save keeps what was typed.
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    startTransition(async () => {
      try {
        const slug = await action(data);
        if (resetOnSuccess) form.reset();
        toast.add({
          title: success,
          actionProps:
            typeof slug === 'string'
              ? {
                  children: 'Add photos',
                  onClick: () => router.push(`/admin/${slug}`),
                }
              : undefined,
        });
      } catch (error) {
        // A redirect arrives as an error. To the login page means signed out.
        const digest = (error as { digest?: string }).digest ?? '';
        if (digest.startsWith('NEXT_REDIRECT')) {
          toast.add(
            digest.includes('/admin/login')
              ? { title: 'Signed out. Sign in again.', type: 'error' }
              : { title: success }
          );
        }
        unstable_rethrow(error);
        toast.add({
          title: "That didn't work",
          description: 'Check your connection and try again.',
          type: 'error',
        });
      }
    });
  }

  return (
    <form method="post" onSubmit={submit} className={className}>
      {children}
      <Button type="submit" variant={variant} size={size} disabled={pending}>
        {pending ? pendingLabel : label}
      </Button>
    </form>
  );
}
