import Link from 'next/link';
import { telHref } from '@/lib/format';
import type { SiteSettings } from '@/lib/types';

export function Footer({ s }: { s: SiteSettings }) {
  const social = [
    ['Instagram', s.social.instagram],
    ['Facebook', s.social.facebook],
    ['YouTube', s.social.youtube],
    ['WhatsApp', s.social.whatsapp],
  ].filter(([, url]) => url);

  return (
    <footer className="bg-plum text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <p className="font-display text-2xl font-semibold text-white">{s.brand.name}</p>
          <p className="mt-3 max-w-sm whitespace-pre-line">{s.footer.text}</p>
          {social.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {social.map(([label, url]) => (
                <li key={label}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="font-semibold text-white hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Footer">
          <p className="mb-3 font-semibold text-white">Explore</p>
          <ul className="space-y-2">
            {[
              ['/services', 'Services'],
              ['/events', 'Our events'],
              ['/reviews', 'Reviews'],
              ['/contact', 'Contact us'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:text-white hover:underline">{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-3 font-semibold text-white">Get in touch</p>
          <ul className="space-y-2">
            {s.contact.phone && (
              <li><a href={telHref(s.contact.phone)} className="hover:text-white hover:underline">{s.contact.phone}</a></li>
            )}
            {s.contact.email && (
              <li><a href={`mailto:${s.contact.email}`} className="break-all hover:text-white hover:underline">{s.contact.email}</a></li>
            )}
            {s.contact.address && <li className="whitespace-pre-line">{s.contact.address}</li>}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-5 text-center text-sm text-white/60">{s.footer.copyright}</div>
    </footer>
  );
}
