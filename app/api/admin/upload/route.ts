import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/auth';

const PHOTO_PATH = /^events\/[a-z0-9-]+\/photos\/\d+-\d+x\d+\.jpg$/;

// Hands the browser a short-lived token so it can upload straight to Blob.
export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Not signed in' }, { status: 401 });
  }

  try {
    const result = await handleUpload({
      request,
      body: (await request.json()) as HandleUploadBody,
      onBeforeGenerateToken: async (pathname) => {
        if (!PHOTO_PATH.test(pathname)) throw new Error('Invalid path');
        return {
          allowedContentTypes: ['image/jpeg'],
          maximumSizeInBytes: 4 * 1024 * 1024,
          addRandomSuffix: true,
        };
      },
    });
    return NextResponse.json(result);
  } catch (error) {
    console.error('Upload failed:', error);
    return NextResponse.json({ error: 'Upload failed' }, { status: 400 });
  }
}
