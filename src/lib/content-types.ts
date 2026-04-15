export type ContentPostType = 'blog' | 'case-study';
export type ContentPostStatus = 'draft' | 'published';

export type ContentPost = {
  content: string;
  createdAt: string;
  excerpt: string;
  featured: boolean;
  featuredImageUrl?: string;
  homepageFeatured: boolean;
  id: string;
  label: string;
  publishedAt: string;
  readingTime?: string;
  slug: string;
  status: ContentPostStatus;
  title: string;
  type: ContentPostType;
  updatedAt: string;
};

export const CONTENT_TYPE_LABELS: Record<ContentPostType, string> = {
  blog: 'Blog',
  'case-study': 'Case Studies',
};

export function getContentPostHref(post: Pick<ContentPost, 'slug' | 'type'>) {
  return post.type === 'blog'
    ? `/resources/blog/${post.slug}`
    : `/resources/case-studies/${post.slug}`;
}
