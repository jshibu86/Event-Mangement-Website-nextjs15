import type { Service } from '@/lib/types';

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="card card-hover flex h-full flex-col p-7">
      <div
        aria-hidden="true"
        className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand/10 to-rose/15 text-2xl"
      >
        {service.icon || '✦'}
      </div>
      <h3 className="text-xl font-semibold">{service.title}</h3>
      <p className="mt-2 text-muted">{service.summary}</p>
    </article>
  );
}
