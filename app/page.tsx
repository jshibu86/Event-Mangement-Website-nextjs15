import Image from 'next/image';
import { Cta } from '@/components/Cta';
import { EventCard } from '@/components/EventCard';
import { ReviewCard } from '@/components/ReviewCard';
import { SectionHeading } from '@/components/SectionHeading';
import { ServiceCard } from '@/components/ServiceCard';
import { SmartLink } from '@/components/SmartLink';
import { getEvents, getReviews, getServices, getSettings } from '@/lib/api';
import { paragraphs } from '@/lib/format';

export default async function HomePage() {
  const [s, services, events, reviews] = await Promise.all([getSettings(), getServices(), getEvents(), getReviews()]);

  const stats = [1, 2, 3, 4]
    .map((n) => ({ value: s.stats[`item${n}_value`], label: s.stats[`item${n}_label`] }))
    .filter((x) => x.value && x.label);

  const featured = reviews.filter((r) => r.featured);
  const shownReviews = (featured.length >= 3 ? featured : reviews).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-plum text-white">
        {s.hero.image && (
          <Image src={s.hero.image} alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-40" />
        )}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-plum via-plum/85 to-plum/30" />
        <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32 lg:py-40">
          {s.hero.eyebrow && (
            <p className="animate-fade-up text-sm font-semibold uppercase tracking-[0.2em] text-gold">{s.hero.eyebrow}</p>
          )}
          <h1 className="animate-fade-up mt-4 max-w-3xl text-4xl font-semibold leading-[1.1] sm:text-6xl [animation-delay:80ms]">
            {s.hero.title}
          </h1>
          <p className="animate-fade-up mt-6 max-w-xl text-lg text-white/85 sm:text-xl [animation-delay:160ms]">{s.hero.subtitle}</p>
          <div className="animate-fade-up mt-9 flex flex-wrap gap-3 [animation-delay:240ms]">
            {s.hero.primary_label && (
              <SmartLink href={s.hero.primary_url || '/contact'} className="btn btn-primary">{s.hero.primary_label}</SmartLink>
            )}
            {s.hero.secondary_label && (
              <SmartLink href={s.hero.secondary_url || '/events'} className="btn btn-ghost">{s.hero.secondary_label}</SmartLink>
            )}
          </div>
        </div>
      </section>

      {/* Stats */}
      {stats.length > 0 && (
        <section className="relative z-10 mx-auto -mt-10 max-w-6xl px-5">
          <dl className="card grid grid-cols-2 gap-6 p-7 text-center md:grid-cols-4">
            {stats.map((x) => (
              <div key={x.label} className="flex flex-col-reverse">
                <dt className="order-2 text-sm text-muted">{x.label}</dt>
                <dd className="font-display text-3xl font-semibold text-brand sm:text-4xl">{x.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* Services */}
      {services.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading title={s.home.services_title} subtitle={s.home.services_subtitle} href="/services" hrefLabel="All services" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((svc) => <ServiceCard key={svc.id} service={svc} />)}
          </div>
        </section>
      )}

      {/* About */}
      <section className="bg-sand">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
          <div>
            <span className="mb-3 block h-1 w-12 rounded-full bg-gradient-to-r from-brand to-rose" aria-hidden="true" />
            <h2 className="text-3xl font-semibold sm:text-4xl">{s.about.title}</h2>
            <div className="mt-4 space-y-4 text-lg text-muted">
              {paragraphs(s.about.text).map((p, i) => <p key={i}>{p}</p>)}
            </div>
            {s.about.points.length > 0 && (
              <ul className="mt-6 space-y-3">
                {s.about.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span aria-hidden="true" className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-xs text-white">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {s.about.image && (
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl">
              <Image src={s.about.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          )}
        </div>
      </section>

      {/* Events */}
      {events.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading title={s.home.events_title} subtitle={s.home.events_subtitle} href="/events" hrefLabel="All events" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.slice(0, 3).map((e) => <EventCard key={e.id} event={e} />)}
          </div>
        </section>
      )}

      {/* Reviews */}
      {shownReviews.length > 0 && (
        <section className="bg-sand">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <SectionHeading title={s.home.reviews_title} subtitle={s.home.reviews_subtitle} href="/reviews" hrefLabel="All reviews" />
            <div className="grid gap-6 md:grid-cols-3">
              {shownReviews.map((r) => <ReviewCard key={r.id} review={r} />)}
            </div>
          </div>
        </section>
      )}

      <div className="pt-20">
        <Cta title={s.home.cta_title} text={s.home.cta_text} button={s.home.cta_button} />
      </div>
    </>
  );
}
