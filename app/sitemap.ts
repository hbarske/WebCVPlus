import type { MetadataRoute } from 'next';
import { SITE_URL, navItems } from '@/data/profile';

export default function sitemap(): MetadataRoute.Sitemap {
  return navItems.map((item) => ({
    url: `${SITE_URL}${item.href === '/' ? '' : item.href}`,
    changeFrequency: 'monthly' as const,
    priority: item.href === '/' ? 1 : 0.7,
  }));
}
