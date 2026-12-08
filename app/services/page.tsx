import type { Metadata } from 'next';
import Image from 'next/image';
import { Cta } from '@/components/Cta';
import { PageHeader } from '@/components/PageHeader';
import { getServices, getSettings } from '@/lib/api';
import { paragraphs } from '@/lib/format';

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return { title: s.pages.services_title, description: s.pages.services_intro };
}

export default async function ServicesPage() {
  const [s, services] = await Promise.all([getSettings(), getServices()]);

  return (
    <>
      <PageHeader title={s.pages.services_title} intro={s.pages.services_intro} />

      <section className="mx-auto max-w-6xl space-y-8 px-5 py-16">
        {services.length === 0 && <p className="text-muted">Our services will be listed here soon.</p>}

        {services.map((svc, i) => (
          <article key={svc.id} className="card grid overflow-hidden md:grid-cols-2">
            <div className={`relative min-h-64 bg-gradient-to-br from-brand to-rose ${i % 2 ? 'md:order-2' : ''}`}>
              {svc.image ? (
                <Image src={svc.image} alt={svc.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              ) : (
                <span aria-hidden="true" className="absolute inset-0 grid place-items-center text-6xl">{svc.icon || '✦'}</span>
              )}
            </div>
            <div className="p-7 sm:p-10">
              <h2 className="text-2xl font-semibold sm:text-3xl">{svc.title}</h2>
              <p className="mt-2 text-lg font-medium text-brand">{svc.summary}</p>
              <div className="mt-4 space-y-3 text-muted">
                {paragraphs(svc.description || '').map((p, k) => <p key={k}>{p}</p>)}
              </div>
            </div>
          </article>
        ))}
      </section>

      <Cta title={s.home.cta_title} text={s.home.cta_text} button={s.home.cta_button} />
    </>
  );
}
