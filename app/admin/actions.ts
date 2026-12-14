'use server';

import { del } from '@vercel/blob';
import { updateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireAdmin, signIn, signOut } from '@/lib/auth';
import {
  EVENTS_TAG,
  readInfo,
  removeEvent,
  writeInfo,
  type EventInfo,
} from '@/lib/events';

// Every action is a public endpoint, so each one checks the session itself.

function checkSlug(slug: string) {
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error('Invalid event');
  return slug;
}

function checkPhoto(slug: string, pathname: string) {
  if (!pathname.startsWith(`events/${checkSlug(slug)}/photos/`)) {
    throw new Error('Invalid photo');
  }
  return pathname;
}

function readForm(formData: FormData): EventInfo {
  const field = (name: string) => String(formData.get(name) ?? '').trim();
  const info = {
    name: field('name'),
    date: field('date'),
    role: field('role'),
    description: field('description'),
  };
  if (!info.name || !info.date) throw new Error('Name and date are required');
  return info;
}

async function existingInfo(slug: string) {
  const info = await readInfo(checkSlug(slug));
  if (!info) throw new Error('Event not found');
  return info;
}

export async function login(_state: string, formData: FormData) {
  if (!(await signIn(String(formData.get('password') ?? '')))) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return 'Wrong password, or admin login is not set up on this server.';
  }
  redirect('/admin');
}

export async function logout() {
  await signOut();
  redirect('/admin/login');
}

export async function createEvent(formData: FormData) {
  await requireAdmin();
  const info = readForm(formData);
  const base =
    info.name
      .normalize('NFKD')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'event';
  let slug = base;
  for (let n = 2; await readInfo(slug); n++) slug = `${base}-${n}`;
  await writeInfo(slug, info);
  updateTag(EVENTS_TAG);
  redirect(`/admin/${slug}`);
}

export async function updateEvent(slug: string, formData: FormData) {
  await requireAdmin();
  const { cover } = await existingInfo(slug);
  await writeInfo(slug, { ...readForm(formData), cover });
  updateTag(EVENTS_TAG);
}

export async function deleteEvent(slug: string) {
  await requireAdmin();
  await removeEvent(checkSlug(slug));
  updateTag(EVENTS_TAG);
  redirect('/admin');
}

export async function setCover(slug: string, pathname: string) {
  await requireAdmin();
  const cover = checkPhoto(slug, pathname);
  await writeInfo(slug, { ...(await existingInfo(slug)), cover });
  updateTag(EVENTS_TAG);
}

export async function deletePhoto(slug: string, pathname: string) {
  await requireAdmin();
  await del(checkPhoto(slug, pathname));
  updateTag(EVENTS_TAG);
}

export async function refreshEvents() {
  await requireAdmin();
  updateTag(EVENTS_TAG);
}
