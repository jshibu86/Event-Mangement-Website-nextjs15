// Shapes returned by Laravel's public API (GET /api/v1/site/...).
// There are no prices anywhere in this API, by design.

export type SiteSettings = {
  brand: { name: string; tagline: string; logo: string | null };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primary_label: string;
    primary_url: string;
    secondary_label: string;
    secondary_url: string;
    image: string | null;
  };
  stats: Record<string, string>; // item1_value, item1_label ... item4_label
  about: { title: string; text: string; points: string[]; image: string | null };
  home: {
    services_title: string;
    services_subtitle: string;
    events_title: string;
    events_subtitle: string;
    reviews_title: string;
    reviews_subtitle: string;
    cta_title: string;
    cta_text: string;
    cta_button: string;
  };
  pages: {
    services_title: string;
    services_intro: string;
    events_title: string;
    events_intro: string;
    reviews_title: string;
    reviews_intro: string;
    contact_title: string;
    contact_intro: string;
  };
  contact: { address: string; phone: string; email: string; hours: string };
  social: { instagram: string; facebook: string; youtube: string; whatsapp: string };
  footer: { text: string; copyright: string };
  seo: { title: string; description: string; image: string | null };
};

export type Service = {
  id: number;
  title: string;
  summary: string;
  description: string;
  icon: string | null;
  image: string | null;
};

export type Review = {
  id: number;
  name: string;
  role: string | null;
  rating: number;
  comment: string;
  featured: boolean;
  event?: { title: string; slug: string } | null;
};

export type EventPhoto = { id: number; url: string | null; caption: string | null };

export type SiteEvent = {
  id: number;
  slug: string;
  title: string;
  type: string | null;
  date: string | null; // YYYY-MM-DD
  location: string | null;
  summary: string;
  cover: string | null;
  photos_count: number;
};

export type SiteEventDetail = SiteEvent & {
  description: string;
  photos: EventPhoto[];
  reviews: Review[];
};
