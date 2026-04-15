import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpenText, BriefcaseBusiness, CheckCircle2, Radar } from 'lucide-react';
import { Footer } from '@/components/Footer';
import { HeroSignature, MotionItem, MotionSection, MotionStagger } from '@/components/motion';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Resources | Shieldify IP',
  description: 'Explore Shieldify IP blog insights and case studies for brand protection, takedowns, and platform enforcement.',
};

const resourceHubs = [
  {
    href: '/resources/blog',
    label: 'Blog',
    title: 'Operational insights for modern brand protection',
    description:
      'Practical writing on enforcement workflows, evidence handling, platform policy fit, and how serious teams structure online protection programs.',
    bullets: [
      'Platform-aware reporting guidance',
      'Evidence and submission best practices',
      'Program design insights for legal and brand teams',
    ],
    icon: BookOpenText,
  },
  {
    href: '/resources/case-studies',
    label: 'Case Studies',
    title: 'Examples of structured enforcement in practice',
    description:
      'Case snapshots showing how counterfeit, impersonation, and trademark misuse matters can be organized, escalated, and resolved through disciplined workflows.',
    bullets: [
      'Cross-platform takedown coordination',
      'Repeat-offender and escalation scenarios',
      'Commercially focused outcome framing',
    ],
    icon: BriefcaseBusiness,
  },
];

const resourceThemes = [
  {
    title: 'Policy-aware thinking',
    description:
      'Content built around how platforms actually review complaints, not generic brand-protection theory.',
  },
  {
    title: 'Operational clarity',
    description:
      'Structured guidance on intake, documentation, routing, and follow-up for active enforcement programs.',
  },
  {
    title: 'Commercial relevance',
    description:
      'Resources focused on the needs of legal, compliance, brand, and trust teams dealing with live online abuse.',
  },
];

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main>
        <MotionSection className="hero-deep-gradient relative overflow-hidden px-6 py-24 text-white md:py-32" inView={false}>
          <HeroSignature />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/72 via-slate-900/40 to-transparent" />

          <div className="relative mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <p className="eyebrow-label text-cyan-100/74">Resources</p>
              <h1 className="mt-7 text-white">Guidance, insight, and case-led perspective for online enforcement</h1>
              <p className="text-hero-sub mt-6 text-lg text-cyan-100/82 md:text-[1.08rem]">
                Explore Shieldify IP resources built for teams managing trademark misuse, counterfeit exposure,
                impersonation, and platform-specific takedown workflows.
              </p>
            </div>
          </div>
        </MotionSection>

        <MotionSection className="px-6 py-20 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 max-w-3xl">
              <p className="text-[0.74rem] font-semibold uppercase tracking-[0.22em] text-slate-500">Browse by type</p>
              <h2 className="mt-4 text-slate-950">Start with the resource format that fits your need</h2>
              <p className="section-copy mt-4 text-[1rem] text-slate-600">
                Use the blog for practical guidance and the case studies section for structured examples of how
                enforcement programs can be executed across high-risk digital environments.
              </p>
            </div>

            <MotionStagger className="grid gap-6 lg:grid-cols-2" as="div">
              {resourceHubs.map(({ bullets, description, href, icon: Icon, label, title }) => (
                <MotionItem key={href}>
                  <article className="surface-panel surface-panel-hover rounded-[1.9rem] p-8 md:p-9">
                    <div className="mb-6 flex h-13 w-13 items-center justify-center rounded-[1.2rem] border border-cyan-100/80 bg-[linear-gradient(145deg,rgba(15,23,42,1),rgba(15,23,42,0.9))] text-cyan-300 shadow-[0_18px_36px_rgba(15,23,42,0.12)]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-slate-500">{label}</p>
                    <h3 className="mt-4 text-2xl text-slate-950 md:text-[2rem]">{title}</h3>
                    <p className="section-copy mt-4 text-[1rem] text-slate-600">{description}</p>

                    <ul className="mt-6 space-y-3 text-sm text-slate-600">
                      {bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      <Button asChild variant="outline" size="lg">
                        <Link href={href}>
                          View {label}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </article>
                </MotionItem>
              ))}
            </MotionStagger>
          </div>
        </MotionSection>

        <MotionSection className="bg-slate-50 px-6 py-20 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 max-w-3xl">
              <p className="text-[0.74rem] font-semibold uppercase tracking-[0.22em] text-slate-500">What to expect</p>
              <h2 className="mt-4 text-slate-950">Built for teams dealing with live digital exposure</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {resourceThemes.map(({ description, title }) => (
                <div key={title} className="surface-panel-muted surface-panel-hover rounded-[1.7rem] p-7">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-cyan-300 shadow-[0_14px_28px_rgba(15,23,42,0.1)]">
                    <Radar className="h-4 w-4" />
                  </div>
                  <h3 className="text-xl text-slate-950">{title}</h3>
                  <p className="mt-3 text-card-body">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </MotionSection>
      </main>

      <Footer />
    </div>
  );
}
