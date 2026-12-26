import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url, priority: 1 },
    { url: `${SITE.url}/services`, priority: 0.8 },
    { url: `${SITE.url}/about`, priority: 0.7 },
    { url: `${SITE.url}/fees-insurance`, priority: 0.7 },
    { url: `${SITE.url}/contact`, priority: 0.7 },
  ];
}
