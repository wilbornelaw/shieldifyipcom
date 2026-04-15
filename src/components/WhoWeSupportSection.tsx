import { Users, ShieldCheck, Briefcase, FileText } from 'lucide-react';
import { MotionItem, MotionSection, MotionStagger } from '@/components/motion';

export function WhoWeSupportSection() {
  const supportItems = [
    {
      icon: ShieldCheck,
      label: 'Brand Owners',
      description: 'Companies and trademark owners seeking proactive protection and fast takedown escalation for misuse or impersonation.'
    },
    {
      icon: Briefcase,
      label: 'Legal & Compliance Teams',
      description: 'In-house counsel and compliance leaders that require documented, defensible response workflows and status reporting.'
    },
    {
      icon: FileText,
      label: 'Rights Holders',
      description: 'IP holders managing copyrights, trademarks, designs, and trade secrets across digital marketplaces and social channels.'
    },
    {
      icon: Users,
      label: 'Authorized Representatives',
      description: 'Agencies and law firms representing clients in platform complaint submission, evidence assembly, and outcomes tracking.'
    },
  ];

  return (
    <MotionSection id="who-we-support" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <MotionItem className="text-center mb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">Qualification guide</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2">Who We Support</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm md:text-base text-slate-600">See if Shieldify IP fits your role and brand protection needs, so you can skip the uncertainty and get focused response.</p>
        </MotionItem>

        <MotionStagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" delayChildren={0.08} staggerChildren={0.06}>
          {supportItems.map((item) => {
            const Icon = item.icon;
            return (
              <MotionItem as="article" key={item.label} className="surface-panel surface-panel-hover rounded-[1.5rem] p-5">
                <div className="mb-3 inline-flex items-center justify-center rounded-full bg-indigo-50 text-indigo-700 w-11 h-11">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.label}</h3>
                <p className="text-sm text-slate-600">{item.description}</p>
              </MotionItem>
            );
          })}
        </MotionStagger>

        <MotionItem className="mt-9 text-center" delay={0.08}>
          <p className="text-sm text-slate-700">
            If you read this and nodded to one or more items, we recommend starting with case intake below to get your platform-specific action plan fast.
          </p>
        </MotionItem>
      </div>
    </MotionSection>
  );
}
