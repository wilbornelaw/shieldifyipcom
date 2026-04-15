import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/blogandcase-auth';
import { uploadContentImage } from '@/lib/content-store';
import type { ContentPostType } from '@/lib/content-types';

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/['"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function normalizeType(value: FormDataEntryValue | null): ContentPostType {
  return value === 'case-study' ? 'case-study' : 'blog';
}

export async function POST(request: Request) {
  const session = await getAdminSession();

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  const formData = await request.formData();
  const type = normalizeType(formData.get('type'));
  const title = String(formData.get('title') || '');
  const slug = String(formData.get('slug') || '');
  const fileEntry = formData.get('file');
  const imageFile = fileEntry instanceof File && fileEntry.size > 0 ? fileEntry : null;

  if (!imageFile) {
    return NextResponse.json({ error: 'No image file was provided.' }, { status: 400 });
  }

  try {
    const publicUrl = await uploadContentImage({
      file: imageFile,
      folder: 'inline',
      slug: slugify(slug || title) || 'article',
      type,
    });

    return NextResponse.json({ url: publicUrl });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Unable to upload image.',
      },
      { status: 500 }
    );
  }
}
