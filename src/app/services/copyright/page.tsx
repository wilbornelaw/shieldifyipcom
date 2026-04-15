import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { HeroSignature, MotionSection } from '@/components/motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, ShieldCheck, Globe, ClipboardList, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Copyright Enforcement | Shieldify IP',
  description: 'Copyright enforcement service for removing unauthorized use of creative content across digital platforms.',
};

export default function CopyrightEnforcementService() {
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
                <p className="text-xs uppercase tracking-widest text-cyan-200 font-semibold">Copyright Enforcement</p>
                <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Copyright Enforcement for Digital Content Misuse</h1>
                <p className="text-hero-sub text-lg md:text-xl text-cyan-100">
                  Targeted enforcement for unauthorized use of images, videos, product photos, and marketing assets across digital channels.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/contact?type=copyright" passHref>
                    <Button size="lg" className="shadow-2xl text-base">
                      Submit a Case
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="surface-panel-dark surface-panel-hover rounded-[1.65rem] p-6">
                <h3 className="text-sm text-cyan-100 uppercase tracking-wider font-semibold">Scope</h3>
                <ul className="mt-4 space-y-3 text-cyan-100 text-sm">
                  <li className="flex items-start gap-2"><ShieldCheck className="w-4 h-4" /> Visual asset tracking and DMCA readiness</li>
                  <li className="flex items-start gap-2"><ShieldCheck className="w-4 h-4" /> Evidence structuring for creative works</li>
                  <li className="flex items-start gap-2"><ShieldCheck className="w-4 h-4" /> Ongoing report and audit archives</li>
                </ul>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* Section: What This Covers */}
        <MotionSection className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="mb-10 text-center">
              <p className="text-sm uppercase tracking-wider text-indigo-600 font-semibold">What this covers</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Digital content misuse categories</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="surface-panel-muted surface-panel-hover rounded-[1.45rem] p-6">
                <h3 className="font-semibold text-slate-900">Unauthorized repost</h3>
                <p className="text-slate-600 text-sm mt-2">Reused images or videos posted without permission on major platforms.</p>
              </div>
              <div className="surface-panel-muted surface-panel-hover rounded-[1.45rem] p-6">
                <h3 className="font-semibold text-slate-900">Stolen media</h3>
                <p className="text-slate-600 text-sm mt-2">Content copied from official channels to unauthorized accounts.</p>
              </div>
              <div className="surface-panel-muted surface-panel-hover rounded-[1.45rem] p-6">
                <h3 className="font-semibold text-slate-900">Copied creatives</h3>
                <p className="text-slate-600 text-sm mt-2">Marketing materials and product photos reused in fraud or counterfeit offers.</p>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* Section: Common Cases */}
        <MotionSection className="py-20 bg-slate-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-10 text-center">
              <p className="text-sm uppercase tracking-wider text-indigo-600 font-semibold">Common cases</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Typical copyright issues handled</h2>
            </div>
            <div className="space-y-4">
              {[
                'E-commerce listings using your product images without authorization',
                'TikTok reposted content pulled from your official channels',
                'Unauthorized websites copying your original content assets',
                'Digital ads running stolen creatives in competitive environments',
              ].map((item) => (
                <div key={item} className="surface-panel surface-panel-hover flex items-start gap-3 rounded-[1.2rem] p-4">
                  <Globe className="w-5 h-5 text-indigo-600 mt-1" />
                  <p className="text-slate-700 text-sm">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </MotionSection>

        {/* Section: How Shieldify Handles */}
        <MotionSection className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-10 text-center">
              <p className="text-sm uppercase tracking-wider text-indigo-600 font-semibold">How Shieldify handles</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Copyright enforcement workflow</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Ownership validation with registration and rights records',
                'Content mapping to link source assets to violations',
                'Evidence framing adapted for each platform policy',
                'DMCA-style takedown filing and follow-through',
              ].map((item) => (
                <div key={item} className="surface-panel-muted surface-panel-hover rounded-[1.25rem] p-5">
                  <p className="text-slate-700 text-sm">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </MotionSection>

        {/* Section: Platform Difference */}
        <MotionSection className="py-20 bg-slate-50">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-extrabold text-slate-900">Platform difference</h2>
              <p className="section-copy section-copy-tight text-base text-slate-700">
                Each platform has distinct copyright policies. Meta emphasizes uploader verification and rights declarations. YouTube tracks content ID matches and manual claims. TikTok includes creator attribution and removed duplicates logic.
              </p>
            </div>
            <div className="space-y-4">
              <div className="surface-panel surface-panel-hover rounded-[1.25rem] p-5">
                <h3 className="font-semibold text-slate-900">Meta</h3>
                <p className="text-slate-600 text-sm">Requires takedown notice format and complaint escalation loops for repeat infringers.</p>
              </div>
              <div className="surface-panel surface-panel-hover rounded-[1.25rem] p-5">
                <h3 className="font-semibold text-slate-900">YouTube</h3>
                <p className="text-slate-600 text-sm">Uses content ID and manual claims; we provide mapped timestamps and rights metadata.</p>
              </div>
              <div className="surface-panel surface-panel-hover rounded-[1.25rem] p-5">
                <h3 className="font-semibold text-slate-900">TikTok</h3>
                <p className="text-slate-600 text-sm">Focuses on source authentication and content ownership chain during upload takedowns.</p>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* Section: Process */}
        <MotionSection className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <p className="text-sm uppercase tracking-wider text-indigo-600 font-semibold">Process</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Copyright enforcement steps</h2>
            <div className="mt-8 grid md:grid-cols-4 gap-4">
              {[
                { step: '1', label: 'Intake assessment' },
                { step: '2', label: 'Validation' },
                { step: '3', label: 'Platform submission' },
                { step: '4', label: 'Audit tracking' },
              ].map((item) => (
                <div key={item.step} className="surface-panel-muted surface-panel-hover rounded-[1.25rem] p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-8 h-8 rounded-full bg-indigo-600 text-white grid place-items-center text-sm font-semibold">{item.step}</span>
                    <span className="dark:text-slate-900 font-semibold">{item.label}</span>
                  </div>
                  <p className="text-slate-600 text-sm">Operational phase with decision points.</p>
                </div>
              ))}
            </div>
          </div>
        </MotionSection>

        {/* Section: When to Use */}
        <MotionSection className="py-20 bg-slate-50">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">When to use this service</h2>
            <p className="text-slate-600 mt-3">For entitites protecting high-value content assets across digital channels.</p>
            <ul className="mt-8 grid md:grid-cols-3 gap-4 text-slate-700 text-sm">
              <li className="surface-panel surface-panel-hover rounded-[1.2rem] p-4">Brand image misuse</li>
              <li className="surface-panel surface-panel-hover rounded-[1.2rem] p-4">Unauthorized video reposting</li>
              <li className="surface-panel surface-panel-hover rounded-[1.2rem] p-4">Stolen marketing collateral in ads</li>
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
                { title: 'Infringing content URLs', desc: 'Direct links to the unauthorized use of your copyrighted material.' },
                { title: 'Original work references', desc: 'Links or identifiers for the original copyrighted content.' },
                { title: 'Screenshots', desc: 'Clear captures showing the infringement in context.' },
                { title: 'Ownership or authorship evidence', desc: 'Proof of copyright ownership, registration, or creation rights.' },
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
            <h2 className="text-3xl md:text-4xl font-extrabold">Submit a Copyright Case</h2>
            <p className="text-slate-200 mt-3 max-w-2xl mx-auto">Send details and evidence, and Shieldify IP will manage structured copyright enforcement from intake to closure.</p>
            <div className="mt-8 flex flex-col sm:flex-row sm:justify-center gap-4">
              <Link href="/contact?type=copyright" passHref>
                <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
                  Submit a Copyright Case
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/contact?mode=consultation" passHref>
                <Button variant="secondary" size="lg" className="border-white/60 bg-white/10 text-white hover:bg-white/20">
                  Talk to an Expert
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
