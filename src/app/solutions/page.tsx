import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { HeroSignature, MotionFaqItem, MotionItem, MotionReveal, MotionSection, MotionStagger } from '@/components/motion';
import { StructuredData } from '@/components/StructuredData';
import { Button } from '@/components/ui/button';
import { createStructuredDataGraph, getOrganizationJsonLd, getServiceJsonLd } from '@/lib/structured-data';
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

type DisclosureItem = { question: string; answer: string };

const solutions = [
  {
    title: 'Trademark Enforcement',
    summary: 'Unauthorized use of brand names, logos, trade dress and confusingly similar marks across social media, marketplaces and websites.',
    cases: [
      'Fake pages using your brand on Meta',
      'Marketplace listings quoting your registered marks',
      'Unofficial websites copying brand identity',
      'Unauthorized business pages implying affiliation',
    ],
    support: ['Infringement review', 'Evidence packaging', 'Platform complaint preparation', 'Escalation support'],
    impact: 'Maintains brand integrity, prevents customer confusion and protects registration rights.',
  },
  {
    title: 'Copyright Enforcement',
    summary: 'Unauthorized use of product imagery, video, creative content, and marketing materials deployed without permission.',
    cases: [
      'Copied product images on reseller stores',
      'Stolen branded videos on social accounts',
      'Unauthorized reposting of protected media',
      'Replicated promotional collateral',
    ],
    support: ['Ownership framing', 'Content mapping', 'Rights assertion support', 'Platform filing workflows'],
    impact: 'Preserves content value, prevents IP dilution and strengthens legal position for rights assertion.',
  },
  {
    title: 'Counterfeit Listing Removal',
    summary: 'Takedowns of counterfeit products and misleading marketplace listings that damage reputation and revenue.',
    cases: [
      'Fake Shopee / Lazada listings',
      'Non-authorized stores using your brand',
      'Copied packaging or fake claims',
      'Repeat seller abuse over time',
    ],
    support: ['Listing review', 'Comparative evidence', 'Complaint submission', 'Repeat offender tracking'],
    impact: 'Reduces gray-market risk, avoids counterfeit claims and protects distribution channels.',
  },
  {
    title: 'Impersonation & Fake Account Removal',
    summary: 'Action against cloned profiles, fake support pages and scam identities that impersonate brand leaders.',
    cases: [
      'Fake Facebook support pages',
      'Impersonation of executives',
      'Fake Instagram/TikTok brand accounts',
      'Phishing accounts using your name',
    ],
    support: ['Account review', 'Identity mismatch evidence', 'Platform reporting', 'Escalation support'],
    impact: 'Protects reputation, customer trust and avoids phishing exposure.',
  },
  {
    title: 'Brand Abuse & Unauthorized Asset Use',
    summary: 'Unapproved use of logos, campaigns, or assets in misleading or abusive contexts.',
    cases: [
      'Unauthorized ad creatives using brand mark',
      'Misuse of official brand visuals',
      'Suspicious promotional content',
      'Abusive content using brand identity',
    ],
    support: ['Misuse classification', 'Ownership framing', 'Evidence collection', 'Structured reporting'],
    impact: 'Preserves brand equity, prevents reputational harm and ensures marketing specificity.',
  },
];

export const metadata: Metadata = {
  title: 'Solutions | Shieldify IP',
  description: 'Explore Shieldify IP enforcement solutions for trademark, copyright, counterfeit, impersonation, and brand abuse.',
};

const servicePaths: Record<string, string> = {
  'Trademark Enforcement': '/services/trademark',
  'Copyright Enforcement': '/services/copyright',
  'Counterfeit Listing Removal': '/services/counterfeit',
  'Impersonation & Fake Account Removal': '/services/impersonation',
  'Brand Abuse & Unauthorized Asset Use': '/services/brand-abuse',
};

const faq: DisclosureItem[] = [
  {
    question: 'What types of platforms does Shieldify IP support?',
    answer: 'Meta, TikTok, YouTube, Instagram, e-commerce marketplaces, regional storefronts and direct website hosts are covered by our operational workflows.',
  },
  {
    question: 'Do you handle trademark and copyright cases?',
    answer: 'Yes, we offer dedicated enforcement paths for trademarks, copyrights, counterfeit matters and broader brand abuse incidents.',
  },
  {
    question: 'What should I prepare before submitting a case?',
    answer: 'Collect URLs, proof of rights, sample evidence, prior takedown attempts and any registration data to accelerate submission.',
  },
  {
    question: 'Can you assist with repeat infringers?',
    answer: 'Absolutely; we track repeat offenders, maintain escalation logs, and apply parallel action plans to prevent recurrent attacks.',
  },
  {
    question: 'Do you support authorized representatives or agents?',
    answer: 'Yes, our process is built for law firms and agents acting on behalf of rights holders with required authorization artifacts.',
  },
];


export default function SolutionsPage() {
  const structuredData = createStructuredDataGraph(
    getOrganizationJsonLd(),
    ...getServiceJsonLd()
  );

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <StructuredData data={structuredData} />
      <Navbar />

      <main>
        {/* HERO */}
        <MotionSection className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 text-white pt-32 pb-32" inView={false}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_rgba(56,189,248,0.2),_transparent_55%),radial-gradient(circle_at_80%_60%,_rgba(147,197,253,0.13),_transparent_45%)] pointer-events-none" />
          <HeroSignature />
          <div className="relative max-w-5xl mx-auto px-6">
            <MotionStagger className="space-y-8" delayChildren={0.08} inView={false} staggerChildren={0.08}>
              <MotionItem as="div">
                <p className="text-xs uppercase tracking-widest text-cyan-200/70 mb-4">Enforcement solutions</p>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight">
                  Enforcement Solutions Built for Modern Brand Risk
                </h1>
              </MotionItem>
              <MotionItem as="div">
                <p className="text-hero-sub text-xl md:text-2xl text-cyan-100">
                  Shieldify IP coordinates structured enforcement across trademark misuse, copyright abuse, counterfeit listings, impersonation, and platform-based brand infringement.
                </p>
              </MotionItem>
              <MotionItem as="div">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-4">
                <Link href="/#contact" passHref>
                  <Button size="lg" className="shadow-2xl text-base">
                    Submit a Case
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/#contact" passHref>
                  <Button variant="secondary" size="lg" className="text-white border-white/50 bg-white/10 hover:bg-white/20 text-base">
                    Talk to an Expert
                  </Button>
                </Link>
                </div>
              </MotionItem>
            </MotionStagger>
          </div>
        </MotionSection>

        {/* INTRO: Context & Scope */}
        <MotionSection className="py-32 bg-white">
          <div className="max-w-3xl mx-auto px-6">
            <MotionStagger className="space-y-6" delayChildren={0.05} staggerChildren={0.06}>
              <MotionItem as="div">
                <p className="text-sm uppercase tracking-wider text-indigo-600 font-semibold">Our scope of support</p>
              </MotionItem>
              <MotionItem as="div">
                <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">
                  Online brand protection across five core enforcement categories
                </h2>
              </MotionItem>
              <MotionItem as="div">
                <p className="section-copy text-lg text-slate-700">
                  Whether it's trademark misuse, copyright infringement, counterfeit listings, impersonation accounts, or brand abuse across social platforms and marketplaces, Shieldify IP operates with the same operational rigor: structured case intake, evidence validation, platform-specific complaint routing, and escalation support.
                </p>
              </MotionItem>
              <MotionItem as="div">
                <p className="section-copy section-copy-tight text-base text-slate-600">
                  Each enforcement category has distinct platform requirements, evidence thresholds, and escalation paths. We account for these differences in every submission.
                </p>
              </MotionItem>
            </MotionStagger>
          </div>
        </MotionSection>

        {/* SOLUTIONS: Editorial layout per solution */}
        {solutions.map((item, index) => (
          <MotionSection
            key={item.title}
            className={index % 2 === 0 ? 'py-28 bg-slate-50' : 'py-28 bg-white'}
          >
            <div className="max-w-5xl mx-auto px-6">
              <Link href={servicePaths[item.title]} className="block group">
                <div className="grid lg:grid-cols-[1.1fr_1.2fr] gap-14 items-start">
                  <MotionStagger className="space-y-6" delayChildren={0.05} staggerChildren={0.06}>
                    <MotionItem as="div">
                      <p className="text-xs uppercase tracking-widest text-indigo-600 font-semibold mb-6">Service category {index + 1} of 5</p>
                      <h2 className="text-3xl md:text-4xl font-extrabold leading-tight text-slate-900 mb-6 group-hover:text-indigo-600 transition-colors">
                        {item.title}
                      </h2>
                      <p className="text-lg text-slate-700 leading-relaxed mb-8">
                        {item.summary}
                      </p>
                      <p className="text-sm text-slate-600 italic mb-8 pb-6 border-b border-slate-200">
                        <span className="font-semibold text-slate-900">Operational impact:</span> {item.impact}
                      </p>
                    </MotionItem>

                    <MotionItem as="div" className="space-y-6">
                      <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 mb-4">How we support this</h3>
                        <MotionStagger as="ul" className="space-y-3" delayChildren={0.05} staggerChildren={0.05}>
                          {item.support.map((supportItem) => (
                            <MotionItem as="li" key={`${item.title}-${supportItem}`} className="flex items-start gap-3">
                              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-indigo-100 text-indigo-700 flex-shrink-0 mt-0.5">
                                <CheckCircle2 className="h-4 w-4" />
                              </span>
                              <span className="text-slate-700">{supportItem}</span>
                            </MotionItem>
                          ))}
                        </MotionStagger>
                      </div>
                    </MotionItem>
                  </MotionStagger>

                  <MotionReveal className="lg:pt-2" delay={0.08}>
                    <div className={`rounded-[1.7rem] p-8 ${
                      index % 2 === 0
                        ? 'surface-panel surface-panel-hover'
                        : 'surface-panel-muted surface-panel-hover'
                    }`}>
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 mb-6">Typical emergence scenarios</h3>
                      <MotionStagger as="ul" className="space-y-4" delayChildren={0.08} staggerChildren={0.05}>
                        {item.cases.map((caseItem) => (
                          <MotionItem as="li" key={caseItem} className="flex items-start gap-3">
                            <ShieldCheck className="h-5 w-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                            <span className="text-slate-700">{caseItem}</span>
                          </MotionItem>
                        ))}
                      </MotionStagger>
                    </div>
                  </MotionReveal>
                </div>
              </Link>
            </div>
          </MotionSection>
        ))}

        {/* PLATFORM CONTEXT: Editorial narrative */}
        <MotionSection className="py-28 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <p className="text-xs uppercase tracking-wider text-indigo-600 font-semibold mb-6">Platform intelligence</p>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900 mb-8">
              Enforcement strategy varies by platform environment
            </h2>
            <p className="section-copy mb-12 text-lg text-slate-700">
              Social networks, marketplaces, and independent websites each operate under different policy frameworks and evidence expectations. Shieldify IP coordinates channel-specific complaint strategies for each.
            </p>

            <div className="space-y-6">
              <div className="surface-panel-muted surface-panel-hover rounded-[1.65rem] p-8">
                <h3 className="text-lg font-semibold text-slate-900 mb-3">Social Platforms</h3>
                <p className="text-slate-700">Meta, TikTok, YouTube, Threads and similar networks require identity proofing, detailed screenshots and contextual policy collection before submission. Escalation paths are strict; most cases resolve or are rejected within 48-72 hours.</p>
              </div>

              <div className="surface-panel-muted surface-panel-hover rounded-[1.65rem] p-8">
                <h3 className="text-lg font-semibold text-slate-900 mb-3">Marketplaces</h3>
                <p className="text-slate-700">Amazon, eBay, Shopify, Lazada and regional sellers demand SKU-level evidence, proof of rights, and prior counterfeit history references. Cases often require direct seller outreach. Repeat offenders are tracked across listings.</p>
              </div>

              <div className="surface-panel-muted surface-panel-hover rounded-[1.65rem] p-8">
                <h3 className="text-lg font-semibold text-slate-900 mb-3">Independent Websites</h3>
                <p className="text-slate-700">Direct site host takedowns require clear domain ownership, DMCA and TM notice compliance, and monitoring for reappearance. Hosting provider escalation is often the fastest path.</p>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* PROCESS: Premium timeline */}
        <MotionSection className="py-28 bg-slate-50">
          <div className="max-w-5xl mx-auto px-6">
            <p className="text-xs uppercase tracking-wider text-indigo-600 font-semibold mb-6">Operational delivery</p>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900 mb-10">
              Structured enforcement workflow
            </h2>

            <MotionStagger className="space-y-5" delayChildren={0.08} staggerChildren={0.08}>
              {[
                { step: 1, title: 'Case intake and scope qualification', desc: 'Initial review to determine infringement type, applicable platforms, and legal jurisdiction.' },
                { step: 2, title: 'Evidence and rights validation', desc: 'Verify ownership, registration status, and gather supporting documentation.' },
                { step: 3, title: 'Channel-specific filing strategy', desc: 'Route complaint through appropriate platform-specific forms and escalation paths.' },
                { step: 4, title: 'Complaint execution and escalation', desc: 'Submit with platform-specific evidence packaging and legal-ready language.' },
                { step: 5, title: 'Status tracking and next-step recommendations', desc: 'Monitor outcomes and provide options for repeat offenders or appeals.' },
              ].map((item) => (
                <MotionItem key={item.step} className="surface-panel surface-panel-hover rounded-[1.65rem] p-7">
                  <div className="flex items-start gap-4">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-indigo-700 text-white font-semibold text-sm flex-shrink-0">
                      {item.step}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.title}</h3>
                      <p className="text-slate-700">{item.desc}</p>
                    </div>
                  </div>
                </MotionItem>
              ))}
            </MotionStagger>
          </div>
        </MotionSection>

        {/* WHY SHIELDIFY: Premium narrative */}
        <MotionSection className="py-28 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <p className="text-xs uppercase tracking-wider text-indigo-600 font-semibold mb-6">Core strengths</p>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900 mb-10">
              Why compliance-focused teams choose Shieldify IP
            </h2>

            <MotionStagger className="grid gap-6 md:grid-cols-2" delayChildren={0.08} staggerChildren={0.06}>
              {[
                "Platform-aware complaint handling tailored to each channel's submission and evidence requirements.",
                'Audit-ready case structure with time-stamped actions, evidence logs, and compliance checkpoints.',
                'Faster case qualification through structured intake and rights validation workflows.',
                'Escalation-oriented workflows designed for repeat offenders and complex multi-platform scenarios.',
                'Dedicated support for legal and compliance teams requiring documented, defensible enforcement.',
                'Ongoing brand protection capacity with monitoring and re-check automation for takedown sustainability.',
              ].map((value, idx) => (
                <MotionItem key={value} className="border-b border-slate-200 pb-6 last:border-b-0">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-indigo-600 flex-shrink-0 mt-0.5" />
                    <p className="section-copy section-copy-tight text-base text-slate-700">{value}</p>
                  </div>
                </MotionItem>
              ))}
            </MotionStagger>
          </div>
        </MotionSection>

        {/* WHEN NEEDED: Simple editorial */}
        <MotionSection className="py-28 bg-slate-50">
          <div className="max-w-5xl mx-auto px-6">
            <p className="text-xs uppercase tracking-wider text-indigo-600 font-semibold mb-6">Self-qualification</p>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900 mb-10">
              When this support is usually needed
            </h2>

            <MotionStagger className="grid gap-6 md:grid-cols-2" delayChildren={0.08} staggerChildren={0.06}>
              {[
                'Unauthorized use of a registered trademark across platforms or marketplaces.',
                'Copied product images, videos, or campaign materials without permission.',
                'Fake Facebook, Instagram, or TikTok pages claiming to represent your brand.',
                'Counterfeit marketplace listings on Amazon, Shopee, Lazada, or regional storefronts.',
                'Repeated coordinated brand abuse across multiple channels or repeat offenders.',
                'Executive impersonation, phishing, or scam accounts using your company identity.',
              ].map((scenario, idx) => (
                <MotionItem key={scenario} className="surface-panel surface-panel-hover rounded-[1.25rem] p-6">
                  <p className="text-slate-700">{scenario}</p>
                </MotionItem>
              ))}
            </MotionStagger>
          </div>
        </MotionSection>

        {/* CTA: Premium inquiry */}
        <MotionSection className="py-28 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <MotionReveal className="rounded-2xl bg-gradient-to-br from-indigo-50 to-slate-50 border border-indigo-200 p-10 md:p-14" distance={18}>
              <p className="text-xs uppercase tracking-wider text-indigo-600 font-semibold mb-4">Next step</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
                Ready to assess your enforcement options?
              </h2>
              <p className="section-copy section-copy-tight mb-8 text-lg text-slate-700">
                Submit your case details and Shieldify IP will route your case to the appropriate enforcement track with a rapid initial assessment.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/#contact" passHref>
                  <Button size="lg" className="shadow-lg text-base">
                    Submit a Case
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/#contact" passHref>
                  <Button variant="outline" size="lg" className="border-indigo-300 text-slate-900 text-base">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </MotionReveal>
          </div>
        </MotionSection>

        {/* FAQ: Clean & minimal */}
        <MotionSection className="py-28 bg-slate-50">
          <div className="max-w-4xl mx-auto px-6">
            <p className="text-xs uppercase tracking-wider text-indigo-600 font-semibold mb-6">Common questions</p>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900 mb-12">
              Frequently asked questions
            </h2>

            <MotionStagger className="space-y-5" delayChildren={0.08} staggerChildren={0.05}>
              {faq.map((item) => (
                <MotionItem key={item.question}>
                  <MotionFaqItem answer={item.answer} question={item.question} />
                </MotionItem>
              ))}
            </MotionStagger>

            <div className="hidden space-y-5">
              {faq.map((item) => (
                <details key={item.question} className="group border-b border-slate-200 last:border-b-0">
                  <summary className="cursor-pointer py-6 flex items-center justify-between hover:text-indigo-600 transition-colors">
                    <h3 className="text-lg font-semibold text-slate-900 group-open:text-indigo-600">
                      {item.question}
                    </h3>
                    <span className="text-xl text-slate-400 group-open:rotate-180 transition-transform">
                      v
                    </span>
                  </summary>
                  <p className="pb-6 text-slate-700 leading-relaxed">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </MotionSection>
      </main>

      <Footer />
    </div>
  );
}
