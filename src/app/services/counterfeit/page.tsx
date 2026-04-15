import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { HeroSignature, MotionSection } from '@/components/motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, ShieldCheck, Globe, ClipboardList, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Counterfeit Listing Removal | Shieldify IP',
  description: 'Counterfeit listing removal services for major marketplaces and e-commerce platforms.',
};

export default function CounterfeitListingRemovalService() {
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
                <p className="text-xs uppercase tracking-widest text-cyan-200 font-semibold">Marketplace Enforcement</p>
                <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Advanced Counterfeit Listing Removal & Brand Protection</h1>
                <p className="text-hero-sub text-lg md:text-xl text-cyan-100">
                  Comprehensive marketplace takedown service for counterfeit goods, unauthorized resellers, and brand dilution threats. Our forensic approach ensures permanent removal with multi-platform escalation and seller network disruption.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/contact?type=counterfeit" passHref>
                    <Button size="lg" className="shadow-2xl text-base">
                      Initiate Removal Process
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="surface-panel-dark surface-panel-hover rounded-[1.65rem] p-6">
                <h3 className="text-sm text-cyan-100 uppercase tracking-wider font-semibold">Enforcement capabilities</h3>
                <ul className="mt-4 space-y-3 text-cyan-100 text-sm">
                  <li className="flex items-start gap-2"><ShieldCheck className="w-4 h-4" /> Multi-marketplace takedown orchestration</li>
                  <li className="flex items-start gap-2"><ShieldCheck className="w-4 h-4" /> Forensic evidence compilation and validation</li>
                  <li className="flex items-start gap-2"><ShieldCheck className="w-4 h-4" /> Repeat offender network mapping and disruption</li>
                </ul>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* What This Covers */}
        <MotionSection className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="mb-10 text-center">
              <p className="text-sm uppercase tracking-wider text-indigo-600 font-semibold">Comprehensive coverage</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Counterfeit marketplace threats</h2>
            </div>
            <div className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">High-volume counterfeit operations</h3>
                    <p className="text-slate-600 leading-relaxed">Organized counterfeit networks flooding marketplaces with fake branded products, often using automated listing tools and bulk upload strategies to overwhelm brand protection teams.</p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Unauthorized parallel distribution</h3>
                    <p className="text-slate-600 leading-relaxed">Gray-market resellers and unauthorized distributors selling genuine products outside approved channels, creating pricing confusion and diluting brand control.</p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Storefront impersonation schemes</h3>
                    <p className="text-slate-600 leading-relaxed">Fake seller accounts mimicking official store identities, using similar branding, product photography, and descriptions to deceive customers and capture sales.</p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Category manipulation tactics</h3>
                    <p className="text-slate-600 leading-relaxed">Counterfeit listings hidden in unrelated categories or using keyword manipulation to bypass marketplace filters and brand monitoring systems.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* Common Cases */}
        <MotionSection className="py-20 bg-slate-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-10 text-center">
              <p className="text-sm uppercase tracking-wider text-indigo-600 font-semibold">Real-world scenarios</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Marketplace counterfeit patterns we disrupt</h2>
            </div>
            <div className="space-y-4">
              {[
                'Organized counterfeit rings using bulk upload tools to flood Shopee with fake luxury goods',
                'Gray-market distributors selling diverted inventory on Lazada at unauthorized discount pricing',
                'Fake storefronts on Amazon cloning official seller profiles with stolen product images',
                'Category manipulation tactics hiding counterfeit electronics in unrelated marketplace sections',
                'Repeat offender networks maintaining multiple seller accounts across regional platforms',
              ].map((item) => (
                <div key={item} className="surface-panel surface-panel-hover flex items-start gap-3 rounded-[1.2rem] p-4">
                  <Globe className="w-5 h-5 text-indigo-600 mt-1" />
                  <p className="text-slate-700 text-sm">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </MotionSection>

        {/* How Shieldify Handles */}
        <MotionSection className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-10 text-center">
              <p className="text-sm uppercase tracking-wider text-indigo-600 font-semibold">Forensic enforcement methodology</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Advanced counterfeit marketplace takedown framework</h2>
            </div>
            <div className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                  <h3 className="font-semibold text-slate-900 mb-3">Intelligence Gathering</h3>
                  <p className="text-slate-600 text-sm">Comprehensive marketplace scanning with automated detection algorithms and human verification to identify counterfeit networks and seller patterns.</p>
                </div>
                <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                  <h3 className="font-semibold text-slate-900 mb-3">Evidence Forensic Analysis</h3>
                  <p className="text-slate-600 text-sm">Detailed product comparison against authorized inventory, metadata validation, and chain-of-custody documentation for irrefutable marketplace complaints.</p>
                </div>
                <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                  <h3 className="font-semibold text-slate-900 mb-3">Multi-Platform Orchestration</h3>
                  <p className="text-slate-600 text-sm">Coordinated takedown campaigns across regional marketplaces with platform-specific filing protocols and escalation pathways.</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                  <h3 className="font-semibold text-slate-900 mb-3">Network Disruption Strategy</h3>
                  <p className="text-slate-600 text-sm">Seller account mapping and repeat offender tracking to identify and neutralize entire counterfeit distribution networks.</p>
                </div>
                <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                  <h3 className="font-semibold text-slate-900 mb-3">Post-Removal Surveillance</h3>
                  <p className="text-slate-600 text-sm">Automated monitoring systems and manual verification to ensure permanent removal and prevent re-listing attempts.</p>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* Platform Behavior */}
        <MotionSection className="py-20 bg-slate-50">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-extrabold text-slate-900">Platform enforcement dynamics</h2>
              <p className="section-copy section-copy-tight text-base text-slate-700">
                Each marketplace operates with distinct counterfeit detection algorithms, evidence requirements, and enforcement velocity. Success rates depend on complaint quality, jurisdictional alignment, and seller response patterns. Our team maintains deep expertise across global platforms to maximize takedown effectiveness.
              </p>
            </div>
            <div className="space-y-4">
              <div className="surface-panel surface-panel-hover rounded-[1.25rem] p-5">
                <h3 className="font-semibold text-slate-900">Evidence architecture matters</h3>
                <p className="text-slate-600 text-sm mt-2">Marketplace algorithms prioritize structured evidence packages. We engineer complaint submissions with forensic metadata, comparative analysis, and jurisdictional mapping for optimal review outcomes.</p>
              </div>
              <div className="surface-panel surface-panel-hover rounded-[1.25rem] p-5">
                <h3 className="font-semibold text-slate-900">Seller network intelligence</h3>
                <p className="text-slate-600 text-sm mt-2">Counterfeit operations often span multiple accounts and platforms. Our cross-platform analysis identifies seller patterns and enables coordinated takedown campaigns.</p>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* Process */}
        <MotionSection className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <p className="text-sm uppercase tracking-wider text-indigo-600 font-semibold">Operational framework</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Comprehensive counterfeit removal process</h2>
            </div>
            <div className="relative">
              <div className="hidden md:block absolute top-8 left-0 right-0 h-0.5 bg-slate-200"></div>
              <div className="grid md:grid-cols-5 gap-6">
                {[
                  { step: '01', title: 'Intelligence & Discovery', desc: 'Automated marketplace scanning and human verification to identify counterfeit listings and seller networks.' },
                  { step: '02', title: 'Forensic Validation', desc: 'Detailed product analysis, metadata comparison, and evidence compilation against authorized inventory.' },
                  { step: '03', title: 'Complaint Engineering', desc: 'Platform-specific submission preparation with optimized evidence packages and jurisdictional alignment.' },
                  { step: '04', title: 'Coordinated Execution', desc: 'Multi-platform filing with tracking systems and seller response monitoring.' },
                  { step: '05', title: 'Network Disruption', desc: 'Repeat offender mapping, account suspension campaigns, and post-removal surveillance.' },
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

        {/* When to Use */}
        <MotionSection className="py-20 bg-slate-50">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">When counterfeit marketplace enforcement is critical</h2>
            <p className="text-slate-600 mt-3 max-w-3xl mx-auto">For brands facing organized counterfeit distribution networks that require sophisticated takedown strategies and seller network disruption.</p>
            <div className="mt-8 grid md:grid-cols-2 gap-6 text-left">
              <div className="surface-panel surface-panel-hover rounded-[1.3rem] p-6">
                <h3 className="font-semibold text-slate-900 mb-2">High-volume counterfeit operations</h3>
                <p className="text-slate-600 text-sm">Organized networks flooding multiple marketplaces with fake products using automated tools.</p>
              </div>
              <div className="surface-panel surface-panel-hover rounded-[1.3rem] p-6">
                <h3 className="font-semibold text-slate-900 mb-2">Gray-market distribution channels</h3>
                <p className="text-slate-600 text-sm">Unauthorized resellers selling genuine products outside approved channels at discount pricing.</p>
              </div>
              <div className="surface-panel surface-panel-hover rounded-[1.3rem] p-6">
                <h3 className="font-semibold text-slate-900 mb-2">Storefront impersonation schemes</h3>
                <p className="text-slate-600 text-sm">Fake seller accounts cloning official store identities and product listings.</p>
              </div>
              <div className="surface-panel surface-panel-hover rounded-[1.3rem] p-6">
                <h3 className="font-semibold text-slate-900 mb-2">Repeat offender networks</h3>
                <p className="text-slate-600 text-sm">Persistent counterfeit sellers maintaining multiple accounts across regional platforms.</p>
              </div>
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
                { title: 'Listing URLs', desc: 'Direct links to the counterfeit product listings on marketplaces.' },
                { title: 'Screenshots', desc: 'Clear captures showing the counterfeit products and seller information.' },
                { title: 'Product comparison references', desc: 'Links or images of authentic products for side-by-side comparison.' },
                { title: 'Seller/store links', desc: 'URLs to the seller profiles or storefronts involved.' },
                { title: 'Evidence of non-authorization', desc: 'Proof that the seller is not an authorized distributor or reseller.' },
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
            <h2 className="text-3xl md:text-4xl font-extrabold">Launch Counterfeit Marketplace Enforcement</h2>
            <p className="text-slate-200 mt-3 max-w-2xl mx-auto">Connect with our marketplace enforcement specialists for comprehensive counterfeit network disruption and permanent listing removal across global platforms.</p>
            <div className="mt-8 flex flex-col sm:flex-row sm:justify-center gap-4">
              <Link href="/contact?type=counterfeit" passHref>
                <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
                  Initiate Removal Process
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/contact?mode=consultation" passHref>
                <Button variant="secondary" size="lg" className="border-white/60 bg-white/10 text-white hover:bg-white/20">
                  Schedule Strategy Review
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
