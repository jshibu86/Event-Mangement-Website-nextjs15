import { revalidateTag } from 'next/cache';
import { timingSafeEqual } from 'node:crypto';

// Laravel calls this after an admin saves something:
//   POST /api/revalidate   header: X-Revalidate-Secret   body: { "tags": ["services", "events"] }
// The named cached data is dropped, so the next visit shows the new content.

const ALLOWED = ['settings', 'services', 'reviews', 'events'];

function sameSecret(given: string, expected: string): boolean {
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;

  if (!secret) {
    return Response.json({ message: 'REVALIDATE_SECRET is not set on the website.' }, { status: 500 });
  }

  if (!sameSecret(request.headers.get('x-revalidate-secret') ?? '', secret)) {
    return Response.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const body = (await request.json().catch(() => ({}))) as { tags?: unknown };
  const tags = Array.isArray(body.tags) ? body.tags.filter((t): t is string => typeof t === 'string' && ALLOWED.includes(t)) : [];

  for (const tag of tags) {
    revalidateTag(tag);
  }

  return Response.json({ revalidated: tags });
}
