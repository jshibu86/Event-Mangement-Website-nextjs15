import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/fraunces";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import OfflineSync from "@/components/OfflineSync"; // <-- added
import { getSettings } from "@/lib/api";
import { SITE_URL } from "@/lib/config";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  const icon = s.brand.logo || undefined; // same logo URL the Laravel admin uses

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: s.seo.title || s.brand.name,
      template: `%s | ${s.brand.name}`,
    },
    description: s.seo.description,
    // Same as @if (!empty($brandLogoUrl)) in Blade: skipped when there is no logo
    icons: icon ? { icon, shortcut: icon, apple: icon } : undefined,
    openGraph: {
      siteName: s.brand.name,
      title: s.seo.title || s.brand.name,
      description: s.seo.description,
      images: s.seo.image ? [s.seo.image] : undefined,
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSettings();

  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <OfflineSync /> {/* <-- added */}
        <Header name={settings.brand.name} logo={settings.brand.logo} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer s={settings} />
      </body>
    </html>
  );
}
