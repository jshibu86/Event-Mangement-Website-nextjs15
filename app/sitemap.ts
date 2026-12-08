import type { MetadataRoute } from 'next';
import { getEvents } from '@/lib/api';
import { SITE_URL } from '@/lib/config';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ['', '/services', '/events', '/reviews', '/contact'].map((p) => ({ url: `${SITE_URL}${p}` }));
  const events = await getEvents().catch(() => []);
  return [...pages, ...events.map((e) => ({ url: `${SITE_URL}/events/${e.slug}` }))];
}
