import Link from 'next/link';
import { initials } from '@/lib/format';
import type { Review } from '@/lib/types';
import { Stars } from './Stars';

export function ReviewCard({ review, showEvent = true }: { review: Review; showEvent?: boolean }) {
  return (
    <figure className="card flex h-full break-inside-avoid flex-col p-7">
      <Stars rating={review.rating} />
      <blockquote className="mt-4 flex-1 text-lg leading-relaxed">“{review.comment}”</blockquote>

      <figcaption className="mt-6 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-rose text-sm font-semibold text-white"
        >
          {initials(review.name)}
        </span>
        <span className="min-w-0">
          <span className="block truncate font-semibold">{review.name}</span>
          {review.role && <span className="block truncate text-sm text-muted">{review.role}</span>}
        </span>
      </figcaption>

      {showEvent && review.event && (
        <Link href={`/events/${review.event.slug}`} className="mt-4 text-sm font-semibold text-brand hover:underline">
          About: {review.event.title} →
        </Link>
      )}
    </figure>
  );
}
