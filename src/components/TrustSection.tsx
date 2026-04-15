import { ShieldCheck, FileSearch, AlertTriangle } from 'lucide-react';
import { MotionItem, MotionReveal, MotionSection, MotionStagger } from '@/components/motion';

export function TrustSection() {
  const scenarios = [
    {
      icon: ShieldCheck,
      title: 'Trademark misuse & unauthorized brand copying',
      description: 'Detect and enforce against improper use of brand identities, logos, and trade dress across social media and web storefronts.',
    },
    {
      icon: FileSearch,
      title: 'Fake pages and impersonation accounts',
      description: 'Identify malicious knock-off sites and profiles impersonating your brand, then pursue platform-specific removal actions.',
    },
    {
      icon: AlertTriangle,
      title: 'Counterfeit e-commerce listings',
      description: 'Execute marketplace takedowns for counterfeit or non-authorized product listings on leading commerce platforms.',
    },
  ];

  const workflow = [
    {
      title: 'Transparent case intake',
      details: 'Review and validate submissions with documented evidence requirements and platform compliance checks.',
    },
    {
      title: 'Platform-specific complaint execution',
      details: 'Use established processes across Meta, TikTok, YouTube, Amazon, eBay and major marketplaces to maximize takedown acceptance.',
    },
    {
      title: 'Stateful status reporting',
      details: 'Deliver regular updates, action logs, and response trails for legal and risk teams to audit case handling.',
    },
    {
      title: 'Post-resolved controls',
      details: 'Enable ongoing monitoring and automated re-checks to prevent rapid reappearance of infringing content.',
    },
  ];

  return (
    <MotionSection className="reveal-section reveal-delay-2 py-24 bg-slate-950 text-slate-100" id="credibility">
      <div className="max-w-6xl mx-auto px-6">
        <MotionItem className="mb-12 text-center">
          <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-cyan-100/68">Operational credibility</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-3">
            Confirmed Operational Credibility
          </h2>
          <p className="text-base md:text-lg text-slate-300 mx-auto max-w-3xl">
            Shieldify IP is a professional enforcement partner with a verified process for navigating platform complaint systems and resolving advanced abuse scenarios.
          </p>
        </MotionItem>

        <div className="mb-10 grid gap-8 md:grid-cols-2">
          <MotionReveal className="surface-panel-dark rounded-[1.65rem] p-7">
            <h3 className="text-lg font-semibold text-white mb-3">Key enforcement scenarios</h3>
            <MotionStagger as="ul" className="space-y-3 text-sm text-slate-200" delayChildren={0.1} staggerChildren={0.06}>
              {scenarios.map((scenario) => {
                const Icon = scenario.icon;
                return (
                <MotionItem as="li" key={scenario.title} className="rounded-2xl border border-white/8 bg-white/5 p-4">
                  <div className="mb-2 flex items-center gap-2">
                    <Icon className="h-4 w-4 text-cyan-300" />
                    <p className="font-semibold text-white">{scenario.title}</p>
                  </div>
                  <p className="text-slate-300">{scenario.description}</p>
                </MotionItem>
              )})}
            </MotionStagger>
          </MotionReveal>

          <MotionReveal className="surface-panel-dark rounded-[1.65rem] p-7" delay={0.08}>
            <h3 className="text-lg font-semibold text-white mb-3">Operational workflow highlights</h3>
            <MotionStagger as="ol" className="space-y-3 text-sm text-slate-200" delayChildren={0.1} staggerChildren={0.06}>
              {workflow.map((item, index) => (
                <MotionItem as="li" key={item.title} className="rounded-2xl border border-white/8 bg-white/5 p-4">
                  <div className="mb-2 flex items-center gap-3">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-cyan-300/25 bg-cyan-300/10 text-xs font-semibold text-cyan-100">
                      {index + 1}
                    </span>
                    <p className="font-semibold text-white">{item.title}</p>
                  </div>
                  <p className="pl-10 text-slate-300">{item.details}</p>
                </MotionItem>
              ))}
            </MotionStagger>
          </MotionReveal>
        </div>

        <MotionStagger className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3" delayChildren={0.08} staggerChildren={0.06}>
          <MotionItem className="surface-panel-dark surface-panel-hover rounded-[1.45rem] p-6 text-slate-200">
            <p className="font-semibold text-white mb-1">Platform scope</p>
            <p className="text-sm">Meta, TikTok, YouTube, Amazon, eBay, Shopify and web storefronts.</p>
          </MotionItem>
          <MotionItem className="surface-panel-dark surface-panel-hover rounded-[1.45rem] p-6 text-slate-200">
            <p className="font-semibold text-white mb-1">Audit trail</p>
            <p className="text-sm">Time-stamped actions and compliance-ready case export in standard formats.</p>
          </MotionItem>
          <MotionItem className="surface-panel-dark surface-panel-hover rounded-[1.45rem] p-6 text-slate-200">
            <p className="font-semibold text-white mb-1">Legal alignment</p>
            <p className="text-sm">Structured to fit risk management policy and TM/copyright enforcement protocols.</p>
          </MotionItem>
        </MotionStagger>
      </div>
    </MotionSection>
  );
}
