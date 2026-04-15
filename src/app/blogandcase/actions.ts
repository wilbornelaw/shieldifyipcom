'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import {
  clearAdminSession,
  getAdminSession,
  validateAdminCredentials,
} from '@/lib/blogandcase-auth';
import { createContentPost, deleteContentPost, updateContentPost } from '@/lib/content-store';
import type { ContentPostType } from '@/lib/content-types';
import { createPartner, deletePartner, updatePartner } from '@/lib/partner-store';

function redirectWithMessage(
  path: string,
  params: Record<string, string | undefined>
): never {
  const search = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value) {
      search.set(key, value);
    }
  });

  redirect(`${path}?${search.toString()}`);
}

function normalizeType(value: FormDataEntryValue | null): ContentPostType {
  return value === 'case-study' ? 'case-study' : 'blog';
}

export async function loginAction(formData: FormData) {
  const email = String(formData.get('email') || '').trim();
  const password = String(formData.get('password') || '');
  const result = await validateAdminCredentials(email, password);

  if (result.error) {
    redirectWithMessage('/blogandcase/login', {
      error: result.error,
    });
  }

  redirect('/blogandcase/dashboard');
}

export async function logoutAction() {
  await clearAdminSession();
  redirectWithMessage('/blogandcase/login', {
    message: 'Signed out successfully.',
  });
}

export async function createPostAction(formData: FormData) {
  const session = await getAdminSession();
  const type = normalizeType(formData.get('type'));
  const featuredImageEntry = formData.get('featuredImage');
  const featuredImageFile =
    featuredImageEntry instanceof File && featuredImageEntry.size > 0
      ? featuredImageEntry
      : null;

  if (!session) {
    redirect('/blogandcase/login');
  }

  let createdPost: Awaited<ReturnType<typeof createContentPost>> | null = null;

  try {
    createdPost = await createContentPost({
      content: String(formData.get('content') || ''),
      excerpt: String(formData.get('excerpt') || ''),
      featured: formData.get('featured') === 'on',
      featuredImageFile,
      homepageFeatured: formData.get('homepageFeatured') === 'on',
      label: String(formData.get('label') || ''),
      publishedAt: String(formData.get('publishedAt') || ''),
      readingTime: String(formData.get('readingTime') || ''),
      slug: String(formData.get('slug') || ''),
      status: formData.get('status') === 'draft' ? 'draft' : 'published',
      title: String(formData.get('title') || ''),
      type,
    });
  } catch (error) {
    redirectWithMessage('/blogandcase/dashboard', {
      error:
        error instanceof Error ? error.message : 'Unable to save the post right now.',
      type,
    });
  }

  if (!createdPost) {
    redirectWithMessage('/blogandcase/dashboard', {
      error: 'Unable to save the post right now.',
      type,
    });
  }

  revalidatePath('/');
  revalidatePath('/resources');
  revalidatePath('/resources/blog');
  revalidatePath('/resources/case-studies');
  revalidatePath(
    `/resources/${createdPost.type === 'blog' ? 'blog' : 'case-studies'}/${createdPost.slug}`
  );

  redirectWithMessage('/blogandcase/dashboard', {
    message: `${type === 'blog' ? 'Blog post' : 'Case study'} saved.`,
    type,
  });
}

export async function deletePostAction(formData: FormData) {
  const session = await getAdminSession();
  const type = normalizeType(formData.get('type'));

  if (!session) {
    redirect('/blogandcase/login');
  }

  let deletedPost: Awaited<ReturnType<typeof deleteContentPost>> | null = null;

  try {
    deletedPost = await deleteContentPost(String(formData.get('postId') || ''));
  } catch (error) {
    redirectWithMessage('/blogandcase/dashboard', {
      error:
        error instanceof Error ? error.message : 'Unable to delete that post right now.',
      type,
    });
  }

  if (!deletedPost) {
    redirectWithMessage('/blogandcase/dashboard', {
      error: 'Unable to delete that post right now.',
      type,
    });
  }

  revalidatePath('/');
  revalidatePath('/resources');
  revalidatePath('/resources/blog');
  revalidatePath('/resources/case-studies');
  revalidatePath(
    `/resources/${deletedPost.type === 'blog' ? 'blog' : 'case-studies'}/${deletedPost.slug}`
  );

  redirectWithMessage('/blogandcase/dashboard', {
    message: `${deletedPost.type === 'blog' ? 'Blog post' : 'Case study'} deleted.`,
    type,
  });
}

export async function updatePostAction(formData: FormData) {
  const session = await getAdminSession();
  const type = normalizeType(formData.get('type'));
  const postId = String(formData.get('postId') || '').trim();
  const featuredImageEntry = formData.get('featuredImage');
  const featuredImageFile =
    featuredImageEntry instanceof File && featuredImageEntry.size > 0
      ? featuredImageEntry
      : null;

  if (!session) {
    redirect('/blogandcase/login');
  }

  if (!postId) {
    redirectWithMessage('/blogandcase/dashboard', {
      error: 'Unable to determine which post should be updated.',
      type,
    });
  }

  let updatedPost: Awaited<ReturnType<typeof updateContentPost>> | null = null;

  try {
    updatedPost = await updateContentPost({
      content: String(formData.get('content') || ''),
      excerpt: String(formData.get('excerpt') || ''),
      featured: formData.get('featured') === 'on',
      featuredImageFile,
      homepageFeatured: formData.get('homepageFeatured') === 'on',
      label: String(formData.get('label') || ''),
      postId,
      publishedAt: String(formData.get('publishedAt') || ''),
      readingTime: String(formData.get('readingTime') || ''),
      removeFeaturedImage: formData.get('removeFeaturedImage') === 'on',
      slug: String(formData.get('slug') || ''),
      status: formData.get('status') === 'draft' ? 'draft' : 'published',
      title: String(formData.get('title') || ''),
      type,
    });
  } catch (error) {
    redirectWithMessage('/blogandcase/dashboard', {
      edit: postId,
      error:
        error instanceof Error ? error.message : 'Unable to update the post right now.',
      type,
    });
  }

  if (!updatedPost) {
    redirectWithMessage('/blogandcase/dashboard', {
      edit: postId,
      error: 'Unable to update the post right now.',
      type,
    });
  }

  revalidatePath('/');
  revalidatePath('/resources');
  revalidatePath('/resources/blog');
  revalidatePath('/resources/case-studies');
  revalidatePath(
    `/resources/${updatedPost.type === 'blog' ? 'blog' : 'case-studies'}/${updatedPost.slug}`
  );

  redirectWithMessage('/blogandcase/dashboard', {
    message: `${type === 'blog' ? 'Blog post' : 'Case study'} updated.`,
    type,
  });
}

export async function createPartnerAction(formData: FormData) {
  const session = await getAdminSession();
  const logoEntry = formData.get('logo');
  const logoFile =
    logoEntry instanceof File && logoEntry.size > 0 ? logoEntry : null;

  if (!session) {
    redirect('/blogandcase/login');
  }

  let createdPartner: Awaited<ReturnType<typeof createPartner>> | null = null;

  try {
    createdPartner = await createPartner({
      displayOrder: Number(formData.get('displayOrder') || 1),
      isActive: formData.get('isActive') === 'on',
      logoFile,
      name: String(formData.get('name') || ''),
    });
  } catch (error) {
    redirectWithMessage('/blogandcase/partners', {
      error:
        error instanceof Error
          ? error.message
          : 'Unable to save the partner right now.',
    });
  }

  if (!createdPartner) {
    redirectWithMessage('/blogandcase/partners', {
      error: 'Unable to save the partner right now.',
    });
  }

  revalidatePath('/');
  revalidatePath('/blogandcase/partners');

  redirectWithMessage('/blogandcase/partners', {
    message: `Partner "${createdPartner.name}" saved.`,
  });
}

export async function updatePartnerAction(formData: FormData) {
  const session = await getAdminSession();
  const partnerId = String(formData.get('partnerId') || '').trim();
  const logoEntry = formData.get('logo');
  const logoFile =
    logoEntry instanceof File && logoEntry.size > 0 ? logoEntry : null;

  if (!session) {
    redirect('/blogandcase/login');
  }

  if (!partnerId) {
    redirectWithMessage('/blogandcase/partners', {
      error: 'Unable to determine which partner should be updated.',
    });
  }

  let updatedPartner: Awaited<ReturnType<typeof updatePartner>> | null = null;

  try {
    updatedPartner = await updatePartner({
      displayOrder: Number(formData.get('displayOrder') || 1),
      isActive: formData.get('isActive') === 'on',
      logoFile,
      name: String(formData.get('name') || ''),
      partnerId,
    });
  } catch (error) {
    redirectWithMessage('/blogandcase/partners', {
      edit: partnerId,
      error:
        error instanceof Error
          ? error.message
          : 'Unable to update the partner right now.',
    });
  }

  if (!updatedPartner) {
    redirectWithMessage('/blogandcase/partners', {
      edit: partnerId,
      error: 'Unable to update the partner right now.',
    });
  }

  revalidatePath('/');
  revalidatePath('/blogandcase/partners');

  redirectWithMessage('/blogandcase/partners', {
    message: `Partner "${updatedPartner.name}" updated.`,
  });
}

export async function deletePartnerAction(formData: FormData) {
  const session = await getAdminSession();
  const partnerId = String(formData.get('partnerId') || '').trim();

  if (!session) {
    redirect('/blogandcase/login');
  }

  if (!partnerId) {
    redirectWithMessage('/blogandcase/partners', {
      error: 'Unable to determine which partner should be deleted.',
    });
  }

  let deletedPartner: Awaited<ReturnType<typeof deletePartner>> | null = null;

  try {
    deletedPartner = await deletePartner(partnerId);
  } catch (error) {
    redirectWithMessage('/blogandcase/partners', {
      error:
        error instanceof Error
          ? error.message
          : 'Unable to delete that partner right now.',
    });
  }

  if (!deletedPartner) {
    redirectWithMessage('/blogandcase/partners', {
      error: 'Unable to delete that partner right now.',
    });
  }

  revalidatePath('/');
  revalidatePath('/blogandcase/partners');

  redirectWithMessage('/blogandcase/partners', {
    message: `Partner "${deletedPartner.name}" deleted.`,
  });
}
