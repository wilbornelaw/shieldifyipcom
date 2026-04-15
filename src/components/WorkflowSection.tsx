import { Card } from '@/components/ui/card';
import { MotionItem, MotionSection, MotionStagger } from '@/components/motion';
import { Upload, FileCheck, Send, TrendingUp, BarChart3, ArrowRight } from 'lucide-react';

export function WorkflowSection() {
  const steps = [
    {
      icon: Upload,
      step: '01',
      title: 'Submit URLs and Evidence',
      description: 'Provide links to infringing content and supporting evidence of your intellectual property rights.',
    },
    {
      icon: FileCheck,
      step: '02',
      title: 'Case Review & Validation',
      description: 'Our team reviews and validates your case against legal standards and platform requirements.',
    },
    {
      icon: Send,
      step: '03',
      title: 'Platform Complaint Filing',
      description: 'We file formal complaints on your behalf using platform-specific enforcement channels.',
    },
    {
      icon: TrendingUp,
      step: '04',
      title: 'Escalation & Follow-up',
      description: 'Monitor cases and escalate when needed to ensure swift resolution and content removal.',
    },
    {
      icon: BarChart3,
      step: '05',
      title: 'Outcome Tracking & Reporting',
      description: 'Receive detailed reports on takedown results, metrics, and ongoing protection status.',
    },
  ];

  return (
    <MotionSection id="process" className="reveal-section reveal-delay-1 py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <MotionItem className="mb-12 text-center">
          <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-indigo-600">Delivery model</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-3">How It Works</h2>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto">
            A repeatable, audit-ready process to resolve brand infringements and reduce operational overhead.
          </p>
        </MotionItem>

        <MotionStagger className="grid gap-4" delayChildren={0.08} staggerChildren={0.08}>
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <MotionItem key={item.step} className="surface-panel-muted surface-panel-hover group grid grid-cols-[auto_1fr] items-start gap-4 rounded-[1.45rem] p-6">
                <div className="grid h-11 w-11 place-items-center rounded-2xl border border-slate-200/70 bg-white font-bold text-slate-950 shadow-[0_10px_22px_rgba(15,23,42,0.06)]">
                  {item.step}
                </div>
                <div>
                  <div className="mb-1 flex items-center gap-2">
                    <Icon className="h-4 w-4 text-slate-500" />
                    <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                  </div>
                  <p className="text-sm text-slate-600">{item.description}</p>
                </div>
              </MotionItem>
            );
          })}
        </MotionStagger>
      </div>
    </MotionSection>
  );
}
