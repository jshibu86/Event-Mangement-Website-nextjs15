import Link from 'next/link';

export function SectionHeading({
  title,
  subtitle,
  href,
  hrefLabel,
}: {
  title: string;
  subtitle?: string;
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        <span className="mb-3 block h-1 w-12 rounded-full bg-gradient-to-r from-brand to-rose" aria-hidden="true" />
        <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>
        {subtitle && <p className="mt-3 text-lg text-muted">{subtitle}</p>}
      </div>
      {href && (
        <Link href={href} className="group inline-flex items-center gap-1 font-semibold text-brand">
          {hrefLabel ?? 'View all'}
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
        </Link>
      )}
    </div>
  );
}
