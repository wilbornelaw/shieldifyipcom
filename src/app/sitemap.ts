import type { MetadataRoute } from 'next';
import { getPublishedContentPosts } from '@/lib/content-store';
import { siteConfig, staticSitemapRoutes } from '@/lib/site';

function toAbsoluteUrl(path: string) {
  return new URL(path, siteConfig.url).toString();
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [blogPosts, caseStudies] = await Promise.all([
    getPublishedContentPosts('blog'),
    getPublishedContentPosts('case-study'),
  ]);

  const staticEntries: MetadataRoute.Sitemap = staticSitemapRoutes.map((path) => ({
    changeFrequency:
      path === '/' || path === '/resources' || path === '/resources/blog'
        ? 'weekly'
        : 'monthly',
    lastModified: new Date(),
    priority: path === '/' ? 1 : path === '/contact' || path === '/solutions' ? 0.9 : 0.7,
    url: toAbsoluteUrl(path),
  }));

  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    changeFrequency: 'monthly',
    lastModified: new Date(post.updatedAt),
    priority: 0.8,
    url: toAbsoluteUrl(`/resources/blog/${post.slug}`),
  }));

  const caseStudyEntries: MetadataRoute.Sitemap = caseStudies.map((post) => ({
    changeFrequency: 'monthly',
    lastModified: new Date(post.updatedAt),
    priority: 0.8,
    url: toAbsoluteUrl(`/resources/case-studies/${post.slug}`),
  }));

  return [...staticEntries, ...blogEntries, ...caseStudyEntries];
}
