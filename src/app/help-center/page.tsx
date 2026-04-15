import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  FileText,
  KeyRound,
  LifeBuoy,
  MessageCircleQuestion,
  ShieldCheck,
} from 'lucide-react';
import { Footer } from '@/components/Footer';
import { HeroSignature, MotionItem, MotionSection, MotionStagger } from '@/components/motion';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Help Center | Shieldify IP',
  description: 'Find support guidance for onboarding, account access, documentation readiness, and active enforcement coordination.',
};

const startHereLinks = [
  {
    href: '/documentation',
    title: 'Documentation',
    description: 'Review onboarding requirements, required documents, and the sequence for setup and first enforcement.',
    icon: FileText,
  },
  {
    href: '/faq',
    title: 'FAQ',
    description: 'Get quick answers on authorizations, validation steps, official channel lists, and enforcement readiness.',
    icon: MessageCircleQuestion,
  },
  {
    href: '/platform-logins',
    title: 'Platform Logins',
    description: 'Access the right reporting environment for brand protection, anti-piracy, and Meta IP workflows.',
    icon: KeyRound,
  },
];

const helpTopics = [
  {
    title: 'Account setup and access',
    description:
      'Support for portal onboarding, login routing, contact setup, and the initial configuration of brand and rights-holder details.',
  },
  {
    title: 'Document readiness',
    description:
      'Guidance on Letters of Authorization, trademark or copyright certificates, and how official channels should be submitted.',
  },
  {
    title: 'Validation and enforcement alignment',
    description:
      'Help with test-case review, threshold setting, approved seller lists, and aligning the first enforcement batch to internal expectations.',
  },
  {
    title: 'Ongoing operational support',
    description:
      'Clarification on monitoring rules, enforcement reporting, escalation handling, and communication for active programs.',
  },
];

export default function HelpCenterPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main>
        <MotionSection
          className="hero-deep-gradient relative overflow-hidden px-6 pb-16 pt-24 text-white md:pb-20 md:pt-28"
          inView={false}
        >
          <HeroSignature />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/74 via-slate-900/42 to-transparent" />

          <div className="relative mx-auto max-w-5xl">
            <div className="max-w-3xl">
              <div className="mb-6 flex items-center gap-3 text-cyan-100/78">
                <LifeBuoy className="h-5 w-5" />
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em]">Help Center</p>
              </div>

              <h1 className="text-white">Support guidance for onboarding and active enforcement programs</h1>
              <p className="section-copy mt-6 max-w-none text-base text-cyan-50/88 md:text-[1.05rem]">
                Use the Help Center to find the right starting point for documentation, platform
                access, onboarding readiness, and support during live enforcement operations.
              </p>
            </div>
          </div>
        </MotionSection>

        <MotionSection className="bg-white px-6 py-20 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 max-w-3xl">
              <p className="text-[0.74rem] font-semibold uppercase tracking-[0.22em] text-slate-500">
                Start here
              </p>
              <h2 className="mt-4 text-slate-950">Choose the support path that matches your current stage</h2>
              <p className="section-copy mt-4 text-[1rem] text-slate-600">
                Whether you are preparing documents, looking for answers, or logging into the right
                platform, these are the fastest routes into the information you need.
              </p>
            </div>

            <MotionStagger as="div" className="grid gap-6 lg:grid-cols-3">
              {startHereLinks.map(({ description, href, icon: Icon, title }) => (
                <MotionItem key={title}>
                  <article className="surface-panel surface-panel-hover h-full rounded-[1.8rem] p-7">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-100/80 bg-[linear-gradient(145deg,rgba(15,23,42,1),rgba(15,23,42,0.9))] text-cyan-300 shadow-[0_18px_36px_rgba(15,23,42,0.12)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl text-slate-950">{title}</h3>
                    <p className="mt-4 text-card-body">{description}</p>
                    <div className="mt-6">
                      <Button asChild variant="outline" size="lg">
                        <Link href={href}>
                          Open {title}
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
              <p className="text-[0.74rem] font-semibold uppercase tracking-[0.22em] text-slate-500">
                Support topics
              </p>
              <h2 className="mt-4 text-slate-950">What the Help Center is designed to support</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {helpTopics.map((topic) => (
                <div key={topic.title} className="surface-panel-muted surface-panel-hover rounded-[1.7rem] p-7">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-cyan-300 shadow-[0_14px_28px_rgba(15,23,42,0.1)]">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <h3 className="text-xl text-slate-950">{topic.title}</h3>
                  <p className="mt-3 text-card-body">{topic.description}</p>
                </div>
              ))}
            </div>
          </div>
        </MotionSection>

        <MotionSection className="px-6 py-20 md:py-24">
          <div className="mx-auto max-w-6xl rounded-[2rem] bg-slate-950 px-8 py-10 text-white shadow-[0_28px_72px_rgba(2,8,23,0.18)] md:px-10 md:py-12">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center">
              <div>
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-cyan-100/70">
                  Need direct help?
                </p>
                <h2 className="mt-4 text-white">Contact the Shieldify IP team for onboarding or enforcement support</h2>
                <p className="section-copy mt-4 text-base text-cyan-50/82">
                  If your question is case-specific, urgent, or tied to active reporting, use the
                  contact page so the team can route your request correctly.
                </p>
              </div>

              <div className="flex flex-col gap-4 lg:justify-self-end">
                <Button asChild variant="outline" size="lg" className="border-white/20 bg-white text-slate-950 hover:border-white/30 hover:bg-white/96">
                  <Link href="/contact">
                    Contact Support
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg" className="border-white/15 bg-white/8 text-white hover:bg-white/14">
                  <a href="mailto:info@shieldifyip.com">Email info@shieldifyip.com</a>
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
