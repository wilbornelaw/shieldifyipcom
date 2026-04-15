import { Card } from '@/components/ui/card';
import { MotionItem, MotionReveal, MotionSection, MotionStagger } from '@/components/motion';
import { Shield, Copyright, Package, User, AlertTriangle, Image } from 'lucide-react';

export function ServicesSection() {
  const services = [
    {
      icon: Shield,
      title: 'Trademark Infringement',
      description: 'Enforce unauthorized use of registered trademarks, logos, and brand names across digital platforms.',
    },
    {
      icon: Copyright,
      title: 'Copyright Infringement',
      description: 'Protect original creative works, including images, videos, music, and written content.',
    },
    {
      icon: Package,
      title: 'Counterfeit Listings',
      description: 'Remove fake and counterfeit products from e-commerce platforms and marketplaces.',
    },
    {
      icon: User,
      title: 'Impersonation Accounts',
      description: 'Take down accounts and profiles impersonating your brand or executives.',
    },
    {
      icon: AlertTriangle,
      title: 'Brand Abuse & Defamation',
      description: 'Address misuse of your brand in misleading content, scams, or defamatory material.',
    },
    {
      icon: Image,
      title: 'Unauthorized Content & Asset Use',
      description: 'Enforce against illegal use of your images, logos, and proprietary brand assets.',
    },
  ];

  return (
    <MotionSection id="solutions" className="relative py-24 bg-white">
      <div className="hidden absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,_rgba(14,165,233,0.08),_transparent_60%)] pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-6">
        <MotionItem className="mb-14 text-center">
          <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-indigo-600">Core enforcement categories</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-3">
            What We Help Enforce
          </h2>
          <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto">
            Targeted enforcement categories built for legal and compliance teams managing online brand risk.
          </p>
        </MotionItem>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <MotionStagger className="space-y-5" delayChildren={0.08} staggerChildren={0.08}>
            {services.slice(0, 3).map((service, index) => {
              const Icon = service.icon;
              return (
                <MotionItem key={service.title} className="surface-panel surface-panel-hover rounded-[1.55rem] p-6">
                  <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-100 bg-cyan-50 text-cyan-700">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 mb-1 leading-snug">{service.title}</h3>
                  <p className="text-card-body text-slate-700 mb-0">{service.description}</p>
                </MotionItem>
              );
            })}
          </MotionStagger>

          <MotionReveal className="surface-panel-muted rounded-[1.75rem] p-7 md:p-8">
            <h3 className="mb-4 text-xl font-semibold text-slate-900">Focused enforcement scopes</h3>
            <MotionStagger as="ul" className="space-y-3 text-sm text-slate-700" delayChildren={0.1} staggerChildren={0.06}>
              {services.slice(3).map((service, index) => (
                <MotionItem as="li" key={service.title} className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-slate-900" />
                  <div>
                    <p className="font-semibold text-slate-900">{service.title}</p>
                    <p className="text-slate-600">{service.description}</p>
                  </div>
                </MotionItem>
              ))}
            </MotionStagger>
          </MotionReveal>
        </div>
      </div>
    </MotionSection>
  );
}
