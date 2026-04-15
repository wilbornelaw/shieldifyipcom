import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { HeroSignature, MotionSection } from '@/components/motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, ShieldCheck, Globe } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Impersonation Removal | Shieldify IP',
  description: 'Impersonation and fake account removal services across social platforms.',
};

export default function ImpersonationRemovalService() {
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
                <p className="text-xs uppercase tracking-widest text-cyan-200 font-semibold">Impersonation Removal</p>
                <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Remove Fake Accounts and Brand Impersonation</h1>
                <p className="text-hero-sub text-lg md:text-xl text-cyan-100">
                  Operational workflows to find and remove fake pages, fake support accounts, and impersonation of staff across social platforms.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/contact?type=impersonation" passHref>
                    <Button size="lg" className="shadow-2xl text-base">
                      Report Impersonation
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="surface-panel-dark surface-panel-hover rounded-[1.65rem] p-6">
                <h3 className="text-sm text-cyan-100 uppercase tracking-wider font-semibold">Operational focus</h3>
                <ul className="mt-4 space-y-3 text-cyan-100 text-sm">
                  <li className="flex items-start gap-2"><ShieldCheck className="w-4 h-4" /> Identity mismatch analysis</li>
                  <li className="flex items-start gap-2"><ShieldCheck className="w-4 h-4" /> Platform impersonation reports</li>
                  <li className="flex items-start gap-2"><ShieldCheck className="w-4 h-4" /> Follow-up escalation support</li>
                </ul>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* What This Covers */}
        <MotionSection className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="mb-10 text-center">
              <p className="text-sm uppercase tracking-wider text-indigo-600 font-semibold">What this covers</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Impersonation issues handled</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="surface-panel-muted surface-panel-hover rounded-[1.45rem] p-6">
                <h3 className="font-semibold text-slate-900">Fake pages</h3>
                <p className="text-slate-600 text-sm mt-2">Cloned brand pages posing as official accounts.</p>
              </div>
              <div className="surface-panel-muted surface-panel-hover rounded-[1.45rem] p-6">
                <h3 className="font-semibold text-slate-900">Fake support accounts</h3>
                <p className="text-slate-600 text-sm mt-2">Fraud accounts giving false help as your brand.</p>
              </div>
              <div className="surface-panel-muted surface-panel-hover rounded-[1.45rem] p-6">
                <h3 className="font-semibold text-slate-900">Impersonation of staff</h3>
                <p className="text-slate-600 text-sm mt-2">Fake profiles of executives and team members.</p>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* Common Cases */}
        <MotionSection className="py-20 bg-slate-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-10 text-center">
              <p className="text-sm uppercase tracking-wider text-indigo-600 font-semibold">Common cases</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Examples of impersonation cases</h2>
            </div>
            <div className="space-y-4">
              {[
                'Fake Facebook support pages reported as scams',
                'Impersonation of CEO accounts on social channels',
                'Fake TikTok accounts mimicking brand identity',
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
              <p className="text-sm uppercase tracking-wider text-indigo-600 font-semibold">How Shieldify handles</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Impersonation response workflow</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Identity mismatch analysis with official references',
                'Evidence submission with case detail mapping',
                'Platform impersonation reports with step-by-step tickets',
                'Escalation to platform safety and legal channels',
              ].map((item) => (
                <div key={item} className="surface-panel-muted surface-panel-hover rounded-[1.25rem] p-5">
                  <p className="text-slate-700 text-sm">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </MotionSection>

        {/* Platform Context */}
        <MotionSection className="py-20 bg-slate-50">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-extrabold text-slate-900">Platform context</h2>
              <p className="section-copy section-copy-tight text-base text-slate-700">
                Different platforms have unique impersonation rules and review pathways. We apply tailored reporting templates to satisfy each platform's trust-and-safety requirements.
              </p>
            </div>
            <div className="space-y-4">
              <div className="surface-panel surface-panel-hover rounded-[1.25rem] p-5">
                <p className="font-semibold text-slate-900">Meta</p>
                <p className="text-slate-600 text-sm">Supports impersonation complaint forms and escalation when profiles remain active.</p>
              </div>
              <div className="surface-panel surface-panel-hover rounded-[1.25rem] p-5">
                <p className="font-semibold text-slate-900">TikTok</p>
                <p className="text-slate-600 text-sm">Uses identity proof and follow-up impersonation claim logs.</p>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* Process */}
        <MotionSection className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <p className="text-sm uppercase tracking-wider text-indigo-600 font-semibold">Process</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Impersonation report process</h2>
            <div className="mt-8 grid md:grid-cols-4 gap-4">
              {[
                { step: '1', label: 'Incident intake' },
                { step: '2', label: 'Verification' },
                { step: '3', label: 'Platform report' },
                { step: '4', label: 'Escalation' },
              ].map((item) => (
                <div key={item.step} className="surface-panel-muted surface-panel-hover rounded-[1.25rem] p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-8 h-8 rounded-full bg-indigo-600 text-white grid place-items-center text-sm font-semibold">{item.step}</span>
                    <span className="font-semibold text-slate-900">{item.label}</span>
                  </div>
                  <p className="text-slate-600 text-sm">Source analysis and action tracking.</p>
                </div>
              ))}
            </div>
          </div>
        </MotionSection>

        {/* When to Use */}
        <MotionSection className="py-20 bg-slate-50">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">When to use this service</h2>
            <p className="text-slate-600 mt-3">For teams needing fast intervention on fake accounts and impersonation.</p>
            <ul className="mt-8 grid md:grid-cols-3 gap-4 text-slate-700 text-sm">
              <li className="surface-panel surface-panel-hover rounded-[1.2rem] p-4">Fake pages impersonating brand</li>
              <li className="surface-panel surface-panel-hover rounded-[1.2rem] p-4">Fake support accounts targeting customers</li>
              <li className="surface-panel surface-panel-hover rounded-[1.2rem] p-4">Impersonated executives or staff profiles</li>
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
                { title: 'Fake account URLs', desc: 'Direct links to the impersonating profiles or pages.' },
                { title: 'Screenshots', desc: 'Clear captures showing the impersonation and false claims.' },
                { title: 'Official account references', desc: 'Links to your legitimate profiles for comparison.' },
                { title: 'Identity mismatch details', desc: 'Specific examples of how the impersonation differs from your authentic identity.' },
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
            <h2 className="text-3xl md:text-4xl font-extrabold">Report Impersonation</h2>
            <p className="text-slate-200 mt-3 max-w-2xl mx-auto">Submit details and Shieldify IP will manage impersonation takedown workflows.</p>
            <div className="mt-8 flex flex-col sm:flex-row sm:justify-center gap-4">
              <Link href="/contact?type=impersonation" passHref>
                <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
                  Report Impersonation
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
