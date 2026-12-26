import type { Metadata } from 'next';
import { IMG, SITE } from '@/lib/site';

export function createPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const socialTitle = `${title} | ${SITE.name}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: SITE.name,
      url: path,
      title: socialTitle,
      description,
      images: [{ url: IMG.og, alt: `${SITE.name} logo` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [IMG.og],
    },
  };
}
