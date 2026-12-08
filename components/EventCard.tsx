import Image from 'next/image';
import Link from 'next/link';
import { monthYear } from '@/lib/format';
import type { SiteEvent } from '@/lib/types';

export function EventCard({ event }: { event: SiteEvent }) {
  const when = monthYear(event.date);

  return (
    <Link href={`/events/${event.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-brand to-rose">
        {event.cover && (
          <Image
            src={event.cover}
            alt={event.title}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {event.type && (
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand backdrop-blur">
            {event.type}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold leading-snug">{event.title}</h3>
        <p className="mt-1 text-sm text-muted">
          {[when, event.location].filter(Boolean).join(' · ')}
        </p>
        <p className="mt-3 flex-1 text-muted">{event.summary}</p>
        <p className="mt-4 text-sm font-semibold text-brand">
          {event.photos_count > 0 ? `See ${event.photos_count} photos` : 'See the event'}{' '}
          <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
        </p>
      </div>
    </Link>
  );
}
