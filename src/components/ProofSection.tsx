import { Card } from '@/components/ui/card';
import { MotionItem, MotionReveal, MotionSection, MotionStagger } from '@/components/motion';
import { CheckCircle2, BarChart3, Lock, Zap } from 'lucide-react';

export function ProofSection() {
  const proofs = [
    {
      icon: CheckCircle2,
      title: 'Multi-Platform Reporting Support',
      description: 'Comprehensive case management across all major social platforms, e-commerce sites, and websites.',
    },
    {
      icon: BarChart3,
      title: 'Clear Intake Workflows',
      description: 'Standardized, easy-to-follow processes for submitting cases and tracking progress.',
    },
    {
      icon: Lock,
      title: 'Documentation-Driven Handling',
      description: 'Evidence preservation and detailed case records for legal reference and audit compliance.',
    },
    {
      icon: Zap,
      title: 'Client-Ready Communication',
      description: 'Professional status updates, takedown confirmations, and enforcement reports for your records.',
    },
  ];

  return (
    <MotionSection className="reveal-section reveal-delay-3 py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <MotionItem className="mb-12 text-center">
          <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-indigo-600">Operational confidence</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-3">Professional, Structured, and Ready to Support</h2>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto">
            Clear documentation, fast case intake, and evidence-first enforcement workflows for confident operations.
          </p>
        </MotionItem>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <MotionReveal className="surface-panel-muted rounded-[1.65rem] p-7">
            <h3 className="text-lg font-semibold text-slate-900 mb-3">Reporting that moves teams</h3>
            <p className="text-sm text-slate-600 mb-4">Custom dashboards and export-ready summaries for compliance and executive updates, no guesswork.</p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="font-medium text-slate-900">Daily status rollups</li>
              <li className="font-medium text-slate-900">Platform response tracking</li>
              <li className="font-medium text-slate-900">Case closure & appeal logs</li>
            </ul>
          </MotionReveal>
          <MotionStagger className="grid gap-4 sm:grid-cols-2" delayChildren={0.08} staggerChildren={0.08}>
            {proofs.map((proof) => {
              const Icon = proof.icon;
              return (
                <MotionItem key={proof.title} className="surface-panel surface-panel-hover rounded-[1.45rem] p-6">
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-100 bg-cyan-50 text-cyan-700">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="mb-1 text-base font-semibold leading-tight text-slate-900">{proof.title}</h4>
                  <p className="text-card-body text-slate-700">{proof.description}</p>
                </MotionItem>
              );
            })}
          </MotionStagger>
        </div>
      </div>
    </MotionSection>
  );
}
