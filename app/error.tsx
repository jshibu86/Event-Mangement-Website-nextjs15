'use client';

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="mx-auto max-w-xl px-5 py-28 text-center">
      <h1 className="text-4xl font-semibold">Something went wrong</h1>
      <p className="mt-3 text-muted">We could not load this page. Please try again in a moment.</p>
      <button type="button" onClick={reset} className="btn btn-primary mt-8">Try again</button>
    </section>
  );
}
