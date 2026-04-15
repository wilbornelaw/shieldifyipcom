import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, ArrowUpRight, FileCheck2, ShieldCheck, Video } from 'lucide-react';
import { Footer } from '@/components/Footer';
import { HeroSignature, MotionItem, MotionSection, MotionStagger } from '@/components/motion';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import antiPiracyToolPreview from '../../../AntiPiracyTool.png';
import brandProtectionToolPreview from '../../../BrandProtectionTool.png';
import metaIpReportingToolPreview from '../../../MetaIPReportingTool.png';

export const metadata: Metadata = {
  title: 'Platform Logins | Shieldify IP',
  description: 'Access Shieldify IP brand protection, anti-piracy, and Meta reporting platforms.',
};

const platforms = [
  {
    eyebrow: 'Brand Protection',
    title: 'Brand Protection',
    description:
      'Access the Brand Protection platform to manage trademark enforcement, counterfeit takedowns, and impersonation reports.',
    href: 'https://bp.shieldifyip.com/',
    icon: ShieldCheck,
  },
  {
    eyebrow: 'Content Protection',
    title: 'Anti-Piracy',
    description:
      'Increase the value of your content by reducing the visibility of piracy and maximizing traffic to authorized sources.',
    href: 'https://ap.shieldifyip.com/',
    icon: Video,
  },
  {
    eyebrow: 'Meta Platform Access',
    title: 'Meta IP Reporting Tools',
    description:
      "Use Meta's IP reporting tools to submit trademark and copyright complaints across Facebook and Instagram through structured rights-owner workflows.",
    href: 'https://ipmeta.shieldifyip.com/',
    icon: FileCheck2,
  },
];

const platformPreviews = [
  {
    eyebrow: 'Brand Protection preview',
    title: 'Brand Protection dashboard',
    description:
      'A unified operating view for monitored channels, active reviews, enforcement status, and evidence-backed case handling across online platforms.',
    bullets: [
      'Cross-platform monitoring and case visibility',
      'Evidence preview, queue status, and recent enforcement activity',
      'Built for trademark misuse, counterfeit, and impersonation workflows',
    ],
    href: 'https://bp.shieldifyip.com/',
    cta: 'Open Brand Protection',
    image: brandProtectionToolPreview,
    alt: 'Shieldify IP Brand Protection dashboard preview',
    icon: ShieldCheck,
  },
  {
    eyebrow: 'Anti-Piracy preview',
    title: 'Anti-Piracy operations dashboard',
    description:
      'A takedown-focused control surface for infringing links, pending removals, detection trends, content libraries, and operational status across piracy-heavy environments.',
    bullets: [
      'Detection feed and takedown success monitoring',
      'Protected assets library and platform health view',
      'Designed for repeat reporting and content-protection teams',
    ],
    href: 'https://ap.shieldifyip.com/',
    cta: 'Open Anti-Piracy',
    image: antiPiracyToolPreview,
    alt: 'Shieldify IP Anti-Piracy dashboard preview',
    icon: Video,
  },
  {
    eyebrow: 'Meta platform preview',
    title: 'Meta IP Reporting Tools in use',
    description:
      'A live moderation workspace used to review queues, track submission outcomes, and manage active Meta-related reporting decisions with less operational noise.',
    bullets: [
      'Admin console visibility across live reporting queues',
      'Structured review for pending, removed, and rejected outcomes',
      'Clearer moderation routing for rights-owner and admin teams',
    ],
    href: 'https://ipmeta.shieldifyip.com/',
    cta: 'Open Meta IP Reporting Tools',
    image: metaIpReportingToolPreview,
    alt: 'Shieldify IP Meta IP Reporting Tools dashboard preview',
    icon: FileCheck2,
  },
];

export default function PlatformLoginsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        <section className="hero-deep-gradient relative overflow-hidden px-6 py-24 text-white md:py-32">
          <HeroSignature />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-900/36 to-transparent" />

          <MotionSection className="relative mx-auto max-w-6xl" inView={false}>
            <p className="eyebrow-label text-cyan-100/76">Secure platform access</p>
            <div className="mt-8 max-w-3xl">
              <h1 className="text-white">Platform Logins</h1>
              <p className="text-hero-sub mt-5 text-lg text-cyan-100/80 md:text-[1.08rem]">
                Access the correct reporting environment for brand protection, anti-piracy, and
                platform-specific rights enforcement workflows.
              </p>
            </div>
          </MotionSection>
        </section>

        <MotionSection className="relative px-6 py-20 md:py-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.07),transparent_34%)]" />

          <div className="relative mx-auto max-w-6xl">
            <div className="mb-10 max-w-3xl md:mb-14">
              <p className="text-[0.74rem] font-semibold uppercase tracking-[0.22em] text-slate-500">
                Available environments
              </p>
              <h2 className="mt-4 text-slate-950">Choose the platform aligned to your workflow</h2>
              <p className="section-copy mt-4 text-[1rem] text-slate-600">
                Each login route supports a different enforcement stream. Use the destination below
                that matches your active case type or reporting process.
              </p>
            </div>

            <MotionStagger as="div" className="space-y-6">
              {platforms.map(({ description, eyebrow, href, icon: Icon, title }) => (
                <MotionItem key={title}>
                  <article className="surface-panel surface-panel-hover rounded-[1.85rem] p-7 md:p-9">
                    <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                      <div className="max-w-3xl">
                        <div className="mb-5 flex items-start gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-100/80 bg-[linear-gradient(145deg,rgba(15,23,42,1),rgba(15,23,42,0.9))] text-cyan-300 shadow-[0_18px_36px_rgba(15,23,42,0.12)]">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="pt-0.5">
                            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-slate-500">
                              {eyebrow}
                            </p>
                            <h3 className="mt-3 text-2xl text-slate-950 md:text-[2rem]">{title}</h3>
                          </div>
                        </div>

                        <p className="section-copy text-[1rem] text-slate-600">{description}</p>
                      </div>

                      <div className="flex shrink-0 items-center">
                        <Button asChild variant="premium" size="lg" className="min-w-[10rem]">
                          <a href={href} rel="noreferrer" target="_blank">
                            Login
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        </Button>
                      </div>
                    </div>
                  </article>
                </MotionItem>
              ))}
            </MotionStagger>
          </div>
        </MotionSection>

        <MotionSection className="bg-slate-50 px-6 py-20 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 max-w-3xl md:mb-14">
              <p className="text-[0.74rem] font-semibold uppercase tracking-[0.22em] text-slate-500">
                Product proof
              </p>
              <h2 className="mt-4 text-slate-950">Working product environments</h2>
              <p className="section-copy mt-4 text-[1rem] text-slate-600">
                Real interface previews from the environments used for brand protection, anti-piracy,
                and Meta-related rights reporting.
              </p>
            </div>

            <MotionStagger as="div" className="space-y-8">
              {platformPreviews.map(({ alt, bullets, cta, description, eyebrow, href, icon: Icon, image, title }, index) => (
                <MotionItem key={title}>
                  <article className="surface-panel rounded-[2rem] p-4 md:p-5">
                    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:items-start">
                      <div className={index % 2 === 1 ? 'lg:order-2' : undefined}>
                        <div className="overflow-hidden rounded-[1.6rem] border border-slate-200/80 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
                          <Image
                            src={image}
                            alt={alt}
                            className="h-auto w-full object-cover object-top"
                            priority={false}
                          />
                        </div>
                      </div>

                      <div className={index % 2 === 1 ? 'lg:order-1' : undefined}>
                        <div className="surface-panel-muted rounded-[1.9rem] p-8 md:p-9">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-100/80 bg-[linear-gradient(145deg,rgba(15,23,42,1),rgba(15,23,42,0.9))] text-cyan-300 shadow-[0_18px_36px_rgba(15,23,42,0.12)]">
                            <Icon className="h-5 w-5" />
                          </div>
                          <p className="mt-5 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-slate-500">
                            {eyebrow}
                          </p>
                          <h3 className="mt-4 text-2xl text-slate-950 md:text-[2rem]">{title}</h3>
                          <p className="section-copy mt-4 text-[1rem] text-slate-600">{description}</p>

                          <ul className="mt-6 space-y-3 text-sm text-slate-600">
                            {bullets.map((bullet) => (
                              <li key={bullet} className="flex items-start gap-3">
                                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-8 border-t border-slate-200 pt-6">
                            <Button asChild variant="outline" size="lg">
                              <a href={href} rel="noreferrer" target="_blank">
                                {cta}
                                <ArrowUpRight className="h-4 w-4" />
                              </a>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </MotionItem>
              ))}
            </MotionStagger>
          </div>
        </MotionSection>

        <MotionSection className="hero-deep-gradient relative overflow-hidden px-6 py-18 text-white md:py-20">
          <HeroSignature className="opacity-70" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:7.5rem_7.5rem] opacity-[0.08]" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/30 via-transparent to-slate-950/20" />

          <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start lg:gap-16">
            <MotionItem>
              <h2 className="max-w-[11ch] text-white">Ready to See It in Action?</h2>
            </MotionItem>

            <MotionItem className="max-w-xl lg:justify-self-end" delay={0.08}>
              <p className="section-copy text-lg text-cyan-50/88 md:text-[1.12rem]">
                Get a firsthand look at how our technology works - and how it can work for you.
              </p>

              <div className="mt-8">
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white/20 bg-white text-slate-950 shadow-[0_16px_34px_rgba(2,8,23,0.22)] hover:border-white/30 hover:bg-white/96"
                >
                  <Link href="/contact">
                    Request a demo
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </MotionItem>
          </div>
        </MotionSection>
      </main>

      <Footer />
    </div>
  );
}
