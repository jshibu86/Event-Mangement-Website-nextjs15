import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-5 py-28 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">404</p>
      <h1 className="mt-3 text-4xl font-semibold">We could not find that page</h1>
      <p className="mt-3 text-muted">The link may be old, or the event may have been removed.</p>
      <Link href="/" className="btn btn-primary mt-8">Back to home</Link>
    </section>
  );
}
