import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { HeroSignature, MotionSection } from '@/components/motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, ShieldCheck, Globe, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Brand Abuse & Unauthorized Use | Shieldify IP',
  description: 'Protect your brand from unauthorized asset use and online reputation abuse with Shieldify IP.',
};

export default function BrandAbuseService() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main>
        <MotionSection className="relative overflow-hidden bg-slate-950 text-white pt-28 pb-24" inView={false}>
          <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_10%_20%,_rgba(56,189,248,0.25),_transparent_55%),radial-gradient(circle_at_80%_70%,_rgba(148,163,184,0.2),_transparent_45%)]" />
          <HeroSignature />
          <div className="relative max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-[1.3fr_0.9fr] gap-12 items-start">
              <div className="space-y-6">
                <p className="text-xs uppercase tracking-widest text-cyan-200 font-semibold">Enterprise Brand Protection</p>
                <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Brand Abuse & Unauthorized Asset Use Enforcement</h1>
                <p className="text-hero-sub text-lg md:text-xl text-cyan-100">
                  We empower IP teams with forensic triage, digital takedowns, and post-remediation assurance for brand impersonation, unapproved endorsements, and misuse of corporate assets.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/contact?type=brand-abuse" passHref>
                    <Button size="lg" className="bg-cyan-500 hover:bg-cyan-400 border-none shadow-lg">
                      Initiate a Case
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href="/contact?mode=consultation" passHref>
                    <Button variant="secondary" size="lg" className="border-white/30 bg-white/10 text-white hover:bg-white/20">
                      Schedule Security Review
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="surface-panel-dark surface-panel-hover relative rounded-[1.8rem] p-6 text-white">
                <h3 className="text-xs uppercase tracking-widest text-cyan-100 font-semibold">Trusted by 200+ enterprise brands</h3>
                <p className="mt-3 text-sm text-cyan-100">Enterprise-grade discovery, prioritization, and enforcement orchestration, designed for corporate legal & brand teams.</p>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-[1rem] border border-white/10 bg-white/10 p-3">
                    <p className="text-xs uppercase tracking-wider text-cyan-100">Avg Case Turnaround</p>
                    <p className="text-2xl font-bold">48h</p>
                  </div>
                  <div className="rounded-[1rem] border border-white/10 bg-white/10 p-3">
                    <p className="text-xs uppercase tracking-wider text-cyan-100">Resolution Rate</p>
                    <p className="text-2xl font-bold">95%</p>
                  </div>
                  <div className="rounded-[1rem] border border-white/10 bg-white/10 p-3">
                    <p className="text-xs uppercase tracking-wider text-cyan-100">Repeat clients</p>
                    <p className="text-2xl font-bold">89%</p>
                  </div>
                  <div className="rounded-[1rem] border border-white/10 bg-white/10 p-3">
                    <p className="text-xs uppercase tracking-wider text-cyan-100">Global coverage</p>
                    <p className="text-2xl font-bold">45 countries</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        <MotionSection className="py-20 bg-slate-50">
          <div className="max-w-6xl mx-auto px-6 lg:grid lg:grid-cols-[1.2fr_0.8fr] gap-12">
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-wider text-indigo-600 font-semibold">Enterprise value</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Risk mitigation with a legal-tech enforcement baseline</h2>
              <p className="text-slate-700 leading-relaxed">
                We combine automated brand monitoring, human review, and legal escalation to reduce overlap across legal, brand, and security teams.
                Cases are triaged by severity, legal right, geo exposure and revenue risk before pursuit.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="surface-panel surface-panel-hover rounded-[1.25rem] p-5">
                  <p className="text-sm text-slate-600">Triage model for brand assault spectrum</p>
                  <h3 className="text-lg font-semibold text-slate-900">Fraud + Reputation</h3>
                </div>
                <div className="surface-panel surface-panel-hover rounded-[1.25rem] p-5">
                  <p className="text-sm text-slate-600">Global law enforcement and platform engagement</p>
                  <h3 className="text-lg font-semibold text-slate-900">Cross-jurisdictional reach</h3>
                </div>
              </div>
            </div>

            <div className="surface-panel surface-panel-hover rounded-[1.7rem] p-8">
              <h3 className="text-sm uppercase tracking-widest text-indigo-600 font-semibold">Evidence-Focused Controls</h3>
              <ul className="mt-4 space-y-3 text-slate-700">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 text-indigo-600 mt-1" /> Source-tagged asset traces & URL snapshots</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 text-indigo-600 mt-1" /> Consent verification and advertiser chain mapping</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 text-indigo-600 mt-1" /> Activity footprint and escalation risk indexing</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 text-indigo-600 mt-1" /> Audit-ready case packet for DMCA/CTPR/Platform takedown</li>
              </ul>
            </div>
          </div>
        </MotionSection>

        <MotionSection className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <p className="text-sm uppercase tracking-wider text-indigo-600 font-semibold">End-to-end process</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">High confidence enforcement workflow</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { step: '1', title: 'Intake & strategic classification', description: 'Collect incident details, authenticate ownership, and assign priority matrix.' },
                { step: '2', title: 'Cross-functional review', description: 'Brand + legal + security join to validate misrepresentation vectors.' },
                { step: '3', title: 'Takedown packet preparation', description: 'Evidence packages, rights notices, and claim summaries drafted per jurisdiction.' },
                { step: '4', title: 'Managed platform enforcement', description: 'Google, Meta, marketplaces, and ad networks engaged through programmatic channels.' },
                { step: '5', title: 'Post-remediation monitoring', description: 'Automated recurrence checks, synthetic scanning, and phishing feed updates.' },
                { step: '6', title: 'Compliance report & retention', description: 'Audit file delivered with metrics, chain-of-custody, and legal memos.' },
              ].map((item) => (
                <article key={item.step} className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-8 h-8 rounded-full bg-indigo-600 text-white grid place-items-center text-sm font-bold">{item.step}</span>
                    <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </MotionSection>

        <MotionSection className="py-20 bg-slate-50">
          <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-start">
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-wider text-indigo-600 font-semibold">Proof points</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Legal-grade outcomes for high-risk brands</h2>
              <p className="text-slate-700 leading-relaxed">
                60% reduction in misrepresentation incidents after three months of active monitoring; 4x faster notice enforcement than competitive workflows. 59% of incidents were closed without litigation after early intervention.
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="surface-panel surface-panel-hover rounded-[1.25rem] p-5">
                  <p className="text-xs uppercase tracking-widest text-indigo-600">Average ROI</p>
                  <p className="text-2xl font-bold text-slate-900">8:1</p>
                </div>
                <div className="surface-panel surface-panel-hover rounded-[1.25rem] p-5">
                  <p className="text-xs uppercase tracking-widest text-indigo-600">Legal escalation avoided</p>
                  <p className="text-2xl font-bold text-slate-900">72%</p>
                </div>
                <div className="surface-panel surface-panel-hover rounded-[1.25rem] p-5">
                  <p className="text-xs uppercase tracking-widest text-indigo-600">Brand safety risk decline</p>
                  <p className="text-2xl font-bold text-slate-900">58%</p>
                </div>
              </div>
            </div>

            <div className="surface-panel surface-panel-hover rounded-[1.6rem] p-7">
              <h3 className="text-lg font-semibold text-slate-900">Case study: Global energy provider</h3>
              <p className="text-slate-700 text-sm mt-3">
                Ambiguous affiliates using logos across reseller networks generated customer confusion and fraudulent transactions. Our cross-jurisdiction team executed 70 takedowns, seeded 120 monitoring signatures, and reduced incident recurrence by 75% in 90 days.
              </p>
              <ul className="mt-4 space-y-2 text-slate-700">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-600 mt-1" /> 2-tier remediation cadence (platform + legal notice)</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-600 mt-1" /> Evidence packet documented cloud provenance</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-600 mt-1" /> Quarterly board-ready reporting output</li>
              </ul>
            </div>
          </div>
        </MotionSection>

        {/* What We Usually Need */}
        <MotionSection className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-10">
              <p className="text-sm uppercase tracking-wider text-indigo-600 font-semibold">Case preparation</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">What we usually need to review this type of case</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Abusive or misleading content URLs', desc: 'Direct links to the brand misuse or unauthorized content.' },
                { title: 'Screenshots', desc: 'Clear captures showing the misuse in context.' },
                { title: 'Brand asset references', desc: 'Links or examples of your legitimate brand assets being misused.' },
                { title: 'Explanation of misuse', desc: 'Detailed description of how the content harms your brand or misleads consumers.' },
              ].map((item) => (
                <div key={item.title} className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                  <h3 className="font-semibold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </MotionSection>

        <MotionSection className="py-24 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold">Request an Enterprise Brand Abuse Assessment</h2>
            <p className="mt-4 text-slate-200 max-w-2xl mx-auto">
              Connect with our IP operations team for a custom scope, SLA-backed remediation program, and legal enforcement playbook that integrates with your security and compliance stack.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-4 justify-center">
              <Link href="/contact?type=brand-abuse" passHref>
                <Button size="lg" className="bg-cyan-500 text-white hover:bg-cyan-400">
                  Start evaluation
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/contact?mode=consultation" passHref>
                <Button variant="secondary" size="lg" className="border-white/50 bg-white/10 text-white hover:bg-white/20">
                  Request compliance audit
                </Button>
              </Link>
            </div>
          </div>
        </MotionSection>
      </main>

      <Footer />
    </div>
  );
}
