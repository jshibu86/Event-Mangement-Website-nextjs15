import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Cta } from '@/components/Cta';
import { Gallery } from '@/components/Gallery';
import { PageHeader } from '@/components/PageHeader';
import { ReviewCard } from '@/components/ReviewCard';
import { getEvent, getEvents, getSettings } from '@/lib/api';
import { monthYear, paragraphs } from '@/lib/format';

type Props = { params: Promise<{ slug: string }> };

// Pages for existing events are built ahead of time; new events are built on first visit.
export async function generateStaticParams() {
  try {
    return (await getEvents()).map((e) => ({ slug: e.slug }));
  } catch {
    return []; // API not reachable while building: pages are then created on demand
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const event = await getEvent((await params).slug);
  if (!event) return {};
  return {
    title: event.title,
    description: event.summary,
    openGraph: event.cover ? { images: [event.cover] } : undefined,
  };
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const [event, s] = await Promise.all([getEvent(slug), getSettings()]);
  if (!event) notFound();

  const meta = [event.type, monthYear(event.date), event.location].filter(Boolean).join(' · ');

  return (
    <>
      <PageHeader title={event.title} intro={event.summary}>
        {meta && <p className="mt-5 inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold">{meta}</p>}
      </PageHeader>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <Link href="/events" className="mb-8 inline-block font-semibold text-brand hover:underline">← All events</Link>

        {event.description && (
          <div className="mb-12 max-w-3xl space-y-4 text-lg text-muted">
            {paragraphs(event.description).map((p, i) => <p key={i}>{p}</p>)}
          </div>
        )}

        {event.photos.length > 0 && (
          <>
            <h2 className="mb-6 text-2xl font-semibold">Photos</h2>
            <Gallery photos={event.photos} title={event.title} />
          </>
        )}
      </section>

      {event.reviews.length > 0 && (
        <section className="bg-sand">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <h2 className="mb-8 text-2xl font-semibold">What the family said</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {event.reviews.map((r) => <ReviewCard key={r.id} review={r} showEvent={false} />)}
            </div>
          </div>
        </section>
      )}

      <div className="pt-16">
        <Cta title={s.home.cta_title} text={s.home.cta_text} button={s.home.cta_button} />
      </div>
    </>
  );
}
