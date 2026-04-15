import { Card } from '@/components/ui/card';
import { MotionItem, MotionReveal, MotionSection, MotionStagger } from '@/components/motion';
import { Zap, Users, FileText, Clock, Globe, Shield } from 'lucide-react';

export function WhyShieldifySection() {
  const reasons = [
    {
      icon: Zap,
      title: 'Channel-Specific take-down expertise',
      description: 'We apply platform rulesets and evidence formats for Meta, TikTok, YouTube, Amazon and Shopify so notices are accepted first pass.',
    },
    {
      icon: Users,
      title: 'Legal-risk aligned intake',
      description: 'Dedicated IP specialists verify ownership claims, trademark registration data, and infringement linkage before any filing.',
    },
    {
      icon: FileText,
      title: 'Evidence-driven complaint packets',
      description: 'Case documents include DMCA-style statement, trademark registration, product comparison and repeat offender profile in standard templates.',
    },
    {
      icon: Clock,
      title: 'Fast escalation & compliance follow-through',
      description: 'Triage workflow moves from receipt to filing within 24-48 hrs, with next-step tasks built for platform appeal timelines.',
    },
    {
      icon: Globe,
      title: 'Global takedown orchestration',
      description: 'Automatic jurisdictional mapping and multi-region reporting for social platforms and marketplace nodes worldwide.',
    },
    {
      icon: Shield,
      title: 'Ongoing reappearance surveillance',
      description: 'Post-removal monitoring identifies reinstated listings, impersonation accounts and copycat domains within 72 hours.',
    },
  ];

  return (
    <MotionSection id="why" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <MotionItem className="mb-12 text-center">
          <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-indigo-600">Why teams choose Shieldify IP</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-3">Built for Serious Brand Protection</h2>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto">
            Practical capabilities and operational discipline for teams managing high-volume IP enforcement programs.
          </p>
        </MotionItem>

        <div className="grid gap-6 lg:grid-cols-3">
          <MotionReveal className="surface-panel-muted lg:col-span-1 rounded-[1.65rem] p-7">
            <h3 className="text-xl font-semibold text-slate-900 mb-3">Why enterprise teams choose us</h3>
            <p className="text-sm text-slate-600 mb-4">
              Standardized workflows and platform adherence reduce appeals and accelerate resolution across ecosystems.
            </p>
            <ul className="space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2"><span className="mt-1 h-2 w-2 rounded-full bg-cyan-600" /> DMCA, trademark, and policy-compliant notice framing.</li>
              <li className="flex items-start gap-2"><span className="mt-1 h-2 w-2 rounded-full bg-cyan-600" /> Dedicated escalation queues per marketplace / social network.</li>
              <li className="flex items-start gap-2"><span className="mt-1 h-2 w-2 rounded-full bg-cyan-600" /> Audit trail records and status snapshots for legal reporting.</li>
            </ul>
          </MotionReveal>

          <MotionStagger className="lg:col-span-2 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3" delayChildren={0.08} staggerChildren={0.07}>
            {reasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <MotionItem key={reason.title} className="surface-panel surface-panel-hover rounded-[1.45rem] p-5">
                  <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-100 bg-cyan-50 text-cyan-700">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-1 leading-tight">{reason.title}</h4>
                  <p className="text-card-body text-slate-700">{reason.description}</p>
                </MotionItem>
              );
            })}
          </MotionStagger>
        </div>
      </div>
    </MotionSection>
  );
}
