import Link from 'next/link';
import { ArrowRight, BookOpenText, BriefcaseBusiness, Clock3 } from 'lucide-react';
import { MotionItem, MotionSection, MotionStagger } from '@/components/motion';
import { PostFeatureMedia } from '@/components/resources/PostFeatureMedia';
import { Button } from '@/components/ui/button';
import { getContentPostHref, type ContentPost } from '@/lib/content-types';

function formatDate(dateValue: string) {
  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(dateValue));
}

export function FeaturedResourcesSection({
  posts,
}: {
  posts: ContentPost[];
}) {
  if (!posts.length) {
    return null;
  }

  return (
    <MotionSection className="bg-slate-50 px-6 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-[0.74rem] font-semibold uppercase tracking-[0.22em] text-slate-500">
              Featured resources
            </p>
            <h2 className="mt-4 text-slate-950">
              Recent thinking and case-led perspective from the Shieldify IP team
            </h2>
            <p className="section-copy mt-4 text-[1rem] text-slate-600">
              A curated selection of blog articles and case studies for teams managing
              active brand protection, takedowns, and platform-specific enforcement.
            </p>
          </div>

          <div className="lg:shrink-0">
            <Button asChild size="lg" variant="outline">
              <Link href="/resources">
                Explore Resources
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <MotionStagger as="div" className="grid gap-6 lg:grid-cols-3">
          {posts.map((post) => {
            const Icon = post.type === 'blog' ? BookOpenText : BriefcaseBusiness;

            return (
              <MotionItem key={post.id}>
                <article className="surface-panel-muted surface-panel-hover flex h-full flex-col rounded-[1.8rem] p-7">
                  <PostFeatureMedia
                    aspectClassName="aspect-[1.42/1]"
                    className="mb-6"
                    post={post}
                  />

                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-cyan-300 shadow-[0_14px_28px_rgba(15,23,42,0.1)]">
                    <Icon className="h-4 w-4" />
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-slate-500">
                      {post.type === 'blog' ? 'Blog' : 'Case Study'}
                    </span>
                    <span className="rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-indigo-700">
                      {post.label}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl text-slate-950">{post.title}</h3>
                  <p className="mt-4 text-card-body">{post.excerpt}</p>

                  <div className="mt-auto flex flex-wrap items-center gap-4 pt-6 text-sm text-slate-500">
                    {post.readingTime ? (
                      <span className="inline-flex items-center gap-2">
                        <Clock3 className="h-4 w-4" />
                        {post.readingTime}
                      </span>
                    ) : null}
                    <span>{formatDate(post.publishedAt)}</span>
                  </div>

                  <div className="pt-6">
                    <Button asChild size="sm" variant="outline">
                      <Link href={getContentPostHref(post)}>
                        Read more
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </article>
              </MotionItem>
            );
          })}
        </MotionStagger>
      </div>
    </MotionSection>
  );
}
