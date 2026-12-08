import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { PageHeader } from '@/components/PageHeader';
import { getSettings } from '@/lib/api';
import { telHref } from '@/lib/format';

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return { title: s.pages.contact_title, description: s.pages.contact_intro };
}

export default async function ContactPage() {
  const s = await getSettings();
  const rows = [
    s.contact.phone && { label: 'Call us', value: s.contact.phone, href: telHref(s.contact.phone) },
    s.contact.email && { label: 'Email', value: s.contact.email, href: `mailto:${s.contact.email}` },
    s.contact.address && { label: 'Visit us', value: s.contact.address },
    s.contact.hours && { label: 'Opening hours', value: s.contact.hours },
  ].filter(Boolean) as { label: string; value: string; href?: string }[];

  return (
    <>
      <PageHeader title={s.pages.contact_title} intro={s.pages.contact_intro} />

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[1.4fr_1fr]">
        <ContactForm />

        <aside className="space-y-4">
          {rows.map((row) => (
            <div key={row.label} className="card p-6">
              <p className="text-sm font-semibold uppercase tracking-wide text-gold">{row.label}</p>
              {row.href ? (
                <a href={row.href} className="mt-1 block break-all text-lg font-semibold hover:text-brand">{row.value}</a>
              ) : (
                <p className="mt-1 whitespace-pre-line text-lg">{row.value}</p>
              )}
            </div>
          ))}
        </aside>
      </section>
    </>
  );
}
