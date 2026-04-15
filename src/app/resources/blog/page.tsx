import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpenText, Clock3 } from 'lucide-react';
import { Footer } from '@/components/Footer';
import { HeroSignature, MotionItem, MotionSection, MotionStagger } from '@/components/motion';
import { Navbar } from '@/components/Navbar';
import { PostFeatureMedia } from '@/components/resources/PostFeatureMedia';
import { Button } from '@/components/ui/button';
import { getPublishedContentPosts } from '@/lib/content-store';
import { getContentPostHref } from '@/lib/content-types';

export const metadata: Metadata = {
  title: 'Blog | Shieldify IP Resources',
  description:
    'Read Shieldify IP blog insights on platform-aware enforcement, online brand abuse, and evidence-led takedown operations.',
};

export const dynamic = 'force-dynamic';

function formatDate(dateValue: string) {
  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(dateValue));
}

export default async function ResourcesBlogPage() {
  const posts = await getPublishedContentPosts('blog');
  const featuredInsight = posts.find((post) => post.featured) ?? posts[0] ?? null;
  const articles = posts.filter((post) => post.id !== featuredInsight?.id);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main>
        <MotionSection className="hero-deep-gradient relative overflow-hidden px-6 py-24 text-white md:py-32" inView={false}>
          <HeroSignature />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/72 via-slate-900/38 to-transparent" />

          <div className="relative mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <p className="eyebrow-label text-cyan-100/74">Resources / Blog</p>
              <h1 className="mt-7 text-white">
                Writing for teams managing real brand protection pressure
              </h1>
              <p className="text-hero-sub mt-6 text-lg text-cyan-100/82 md:text-[1.08rem]">
                The Shieldify IP blog focuses on platform-aware operations, case preparation
                discipline, and the practical decisions behind defensible online enforcement.
              </p>
            </div>
          </div>
        </MotionSection>

        <MotionSection className="px-6 py-20 md:py-24">
          <div className="mx-auto max-w-6xl">
            {featuredInsight ? (
              <div className="surface-panel rounded-[2rem] p-6 md:p-7">
                <div className="grid gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center">
                  <PostFeatureMedia
                    aspectClassName="aspect-[1.35/1]"
                    post={featuredInsight}
                  />

                  <div className="px-2">
                    <div className="mb-6 flex h-13 w-13 items-center justify-center rounded-[1.2rem] border border-cyan-100/80 bg-[linear-gradient(145deg,rgba(15,23,42,1),rgba(15,23,42,0.9))] text-cyan-300 shadow-[0_18px_36px_rgba(15,23,42,0.12)]">
                      <BookOpenText className="h-5 w-5" />
                    </div>
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-slate-500">
                      {featuredInsight.featured ? 'Featured insight' : featuredInsight.label}
                    </p>
                    <h2 className="mt-4 max-w-3xl text-slate-950">{featuredInsight.title}</h2>
                    <p className="section-copy mt-4 text-[1rem] text-slate-600">
                      {featuredInsight.excerpt}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-500">
                      <div className="flex items-center gap-2">
                        <Clock3 className="h-4 w-4" />
                        <span>{featuredInsight.readingTime}</span>
                      </div>
                      <span>{formatDate(featuredInsight.publishedAt)}</span>
                    </div>
                    <div className="mt-8">
                      <Button asChild size="lg" variant="outline">
                        <Link href={getContentPostHref(featuredInsight)}>
                          Read article
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="surface-panel-muted rounded-[2rem] p-8 text-slate-600 md:p-10">
                No published blog posts yet.
              </div>
            )}
          </div>
        </MotionSection>

        <MotionSection className="bg-slate-50 px-6 py-20 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 max-w-3xl">
              <p className="text-[0.74rem] font-semibold uppercase tracking-[0.22em] text-slate-500">
                Recent topics
              </p>
              <h2 className="mt-4 text-slate-950">Current areas of focus</h2>
            </div>

            <MotionStagger as="div" className="grid gap-6 lg:grid-cols-3">
              {articles.length ? (
                articles.map((article) => (
                  <MotionItem key={article.id}>
                    <article className="surface-panel-muted surface-panel-hover flex h-full flex-col rounded-[1.8rem] p-7">
                      <PostFeatureMedia
                        aspectClassName="aspect-[1.42/1]"
                        className="mb-6"
                        post={article}
                      />
                      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-cyan-300 shadow-[0_14px_28px_rgba(15,23,42,0.1)]">
                        <BookOpenText className="h-4 w-4" />
                      </div>
                      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-slate-500">
                        {article.label}
                      </p>
                      <h3 className="mt-4 text-xl text-slate-950">{article.title}</h3>
                      <p className="mt-4 text-card-body">{article.excerpt}</p>
                      <div className="mt-auto flex items-center justify-between gap-4 pt-6 text-sm text-slate-500">
                        <span>{article.readingTime}</span>
                        <Link
                          href={getContentPostHref(article)}
                          className="font-semibold text-slate-900 transition-colors hover:text-indigo-600"
                        >
                          Read
                        </Link>
                      </div>
                    </article>
                  </MotionItem>
                ))
              ) : (
                <MotionItem className="surface-panel-muted rounded-[1.8rem] p-7 text-slate-600 lg:col-span-3">
                  No additional blog posts published yet.
                </MotionItem>
              )}
            </MotionStagger>
          </div>
        </MotionSection>

        <MotionSection className="px-6 py-20 md:py-24">
          <div className="mx-auto max-w-6xl rounded-[2rem] bg-slate-950 px-8 py-10 text-white shadow-[0_28px_72px_rgba(2,8,23,0.18)] md:px-10 md:py-12">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center">
              <div>
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-cyan-100/70">
                  Next step
                </p>
                <h2 className="mt-4 text-white">
                  Need examples of how these ideas work in practice?
                </h2>
              </div>
              <div className="lg:justify-self-end">
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white/20 bg-white text-slate-950 hover:border-white/30 hover:bg-white/96"
                >
                  <Link href="/resources/case-studies">
                    View Case Studies
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </MotionSection>
      </main>

      <Footer />
    </div>
  );
}
