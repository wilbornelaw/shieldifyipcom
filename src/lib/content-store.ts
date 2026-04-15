import { randomUUID } from 'node:crypto';
import { getContentPlainText } from '@/lib/content-blocks';
import type { ContentPost, ContentPostStatus, ContentPostType } from '@/lib/content-types';
import { createClient } from '@/lib/supabase/server';

type SaveContentPostInput = {
  content: string;
  excerpt: string;
  featured?: boolean;
  featuredImageFile?: File | null;
  homepageFeatured?: boolean;
  label: string;
  publishedAt?: string;
  readingTime?: string;
  slug?: string;
  status: ContentPostStatus;
  title: string;
  type: ContentPostType;
};

type CreateContentPostInput = SaveContentPostInput;

type UpdateContentPostInput = SaveContentPostInput & {
  postId: string;
  removeFeaturedImage?: boolean;
};

type PostRow = {
  content: string;
  created_at: string;
  excerpt: string;
  featured: boolean;
  featured_image_url: string | null;
  homepage_featured: boolean;
  id: string;
  label: string;
  published_at: string;
  reading_time: string | null;
  slug: string;
  status: ContentPostStatus;
  title: string;
  type: ContentPostType;
  updated_at: string;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/['"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function ensureDate(value?: string) {
  if (!value) {
    return new Date().toISOString().slice(0, 10);
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return new Date().toISOString().slice(0, 10);
  }

  return date.toISOString().slice(0, 10);
}

function estimateReadingTime(content: string) {
  const wordCount = getContentPlainText(content).trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(3, Math.ceil(wordCount / 180));
  return `${minutes} min read`;
}

function getContentBucketName() {
  return process.env.SUPABASE_CONTENT_BUCKET?.trim() || 'blog-post-media';
}

function slugifyFileName(value: string) {
  const cleaned = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9.]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return cleaned || 'upload';
}

function isImageFile(file: File | null | undefined): file is File {
  return Boolean(file && file.size > 0);
}

export async function uploadContentImage(params: {
  file: File;
  folder: 'featured' | 'inline';
  slug: string;
  type: ContentPostType;
}) {
  const { file, folder, slug, type } = params;

  if (!file.type.startsWith('image/')) {
    throw new Error('Image uploads must be image files.');
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Images must be smaller than 5 MB.');
  }

  const supabase = await createClient();
  const path = `${type}/${folder}/${slug}-${randomUUID()}-${slugifyFileName(file.name)}`;
  const { error } = await supabase.storage.from(getContentBucketName()).upload(path, file, {
    cacheControl: '3600',
    contentType: file.type,
    upsert: false,
  });

  if (error) {
    throw new Error(error.message);
  }

  const { data } = supabase.storage.from(getContentBucketName()).getPublicUrl(path);

  return data.publicUrl;
}

async function uploadFeaturedImage(params: {
  file: File;
  slug: string;
  type: ContentPostType;
}) {
  return uploadContentImage({
    file: params.file,
    folder: 'featured',
    slug: params.slug,
    type: params.type,
  });
}

function mapPostRow(row: PostRow): ContentPost {
  return {
    content: row.content,
    createdAt: row.created_at,
    excerpt: row.excerpt,
    featured: row.featured,
    featuredImageUrl: row.featured_image_url || undefined,
    homepageFeatured: row.homepage_featured,
    id: row.id,
    label: row.label,
    publishedAt: row.published_at,
    readingTime: row.reading_time || undefined,
    slug: row.slug,
    status: row.status,
    title: row.title,
    type: row.type,
    updatedAt: row.updated_at,
  };
}

export async function getAllContentPosts() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .order('updated_at', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return ((data as PostRow[] | null) || []).map(mapPostRow);
}

export async function getContentPostsByType(type: ContentPostType, status?: ContentPostStatus) {
  const supabase = await createClient();
  let query = supabase.from('posts').select('*').eq('type', type);

  if (status) {
    query = query.eq('status', status);
  }

  const { data, error } = await query.order('updated_at', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return ((data as PostRow[] | null) || []).map(mapPostRow);
}

export async function getPublishedContentPosts(type: ContentPostType) {
  const posts = await getContentPostsByType(type, 'published');

  return posts.sort((a, b) => {
    const aTime = new Date(a.publishedAt || a.updatedAt).getTime();
    const bTime = new Date(b.publishedAt || b.updatedAt).getTime();
    return bTime - aTime;
  });
}

export async function getHomepageFeaturedContentPosts(limit = 3) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .order('updated_at', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  const posts = ((data as PostRow[] | null) || []).map(mapPostRow);

  return posts
    .sort((a, b) => {
      if (a.homepageFeatured !== b.homepageFeatured) {
        return a.homepageFeatured ? -1 : 1;
      }

      const aTime = new Date(a.publishedAt || a.updatedAt).getTime();
      const bTime = new Date(b.publishedAt || b.updatedAt).getTime();
      return bTime - aTime;
    })
    .slice(0, limit);
}

export async function getContentPostBySlug(
  type: ContentPostType,
  slug: string,
  options?: { includeDraft?: boolean }
) {
  const supabase = await createClient();
  let query = supabase
    .from('posts')
    .select('*')
    .eq('type', type)
    .eq('slug', slug);

  if (!options?.includeDraft) {
    query = query.eq('status', 'published');
  }

  const { data, error } = await query.maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data ? mapPostRow(data as PostRow) : null;
}

export async function createContentPost(input: CreateContentPostInput) {
  const title = input.title.trim();
  const label = input.label.trim();
  const excerpt = input.excerpt.trim();
  const content = input.content.trim();
  const plainTextContent = getContentPlainText(content).trim();
  const hasInlineImage = /<img\b/i.test(content);

  if (!title || !label || !excerpt || (!plainTextContent && !hasInlineImage)) {
    throw new Error('Complete the required fields before saving.');
  }

  const supabase = await createClient();
  const baseSlug = slugify(input.slug?.trim() || title);

  if (!baseSlug) {
    throw new Error('Provide a title that can generate a valid URL slug.');
  }

  const { data: existingSlug, error: existingSlugError } = await supabase
    .from('posts')
    .select('id')
    .eq('slug', baseSlug)
    .maybeSingle();

  if (existingSlugError) {
    throw new Error(existingSlugError.message);
  }

  if (existingSlug) {
    throw new Error('That slug is already in use. Choose a different slug or title.');
  }

  if (input.featured) {
    const { error: unfeatureError } = await supabase
      .from('posts')
      .update({ featured: false })
      .eq('type', input.type)
      .eq('featured', true);

    if (unfeatureError) {
      throw new Error(unfeatureError.message);
    }
  }

  const featuredImageUrl = isImageFile(input.featuredImageFile)
    ? await uploadFeaturedImage({
        file: input.featuredImageFile,
        slug: baseSlug,
        type: input.type,
      })
    : null;

  const { data, error } = await supabase
    .from('posts')
    .insert({
      content,
      excerpt,
      featured: Boolean(input.featured),
      featured_image_url: featuredImageUrl,
      homepage_featured: Boolean(input.homepageFeatured),
      label,
      published_at: ensureDate(input.publishedAt),
      reading_time:
        input.type === 'blog'
          ? input.readingTime?.trim() || estimateReadingTime(content)
          : null,
      slug: baseSlug,
      status: input.status,
      title,
      type: input.type,
    })
    .select('*')
    .single();

  if (error || !data) {
    throw new Error(error?.message || 'Unable to save post.');
  }

  return mapPostRow(data as PostRow);
}

export async function updateContentPost(input: UpdateContentPostInput) {
  const title = input.title.trim();
  const label = input.label.trim();
  const excerpt = input.excerpt.trim();
  const content = input.content.trim();
  const plainTextContent = getContentPlainText(content).trim();
  const hasInlineImage = /<img\b/i.test(content);

  if (!title || !label || !excerpt || (!plainTextContent && !hasInlineImage)) {
    throw new Error('Complete the required fields before saving.');
  }

  const supabase = await createClient();
  const baseSlug = slugify(input.slug?.trim() || title);

  if (!baseSlug) {
    throw new Error('Provide a title that can generate a valid URL slug.');
  }

  const { data: existingPost, error: existingPostError } = await supabase
    .from('posts')
    .select('*')
    .eq('id', input.postId)
    .single();

  if (existingPostError || !existingPost) {
    throw new Error(existingPostError?.message || 'Post not found.');
  }

  const { data: existingSlug, error: existingSlugError } = await supabase
    .from('posts')
    .select('id')
    .eq('slug', baseSlug)
    .neq('id', input.postId)
    .maybeSingle();

  if (existingSlugError) {
    throw new Error(existingSlugError.message);
  }

  if (existingSlug) {
    throw new Error('That slug is already in use. Choose a different slug or title.');
  }

  if (input.featured) {
    const { error: unfeatureError } = await supabase
      .from('posts')
      .update({ featured: false })
      .eq('type', input.type)
      .eq('featured', true)
      .neq('id', input.postId);

    if (unfeatureError) {
      throw new Error(unfeatureError.message);
    }
  }

  let featuredImageUrl = existingPost.featured_image_url;

  if (input.removeFeaturedImage) {
    featuredImageUrl = null;
  }

  if (isImageFile(input.featuredImageFile)) {
    featuredImageUrl = await uploadFeaturedImage({
      file: input.featuredImageFile,
      slug: baseSlug,
      type: input.type,
    });
  }

  const { data, error } = await supabase
    .from('posts')
    .update({
      content,
      excerpt,
      featured: Boolean(input.featured),
      featured_image_url: featuredImageUrl,
      homepage_featured: Boolean(input.homepageFeatured),
      label,
      published_at: ensureDate(input.publishedAt),
      reading_time:
        input.type === 'blog'
          ? input.readingTime?.trim() || estimateReadingTime(content)
          : null,
      slug: baseSlug,
      status: input.status,
      title,
      type: input.type,
    })
    .eq('id', input.postId)
    .select('*')
    .single();

  if (error || !data) {
    throw new Error(error?.message || 'Unable to update post.');
  }

  return mapPostRow(data as PostRow);
}

export async function deleteContentPost(postId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('posts')
    .delete()
    .eq('id', postId)
    .select('*')
    .single();

  if (error || !data) {
    throw new Error(error?.message || 'Post not found.');
  }

  return mapPostRow(data as PostRow);
}
