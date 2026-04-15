import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { HeroSignature, MotionSection } from '@/components/motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, ShieldCheck, CheckCircle2, Globe, Columns, ClipboardList } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Trademark Enforcement | Shieldify IP',
  description: 'Enterprise trademark enforcement service for online brand protection across social networks and marketplaces.',
};

export default function TrademarkEnforcementService() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>
        {/* Hero */}
        <MotionSection className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 text-white pt-28 pb-24" inView={false}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,_rgba(56,189,248,0.18),_transparent_55%),radial-gradient(circle_at_82%_65%,_rgba(148,163,184,0.1),_transparent_45%)] pointer-events-none" />
          <HeroSignature />
          <div className="relative max-w-6xl mx-auto px-6">
            <div className="lg:grid lg:grid-cols-[1.3fr_0.8fr] lg:items-start gap-12">
              <div className="space-y-5">
                <p className="text-xs uppercase tracking-widest text-cyan-200 font-semibold">Trademark Enforcement</p>
                <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Enterprise Trademark Protection & Digital Enforcement</h1>
                <p className="text-hero-sub text-lg md:text-xl text-cyan-100">
                  Comprehensive protection for registered trademarks against unauthorized use, dilution, and infringement across global digital platforms. Our legal-tech methodology ensures rapid, defensible enforcement with audit-ready documentation.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/contact?type=trademark" passHref>
                    <Button size="lg" className="shadow-2xl text-base">
                      Initiate Enforcement
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="surface-panel-dark surface-panel-hover rounded-[1.65rem] p-6">
                <h3 className="text-sm text-cyan-100 uppercase tracking-wider font-semibold">Service capabilities</h3>
                <ul className="mt-4 space-y-3 text-cyan-100 text-sm">
                  <li className="flex items-start gap-2"><ShieldCheck className="w-4 h-4" /> Platform-optimized trademark complaint frameworks</li>
                  <li className="flex items-start gap-2"><ShieldCheck className="w-4 h-4" /> Rights verification and jurisdictional mapping</li>
                  <li className="flex items-start gap-2"><ShieldCheck className="w-4 h-4" /> Escalation-ready legal documentation and tracking</li>
                </ul>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* Section 1: What This Covers */}
        <MotionSection className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="mb-10 text-center">
              <p className="text-sm uppercase tracking-wider text-indigo-600 font-semibold">Comprehensive coverage</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Trademark protection against digital infringement</h2>
            </div>
            <div className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Brand identity misuse</h3>
                    <p className="text-slate-600 leading-relaxed">Unauthorized adoption of registered trademarks in domain names, social handles, and seller profiles that create consumer confusion or dilute brand equity.</p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Logo and mark infringement</h3>
                    <p className="text-slate-600 leading-relaxed">Protection against unlicensed use of protected logos, slogans, and trade dress in advertising, products, or corporate communications.</p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Confusing similarity schemes</h3>
                    <p className="text-slate-600 leading-relaxed">Takedowns of pages and listings that mimic your brand's visual identity, URL structure, or naming conventions to mislead customers.</p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">False affiliation claims</h3>
                    <p className="text-slate-600 leading-relaxed">Enforcement against fake support accounts, cloned brand pages, and deceptive commerce profiles claiming official endorsement.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* Section 2: Typical Cases */}
        <MotionSection className="py-20 bg-slate-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-10 text-center">
              <p className="text-sm uppercase tracking-wider text-indigo-600 font-semibold">Typical cases</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Real enforcement scenarios we resolve</h2>
            </div>
            <div className="space-y-4">
              {[
                'Fake Facebook pages using your brand name',
                'Shopee/Lazada marketplace listings using trademarked logos or names',
                'Websites copying brand identity and product descriptions',
                'Unauthorized resellers implying official affiliation',
              ].map((text) => (
                <div key={text} className="surface-panel surface-panel-hover flex items-start gap-3 rounded-[1.2rem] p-4">
                  <Globe className="w-5 h-5 text-indigo-600 mt-1" />
                  <p className="text-slate-700 text-sm">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </MotionSection>

        {/* Section 3: How Shieldify handles it */}
        <MotionSection className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-10 text-center">
              <p className="text-sm uppercase tracking-wider text-indigo-600 font-semibold">Proprietary methodology</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Enterprise-grade trademark enforcement framework</h2>
            </div>
            <div className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                  <h3 className="font-semibold text-slate-900 mb-3">Strategic Assessment</h3>
                  <p className="text-slate-600 text-sm">Comprehensive infringement analysis with priority classification based on brand impact, jurisdictional reach, and enforcement complexity.</p>
                </div>
                <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                  <h3 className="font-semibold text-slate-900 mb-3">Rights Validation</h3>
                  <p className="text-slate-600 text-sm">Verification of trademark ownership, registration status, and usage rights with supporting documentation for platform submissions.</p>
                </div>
                <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                  <h3 className="font-semibold text-slate-900 mb-3">Platform-Optimized Execution</h3>
                  <p className="text-slate-600 text-sm">Tailored complaint structures with evidence blocks specific to each platform's policy requirements and submission protocols.</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                  <h3 className="font-semibold text-slate-900 mb-3">Managed Submission & Tracking</h3>
                  <p className="text-slate-600 text-sm">Professional filing to identified platforms with real-time status monitoring, response tracking, and automated follow-up protocols.</p>
                </div>
                <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                  <h3 className="font-semibold text-slate-900 mb-3">Escalation & Resolution</h3>
                  <p className="text-slate-600 text-sm">Advanced enforcement pathways including legal notices, DMCA escalation, and multi-jurisdictional coordination when standard takedowns are insufficient.</p>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* Section 4: Platform context */}
        <MotionSection className="py-20 bg-slate-50">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-extrabold text-slate-900">Platform context matters</h2>
              <p className="section-copy section-copy-tight text-base text-slate-700">
                Platform policies differ. Meta requires DMCA and proof of bad faith; TikTok distinguishes user vs. creator ownership; marketplaces demand exact product pairing with registered marks. Our process adapts to each context so every submission is complaint-ready.
              </p>
            </div>
            <div className="space-y-4">
              <div className="surface-panel surface-panel-hover rounded-[1.25rem] p-5">
                <h3 className="font-semibold text-slate-900">Meta/TikTok</h3>
                <p className="text-slate-600 text-sm">Heavy focus on imagery, account relationship, and authentic brand connection evidence.</p>
              </div>
              <div className="surface-panel surface-panel-hover rounded-[1.25rem] p-5">
                <h3 className="font-semibold text-slate-900">Marketplaces</h3>
                <p className="text-slate-600 text-sm">Requires proof of authorized distribution and rules-based pairing of SKU to trademark claim.</p>
              </div>
              <div className="surface-panel surface-panel-hover rounded-[1.25rem] p-5">
                <h3 className="font-semibold text-slate-900">Web hosts</h3>
                <p className="text-slate-600 text-sm">Prioritizes domain ownership records and impersonation details, plus takedown notice format.</p>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* Section 5: Process snapshot */}
        <MotionSection className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <p className="text-sm uppercase tracking-wider text-indigo-600 font-semibold">Execution framework</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Professional trademark enforcement process</h2>
            </div>
            <div className="relative">
              <div className="hidden md:block absolute top-8 left-0 right-0 h-0.5 bg-slate-200"></div>
              <div className="grid md:grid-cols-5 gap-6">
                {[
                  { step: '01', title: 'Case Assessment', desc: 'Detailed infringement evaluation with risk prioritization and strategic planning.' },
                  { step: '02', title: 'Rights Verification', desc: 'Comprehensive ownership validation and jurisdictional rights mapping.' },
                  { step: '03', title: 'Evidence Preparation', desc: 'Platform-specific complaint documentation with supporting legal artifacts.' },
                  { step: '04', title: 'Coordinated Submission', desc: 'Managed filing across platforms with tracking and response management.' },
                  { step: '05', title: 'Resolution & Monitoring', desc: 'Outcome tracking, escalation coordination, and post-removal surveillance.' },
                ].map((item, index) => (
                  <div key={item.step} className="relative">
                    <div className="flex flex-col items-center text-center">
                      <div className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm mb-4 relative z-10">
                        {item.step}
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.title}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                    {index < 4 && (
                      <div className="hidden md:block absolute top-6 -right-3 w-6 h-0.5 bg-indigo-600 z-10"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </MotionSection>

        {/* Section 6: When to use service */}
        <MotionSection className="py-20 bg-slate-50">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">When to use this service</h2>
              <p className="text-slate-600 max-w-3xl mx-auto">For corporate and legal teams facing active trademark abuse and serious brand risk.</p>
            </div>
            <ul className="grid md:grid-cols-3 gap-4 text-slate-700 text-sm">
              {[
                'Ongoing brand misuse by unauthorized pages',
                'Confusingly similar or fake profiles',
                'Unauthorized business pages claiming affiliation',
                'Counterfeit or logo-dilution product listings',
              ].map((item) => (
                <li key={item} className="surface-panel surface-panel-hover rounded-[1.2rem] p-4">{item}</li>
              ))}
            </ul>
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
                { title: 'Infringing URLs', desc: 'Direct links to pages or listings using your trademark without authorization.' },
                { title: 'Screenshots', desc: 'Clear captures showing the trademark usage in context.' },
                { title: 'Trademark registration references', desc: 'Registration numbers, classes, and jurisdiction details.' },
                { title: 'Ownership information', desc: 'Proof of trademark ownership and authorized usage rights.' },
                { title: 'Prior complaint IDs', desc: 'Previous takedown request references or case numbers (if available).' },
              ].map((item) => (
                <div key={item.title} className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                  <h3 className="font-semibold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </MotionSection>

        {/* CTA */}
        <MotionSection className="py-24 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold">Secure Your Trademark Rights</h2>
            <p className="text-slate-200 max-w-2xl mx-auto mt-3">Engage our enterprise enforcement team for comprehensive trademark protection with legal-grade documentation and multi-platform coordination.</p>
            <div className="mt-8 flex flex-col sm:flex-row sm:justify-center gap-4">
              <Link href="/contact?type=trademark" passHref>
                <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
                  Initiate Enforcement
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/contact?mode=consultation" passHref>
                <Button variant="secondary" size="lg" className="border-white/60 bg-white/10 text-white hover:bg-white/20">
                  Schedule Consultation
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
