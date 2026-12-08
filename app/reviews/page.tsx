import type { Metadata } from 'next';
import { Cta } from '@/components/Cta';
import { PageHeader } from '@/components/PageHeader';
import { ReviewCard } from '@/components/ReviewCard';
import { Stars } from '@/components/Stars';
import { getReviews, getSettings } from '@/lib/api';

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return { title: s.pages.reviews_title, description: s.pages.reviews_intro };
}

export default async function ReviewsPage() {
  const [s, reviews] = await Promise.all([getSettings(), getReviews()]);
  const average = reviews.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;

  return (
    <>
      <PageHeader title={s.pages.reviews_title} intro={s.pages.reviews_intro}>
        {reviews.length > 0 && (
          <div className="mt-6 flex items-center gap-3">
            <Stars rating={Math.round(average)} size={22} />
            <span className="font-semibold">{average.toFixed(1)} from {reviews.length} reviews</span>
          </div>
        )}
      </PageHeader>

      <section className="mx-auto max-w-6xl px-5 py-16">
        {reviews.length === 0 ? (
          <p className="text-muted">Reviews from our clients will be shown here soon.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => <ReviewCard key={r.id} review={r} />)}
          </div>
        )}
      </section>
      <Cta title={s.home.cta_title} text={s.home.cta_text} button={s.home.cta_button} />
    </>
  );
}
