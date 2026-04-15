'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, FilePlus2, FileText, LogOut, Pencil, ShieldCheck, Trash2 } from 'lucide-react';
import {
  createPostAction,
  deletePostAction,
  logoutAction,
  updatePostAction,
} from '@/app/blogandcase/actions';
import { ArticleBlockEditor } from '@/components/blogandcase/ArticleBlockEditor';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { contentToEditableHtml } from '@/lib/content-blocks';
import {
  CONTENT_TYPE_LABELS,
  getContentPostHref,
  type ContentPost,
  type ContentPostType,
} from '@/lib/content-types';

function formatDate(dateValue: string) {
  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(dateValue));
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/['"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function PostList({
  activeEditPostId,
  posts,
  type,
}: {
  activeEditPostId?: string;
  posts: ContentPost[];
  type: ContentPostType;
}) {
  if (!posts.length) {
    return (
      <div className="rounded-[1.5rem] border border-dashed border-slate-300 bg-slate-50 px-5 py-6 text-sm leading-7 text-slate-500">
        No {CONTENT_TYPE_LABELS[type].toLowerCase()} created yet.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <article
          key={post.id}
          className={`surface-panel-muted rounded-[1.5rem] p-5 ${
            activeEditPostId === post.id ? 'ring-2 ring-sky-200/80' : ''
          }`.trim()}
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-slate-500">
                  {post.status}
                </span>
                {post.featured ? (
                  <span className="rounded-full border border-cyan-200 bg-cyan-50 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-cyan-700">
                    Featured
                  </span>
                ) : null}
                {post.homepageFeatured ? (
                  <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-indigo-700">
                    Homepage
                  </span>
                ) : null}
                <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-slate-500">
                  {post.label}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-semibold text-slate-950">{post.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{post.excerpt}</p>

              <div className="mt-4 flex flex-wrap gap-4 text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
                <span>Slug: {post.slug}</span>
                <span>Updated: {formatDate(post.updatedAt)}</span>
                {post.readingTime ? <span>{post.readingTime}</span> : null}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="sm" variant="outline">
                <Link href={`/blogandcase/dashboard?type=${type}&edit=${post.id}`}>
                  <Pencil className="h-4 w-4" />
                  {activeEditPostId === post.id ? 'Editing' : 'Edit'}
                </Link>
              </Button>

              {post.status === 'published' ? (
                <Button asChild size="sm" variant="outline">
                  <Link href={getContentPostHref(post)} target="_blank">
                    <Eye className="h-4 w-4" />
                    View
                  </Link>
                </Button>
              ) : null}

              <form action={deletePostAction}>
                <input name="postId" type="hidden" value={post.id} />
                <input name="type" type="hidden" value={type} />
                <Button
                  className="border-rose-200 text-rose-700 hover:border-rose-300 hover:bg-rose-50"
                  size="sm"
                  type="submit"
                  variant="outline"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </Button>
              </form>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function PostForm({
  description,
  editingPost,
  labelHelp,
  posts,
  title,
  type,
}: {
  description: string;
  editingPost?: ContentPost;
  labelHelp: string;
  posts: ContentPost[];
  title: string;
  type: ContentPostType;
}) {
  const isBlog = type === 'blog';
  const isEditing = Boolean(editingPost);
  const [titleValue, setTitleValue] = useState(editingPost?.title || '');
  const [slugValue, setSlugValue] = useState(editingPost?.slug || '');
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(Boolean(editingPost));

  function handleTitleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const nextTitle = event.target.value;
    setTitleValue(nextTitle);

    if (!slugManuallyEdited || !slugValue.trim()) {
      setSlugValue(slugify(nextTitle));
    }
  }

  function handleSlugChange(event: React.ChangeEvent<HTMLInputElement>) {
    setSlugManuallyEdited(true);
    setSlugValue(slugify(event.target.value));
  }

  return (
    <div className="space-y-8">
      <div className="surface-panel rounded-[1.85rem] p-7 md:p-8">
        <div className="mb-8 flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-100/80 bg-[linear-gradient(145deg,rgba(15,23,42,1),rgba(15,23,42,0.92))] text-cyan-300 shadow-[0_18px_36px_rgba(15,23,42,0.12)]">
            <FilePlus2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-slate-500">
              {isEditing ? 'Edit' : 'Create'} {CONTENT_TYPE_LABELS[type]}
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-950">
              {isEditing ? `Edit ${isBlog ? 'blog post' : 'case study'}` : title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">{description}</p>
          </div>
        </div>

        <form action={isEditing ? updatePostAction : createPostAction} className="space-y-6">
          {isEditing ? <input name="postId" type="hidden" value={editingPost?.id} /> : null}
          <input name="type" type="hidden" value={type} />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor={`${type}-title`}>Title</Label>
              <Input
                id={`${type}-title`}
                name="title"
                onChange={handleTitleChange}
                placeholder={
                  isBlog
                    ? 'Evidence packages that improve review quality'
                    : 'Reducing repeat counterfeit relisting across marketplaces'
                }
                required
                value={titleValue}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`${type}-slug`}>Slug</Label>
              <Input
                id={`${type}-slug`}
                name="slug"
                onChange={handleSlugChange}
                placeholder="Auto-generated from the title."
                value={slugValue}
              />
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor={`${type}-label`}>
                {isBlog ? 'Category' : 'Sector / Context'}
              </Label>
              <Input
                defaultValue={editingPost?.label}
                id={`${type}-label`}
                name="label"
                placeholder={labelHelp}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`${type}-publishedAt`}>Published date</Label>
              <Input
                defaultValue={editingPost?.publishedAt}
                id={`${type}-publishedAt`}
                name="publishedAt"
                type="date"
              />
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor={`${type}-status`}>Status</Label>
              <select
                className="flex h-12 w-full rounded-xl border border-slate-300/80 bg-white px-4 py-3 text-sm text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-[border-color,box-shadow,background-color] duration-200 focus-visible:border-sky-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/10"
                defaultValue={editingPost?.status || 'published'}
                id={`${type}-status`}
                name="status"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor={`${type}-readingTime`}>Reading time</Label>
              <Input
                defaultValue={editingPost?.readingTime}
                id={`${type}-readingTime`}
                name="readingTime"
                placeholder={isBlog ? 'Optional. e.g. 5 min read' : 'Optional'}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor={`${type}-excerpt`}>Excerpt</Label>
            <Textarea
              defaultValue={editingPost?.excerpt}
              id={`${type}-excerpt`}
              name="excerpt"
              placeholder="Short summary shown on the listing page."
              required
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor={`${type}-featuredImage`}>Featured image</Label>
            {editingPost?.featuredImageUrl ? (
              <div className="mb-3 overflow-hidden rounded-[1rem] border border-slate-200 bg-slate-50 p-3">
                <img
                  alt={editingPost.title}
                  className="h-40 w-full rounded-[0.8rem] object-contain bg-white"
                  src={editingPost.featuredImageUrl}
                />
                <label className="mt-3 flex items-center gap-3 text-sm font-medium text-slate-700">
                  <input
                    className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                    name="removeFeaturedImage"
                    type="checkbox"
                  />
                  Remove current featured image
                </label>
              </div>
            ) : null}
            <Input
              accept="image/*"
              id={`${type}-featuredImage`}
              name="featuredImage"
              type="file"
            />
            <p className="text-xs leading-6 text-slate-500">
              {editingPost?.featuredImageUrl
                ? 'Optional. Upload a new JPG, PNG, WEBP, or SVG image up to 5 MB to replace the current featured image.'
                : 'Optional. Upload a JPG, PNG, WEBP, or SVG image up to 5 MB. The file will be stored in Supabase Storage automatically.'}
            </p>
          </div>

          <div className="space-y-2">
            <Label>Article content</Label>
            <ArticleBlockEditor
              initialContent={editingPost ? contentToEditableHtml(editingPost.content) : ''}
              slug={slugValue}
              title={titleValue}
              type={type}
            />
            <p className="text-xs leading-6 text-slate-500">
              Use the rich editor toolbar for headings, lists, links, quotes, and
              inline images. Images upload directly to Supabase Storage and are inserted
              into the article where your cursor is placed.
            </p>
          </div>

          <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
            <input
              className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
              defaultChecked={editingPost?.featured}
              name="featured"
              type="checkbox"
            />
            Feature this {isBlog ? 'blog post' : 'case study'} at the top of its page
          </label>

          <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
            <input
              className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
              defaultChecked={editingPost?.homepageFeatured}
              name="homepageFeatured"
              type="checkbox"
            />
            Include this {isBlog ? 'article' : 'case study'} in the homepage featured
            resources section
          </label>

          <div className="flex flex-wrap items-center gap-3">
            <Button size="lg" type="submit" variant="premium">
              {isEditing ? 'Save changes' : `Save ${CONTENT_TYPE_LABELS[type]}`}
            </Button>
            {isEditing ? (
              <Button asChild size="lg" type="button" variant="outline">
                <Link href={`/blogandcase/dashboard?type=${type}`}>Cancel</Link>
              </Button>
            ) : null}
            <p className="text-sm text-slate-500">
              {isEditing
                ? 'Updates appear immediately on the public resources pages once saved.'
                : 'Published items appear immediately on the public resources pages.'}
            </p>
          </div>
        </form>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <FileText className="h-5 w-5 text-slate-500" />
          <h3 className="text-lg font-semibold text-slate-950">
            Existing {CONTENT_TYPE_LABELS[type]}
          </h3>
        </div>
        <PostList activeEditPostId={editingPost?.id} posts={posts} type={type} />
      </div>
    </div>
  );
}

export function AdminDashboard({
  activeType,
  adminUsername,
  editingPost,
  error,
  message,
  posts,
}: {
  activeType: ContentPostType;
  adminUsername: string;
  editingPost?: ContentPost;
  error?: string;
  message?: string;
  posts: ContentPost[];
}) {
  const blogPosts = posts.filter((post) => post.type === 'blog');
  const caseStudyPosts = posts.filter((post) => post.type === 'case-study');
  const editingBlogPost = editingPost?.type === 'blog' ? editingPost : undefined;
  const editingCaseStudyPost =
    editingPost?.type === 'case-study' ? editingPost : undefined;

  return (
    <div className="space-y-8">
      <div className="surface-panel rounded-[1.9rem] p-7 md:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-slate-500">
              Content admin
            </p>
            <h1 className="mt-4 text-slate-950">Blog and Case Studies</h1>
            <p className="section-copy mt-4 text-[1rem] text-slate-600">
              Publish blog posts and case studies from one workflow, then surface them
              automatically on the public resources pages and in the homepage featured
              resources section.
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-500">
              Homepage partner logos are managed separately in partner admin so trust
              signals can be updated without touching this content workflow.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="sm" variant="outline">
              <Link href="/blogandcase/partners">Manage partners</Link>
            </Button>
            <div className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-600">
              Signed in as <span className="text-slate-950">{adminUsername}</span>
            </div>
            <form action={logoutAction}>
              <Button size="sm" type="submit" variant="outline">
                <LogOut className="h-4 w-4" />
                Sign out
              </Button>
            </form>
          </div>
        </div>

        {message ? (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {message}
          </div>
        ) : null}

        {error ? (
          <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        ) : null}
      </div>

      <Tabs defaultValue={activeType} key={activeType}>
        <TabsList className="h-auto rounded-[1.2rem] bg-slate-100 p-1">
          <TabsTrigger
            className="rounded-[0.95rem] px-4 py-2.5 text-sm font-semibold data-[state=active]:bg-white data-[state=active]:text-slate-950"
            value="blog"
          >
            Blog ({blogPosts.length})
          </TabsTrigger>
          <TabsTrigger
            className="rounded-[0.95rem] px-4 py-2.5 text-sm font-semibold data-[state=active]:bg-white data-[state=active]:text-slate-950"
            value="case-study"
          >
            Case Studies ({caseStudyPosts.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent className="mt-6" value="blog">
          <PostForm
            description="Use this tab for operational articles, platform policy guidance, and insight-led writing that should appear on the public Blog page."
            editingPost={editingBlogPost}
            key={`blog-${editingBlogPost?.id || 'new'}`}
            labelHelp="e.g. Trademark, Operations, Impersonation"
            posts={blogPosts}
            title="Create a blog post"
            type="blog"
          />
        </TabsContent>

        <TabsContent className="mt-6" value="case-study">
          <PostForm
            description="Use this tab for client-facing case studies, structured outcome narratives, and examples that should appear on the public Case Studies page."
            editingPost={editingCaseStudyPost}
            key={`case-study-${editingCaseStudyPost?.id || 'new'}`}
            labelHelp="e.g. Consumer brand, Financial service, Rights holder"
            posts={caseStudyPosts}
            title="Create a case study"
            type="case-study"
          />
        </TabsContent>
      </Tabs>

      <div className="surface-panel-muted rounded-[1.7rem] p-6">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600" />
          <p className="text-sm leading-7 text-slate-600">
            This admin now reads and writes content through Supabase. To access it, the
            signed-in Supabase Auth user must also exist in the <code>public.admin_users</code>{' '}
            table created by the SQL setup file.
          </p>
        </div>
      </div>
    </div>
  );
}
