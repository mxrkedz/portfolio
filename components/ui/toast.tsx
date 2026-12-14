'use client';

import { Toast } from '@base-ui/react/toast';
import { X } from 'lucide-react';

import { Button } from '@/components/ui/button';

// Call toast.add() from any client component.
export const toast = Toast.createToastManager();

function ToastList() {
  const { toasts } = Toast.useToastManager();

  return toasts.map((item) => (
    <Toast.Root
      key={item.id}
      toast={item}
      className="flex items-start gap-3 rounded-lg border border-border bg-popover p-4 text-popover-foreground shadow-lg transition-opacity data-ending-style:opacity-0 data-ending-style:pointer-events-none data-limited:hidden data-starting-style:opacity-0 data-[type=error]:border-destructive"
    >
      <div className="flex-1 space-y-2">
        <Toast.Title className="text-sm font-semibold" />
        <Toast.Description className="text-sm text-muted-foreground" />
        <Toast.Action render={<Button variant="outline" size="sm" />} />
      </div>
      <Toast.Close
        aria-label="Dismiss"
        render={<Button variant="ghost" size="icon-sm" />}
      >
        <X />
      </Toast.Close>
    </Toast.Root>
  ));
}

export function Toaster() {
  return (
    <Toast.Provider toastManager={toast}>
      <Toast.Portal>
        <Toast.Viewport className="fixed right-4 bottom-4 z-[60] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2">
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}
