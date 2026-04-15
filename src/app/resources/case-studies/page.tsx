import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Footer } from '@/components/Footer';
import { HeroSignature, MotionItem, MotionSection, MotionStagger } from '@/components/motion';
import { Navbar } from '@/components/Navbar';
import { PostFeatureMedia } from '@/components/resources/PostFeatureMedia';
import { Button } from '@/components/ui/button';
import { getPublishedContentPosts } from '@/lib/content-store';
import { getContentPostHref } from '@/lib/content-types';

export const metadata: Metadata = {
  title: 'Case Studies | Shieldify IP Resources',
  description:
    'Review Shieldify IP case studies covering structured brand protection, marketplace enforcement, and impersonation response.',
};

const programBenefits = [
  'Useful for teams building internal business cases for stronger online enforcement',
  'Designed to show workflow structure, not inflated marketing claims',
  'Focused on the kind of operating detail serious organizations actually need',
];

export const dynamic = 'force-dynamic';

export default async function ResourcesCaseStudiesPage() {
  const caseStudies = await getPublishedContentPosts('case-study');

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main>
        <MotionSection className="hero-deep-gradient relative overflow-hidden px-6 py-24 text-white md:py-32" inView={false}>
          <HeroSignature />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/72 via-slate-900/38 to-transparent" />

          <div className="relative mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <p className="eyebrow-label text-cyan-100/74">Resources / Case Studies</p>
              <h1 className="mt-7 text-white">
                Examples of structured online enforcement programs
              </h1>
              <p className="text-hero-sub mt-6 text-lg text-cyan-100/82 md:text-[1.08rem]">
                These case studies show how disciplined intake, evidence design, and
                platform-aware workflows can improve clarity for serious brand protection
                operations.
              </p>
            </div>
          </div>
        </MotionSection>

        <MotionSection className="px-6 py-20 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 max-w-3xl">
              <p className="text-[0.74rem] font-semibold uppercase tracking-[0.22em] text-slate-500">
                Selected case snapshots
              </p>
              <h2 className="mt-4 text-slate-950">
                Structured examples across different exposure patterns
              </h2>
            </div>

            <MotionStagger as="div" className="space-y-6">
              {caseStudies.length ? (
                caseStudies.map((caseStudy) => (
                  <MotionItem key={caseStudy.id}>
                    <article className="surface-panel surface-panel-hover rounded-[1.95rem] p-8 md:p-9">
                      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start">
                        <div>
                          <PostFeatureMedia
                            aspectClassName="aspect-[1.5/1]"
                            className="mb-7"
                            post={caseStudy}
                          />
                          <div className="mb-5 flex h-13 w-13 items-center justify-center rounded-[1.2rem] border border-cyan-100/80 bg-[linear-gradient(145deg,rgba(15,23,42,1),rgba(15,23,42,0.9))] text-cyan-300 shadow-[0_18px_36px_rgba(15,23,42,0.12)]">
                            <ShieldCheck className="h-5 w-5" />
                          </div>
                          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-slate-500">
                            {caseStudy.label}
                          </p>
                          <h3 className="mt-4 text-2xl text-slate-950 md:text-[2rem]">
                            {caseStudy.title}
                          </h3>
                          <p className="section-copy mt-4 text-[1rem] text-slate-600">
                            {caseStudy.excerpt}
                          </p>
                        </div>

                        <div className="surface-panel-muted rounded-[1.5rem] p-6">
                          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-slate-500">
                            Case snapshot
                          </p>
                          <p className="mt-4 text-sm leading-7 text-slate-600">
                            {caseStudy.content.split('\n')[0]}
                          </p>
                          <div className="mt-6 border-t border-slate-200 pt-5">
                            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-slate-500">
                              Read more
                            </p>
                            <div className="mt-4">
                              <Button asChild size="sm" variant="outline">
                                <Link href={getContentPostHref(caseStudy)}>
                                  Open case study
                                  <ArrowRight className="h-4 w-4" />
                                </Link>
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  </MotionItem>
                ))
              ) : (
                <MotionItem className="surface-panel-muted rounded-[1.8rem] p-7 text-slate-600">
                  No published case studies yet.
                </MotionItem>
              )}
            </MotionStagger>
          </div>
        </MotionSection>

        <MotionSection className="bg-slate-50 px-6 py-20 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
              <div>
                <p className="text-[0.74rem] font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Why this section exists
                </p>
                <h2 className="mt-4 text-slate-950">
                  Case studies should clarify execution, not inflate claims
                </h2>
              </div>

              <div className="surface-panel-muted rounded-[1.8rem] p-7">
                <ul className="space-y-4 text-sm text-slate-600">
                  {programBenefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </MotionSection>

        <MotionSection className="px-6 py-20 md:py-24">
          <div className="mx-auto max-w-6xl rounded-[2rem] bg-slate-950 px-8 py-10 text-white shadow-[0_28px_72px_rgba(2,8,23,0.18)] md:px-10 md:py-12">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center">
              <div>
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-cyan-100/70">
                  Further reading
                </p>
                <h2 className="mt-4 text-white">
                  Want the operational perspective behind these examples?
                </h2>
              </div>
              <div className="lg:justify-self-end">
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white/20 bg-white text-slate-950 hover:border-white/30 hover:bg-white/96"
                >
                  <Link href="/resources/blog">
                    Visit the Blog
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
