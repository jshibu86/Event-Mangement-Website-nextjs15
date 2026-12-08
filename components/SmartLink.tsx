import Link from 'next/link';
import type { ReactNode } from 'react';

/** A link from the admin: "/contact" stays inside the site, "https://..." opens as a normal link. */
export function SmartLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  if (href.startsWith('/')) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  const external = /^https?:\/\//i.test(href);

  return (
    <a href={href} className={className} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  );
}
