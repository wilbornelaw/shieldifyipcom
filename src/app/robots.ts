import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    host: siteConfig.url,
    rules: [
      {
        allow: '/',
        disallow: ['/api/', '/blogandcase/', '/blogandcase/dashboard', '/blogandcase/login'],
        userAgent: '*',
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
