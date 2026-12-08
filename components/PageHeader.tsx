import type { ReactNode } from 'react';

export function PageHeader({ title, intro, children }: { title: string; intro?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-plum text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(214,78,112,0.45),transparent_45%),radial-gradient(circle_at_85%_80%,rgba(185,132,47,0.35),transparent_40%)]"
      />
      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-white/80 whitespace-pre-line">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
