'use client';

import { useState } from 'react';
import { upload } from '@vercel/blob/client';
import { refreshEvents } from '@/app/admin/actions';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/toast';

const MAX_EDGE = 2000;

// Shrinks the photo and drops its metadata (including GPS location).
async function resize(file: File) {
  const bitmap = await createImageBitmap(file, {
    imageOrientation: 'from-image',
  });
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext('2d')!;
  context.fillStyle = '#fff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/jpeg', 0.82)
  );
  if (!blob) throw new Error('Could not convert the image');
  return { blob, width: canvas.width, height: canvas.height };
}

export function PhotoUploader({ slug }: { slug: string }) {
  const [status, setStatus] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);

  async function uploadAll(input: HTMLInputElement) {
    const files = [...(input.files ?? [])];
    if (!files.length) return;
    setBusy(true);
    setErrors([]);
    let done = 0;

    for (const [index, file] of files.entries()) {
      setStatus(`Uploading ${index + 1} of ${files.length}: ${file.name}`);
      try {
        const { blob, width, height } = await resize(file).catch(() => {
          throw new Error('This format cannot be read. Save it as JPG or PNG.');
        });
        await upload(
          `events/${slug}/photos/${Date.now()}-${width}x${height}.jpg`,
          blob,
          {
            access: 'public',
            contentType: 'image/jpeg',
            handleUploadUrl: '/api/admin/upload',
          }
        );
        done++;
      } catch (error) {
        const reason = error instanceof Error ? error.message : 'Upload failed';
        setErrors((previous) => [...previous, `${file.name}: ${reason}`]);
      }
    }

    input.value = '';
    const summary = `Uploaded ${done} of ${files.length} photos`;
    try {
      await refreshEvents();
      toast.add({
        title: summary,
        type: done < files.length ? 'error' : undefined,
      });
    } catch {
      toast.add({
        title: summary,
        description: 'The list did not refresh. Reload the page.',
        type: 'error',
      });
    }
    setStatus(`${summary}.`);
    setBusy(false);
  }

  return (
    <div className="space-y-2">
      <Label htmlFor="photos">Add photos</Label>
      <Input
        id="photos"
        type="file"
        accept="image/*"
        multiple
        disabled={busy}
        onChange={(event) => uploadAll(event.currentTarget)}
      />
      <p aria-live="polite" className="text-muted-foreground">
        {status}
      </p>
      {errors.length > 0 && (
        <ul role="alert" className="text-destructive">
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
