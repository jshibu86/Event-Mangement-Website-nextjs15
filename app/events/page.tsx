import type { Metadata } from 'next';
import { Cta } from '@/components/Cta';
import { EventCard } from '@/components/EventCard';
import { PageHeader } from '@/components/PageHeader';
import { getEvents, getSettings } from '@/lib/api';

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return { title: s.pages.events_title, description: s.pages.events_intro };
}

export default async function EventsPage() {
  const [s, events] = await Promise.all([getSettings(), getEvents()]);

  return (
    <>
      <PageHeader title={s.pages.events_title} intro={s.pages.events_intro} />
      <section className="mx-auto max-w-6xl px-5 py-16">
        {events.length === 0 ? (
          <p className="text-muted">Photos from our events will be shown here soon.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((e) => <EventCard key={e.id} event={e} />)}
          </div>
        )}
      </section>
      <Cta title={s.home.cta_title} text={s.home.cta_text} button={s.home.cta_button} />
    </>
  );
}
