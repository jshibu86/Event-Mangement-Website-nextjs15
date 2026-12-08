import { API_URL } from './config';
import type { Review, Service, SiteEvent, SiteEventDetail, SiteSettings } from './types';

/**
 * Cache tags. Laravel calls POST /api/revalidate with these names after an edit
 * (see app/api/revalidate/route.ts), which makes the matching pages refresh.
 * "revalidate" is only a safety net: if that call is ever missed, content still
 * refreshes by itself after an hour.
 */
export type Tag = 'settings' | 'services' | 'reviews' | 'events';

async function request(path: string, tags: Tag[]): Promise<Response> {
  if (!API_URL) {
    throw new Error('NEXT_PUBLIC_API_URL is not set. Copy .env.example to .env.local and fill it in.');
  }

  try {
    return await fetch(`${API_URL}/api/v1/site${path}`, {
      headers: { Accept: 'application/json' },
      next: { tags, revalidate: 3600 },
    });
  } catch (cause) {
    throw new Error(`Could not reach the Laravel API at ${API_URL}. Is it running? (${(cause as Error).message})`);
  }
}

async function getData<T>(path: string, tags: Tag[]): Promise<T> {
  const res = await request(path, tags);

  if (!res.ok) {
    // Throwing (instead of returning empty data) keeps a half-empty page from being cached.
    throw new Error(`Laravel API answered ${res.status} for ${path}`);
  }

  return ((await res.json()) as { data: T }).data;
}

export const getSettings = () => getData<SiteSettings>('/settings', ['settings']);
export const getServices = () => getData<Service[]>('/services', ['services']);
export const getReviews = () => getData<Review[]>('/reviews', ['reviews']);
export const getEvents = () => getData<SiteEvent[]>('/events', ['events']);

/** One previous event with photos and reviews, or null when it does not exist. */
export async function getEvent(slug: string): Promise<SiteEventDetail | null> {
  const res = await request(`/events/${encodeURIComponent(slug)}`, ['events', 'reviews']);

  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Laravel API answered ${res.status} for /events/${slug}`);

  return ((await res.json()) as { data: SiteEventDetail }).data;
}
