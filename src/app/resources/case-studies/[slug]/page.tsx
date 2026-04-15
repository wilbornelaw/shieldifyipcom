import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { HeroSignature, MotionSection } from '@/components/motion';
import { Navbar } from '@/components/Navbar';
import { PostContent } from '@/components/resources/PostContent';
import { PostFeatureMedia } from '@/components/resources/PostFeatureMedia';
import { getContentPostBySlug } from '@/lib/content-store';

export const dynamic = 'force-dynamic';

function formatDate(dateValue: string) {
  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(dateValue));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getContentPostBySlug('case-study', slug);

  if (!post) {
    return {
      title: 'Case Studies | Shieldify IP',
    };
  }

  return {
    title: `${post.title} | Shieldify IP Case Studies`,
    description: post.excerpt,
    openGraph: post.featuredImageUrl
      ? {
          images: [{ url: post.featuredImageUrl }],
        }
      : undefined,
  };
}

export default async function CaseStudyPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getContentPostBySlug('case-study', slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main>
        <MotionSection className="hero-deep-gradient relative overflow-hidden px-6 py-24 text-white md:py-32" inView={false}>
          <HeroSignature />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/72 via-slate-900/38 to-transparent" />

          <div className="relative mx-auto max-w-6xl">
            <Link href="/resources/case-studies" className="inline-flex items-center gap-2 text-sm font-medium text-cyan-100/78 transition-colors hover:text-white">
              <ArrowLeft className="h-4 w-4" />
              Back to Case Studies
            </Link>

            <div className="mt-10 max-w-4xl">
              <p className="eyebrow-label text-cyan-100/74">{post.label}</p>
              <h1 className="mt-7 text-white">{post.title}</h1>
              <p className="text-hero-sub mt-6 text-lg text-cyan-100/82 md:text-[1.08rem]">
                {post.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-cyan-100/70">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Case study</span>
                </div>
                <span>{formatDate(post.publishedAt)}</span>
              </div>
            </div>
          </div>
        </MotionSection>

        <section className="px-6 py-20 md:py-24">
          <div className="mx-auto max-w-4xl">
            <PostFeatureMedia
              aspectClassName="aspect-[1.78/1]"
              className="mb-8"
              post={post}
            />
            <div className="surface-panel rounded-[2rem] p-8 md:p-10">
              <PostContent content={post.content} />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
