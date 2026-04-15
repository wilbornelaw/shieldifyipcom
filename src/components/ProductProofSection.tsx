import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, FileCheck2, type LucideIcon, ShieldCheck, Video } from 'lucide-react';
import { MotionItem, MotionSection, MotionStagger } from '@/components/motion';
import { Button } from '@/components/ui/button';
import antiPiracyToolPreview from '../../AntiPiracyTool.png';
import brandProtectionToolPreview from '../../BrandProtectionTool.png';
import metaIpReportingToolPreview from '../../MetaIPReportingTool.png';

type ProductPreview = {
  alt: string;
  description: string;
  eyebrow: string;
  href: string;
  icon: LucideIcon;
  image: typeof brandProtectionToolPreview;
  tags: string[];
  title: string;
};

const productPreviews: ProductPreview[] = [
  {
    eyebrow: 'Brand Protection',
    title: 'Brand protection command view',
    description:
      'A live operating environment for monitoring channels, reviewing evidence, and moving enforcement decisions across high-risk platform surfaces.',
    tags: ['Cross-platform monitoring', 'Evidence-backed review', 'Enforcement workflow'],
    href: '/platform-logins',
    image: brandProtectionToolPreview,
    alt: 'Shieldify IP Brand Protection dashboard preview',
    icon: ShieldCheck,
  },
  {
    eyebrow: 'Anti-Piracy',
    title: 'Anti-piracy detection and takedown control',
    description:
      'A working dashboard for link review, takedown status, content libraries, and repeat reporting across piracy-heavy distribution environments.',
    tags: ['Detection feed', 'Removal tracking', 'Protected assets'],
    href: '/platform-logins',
    image: antiPiracyToolPreview,
    alt: 'Shieldify IP Anti-Piracy dashboard preview',
    icon: Video,
  },
  {
    eyebrow: 'Meta IP Reporting Tools',
    title: 'Meta reporting moderation workspace',
    description:
      'A cleaner admin surface for queue health, case outcomes, and rights-owner reporting decisions across structured Meta submission workflows.',
    tags: ['Queue review', 'Outcome visibility', 'Admin routing'],
    href: '/platform-logins',
    image: metaIpReportingToolPreview,
    alt: 'Shieldify IP Meta IP Reporting Tools dashboard preview',
    icon: FileCheck2,
  },
];

function PreviewPill({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-slate-950/68 px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white/90 shadow-[0_12px_30px_rgba(2,6,23,0.24)] backdrop-blur-md">
      <Icon className="h-3.5 w-3.5 text-cyan-300" />
      <span>{label}</span>
    </div>
  );
}

export function ProductProofSection() {
  return (
    <MotionSection className="relative overflow-hidden bg-slate-50 py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.10),transparent_28%),radial-gradient(circle_at_85%_18%,rgba(148,163,184,0.10),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0),rgba(255,255,255,0.65))]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-col gap-8 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <MotionItem className="max-w-3xl">
            <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-indigo-600">
              Product proof
            </p>
            <h2 className="max-w-[12ch] text-3xl font-bold text-slate-950 md:text-5xl">
              Real interface previews from working environments
            </h2>
            <p className="section-copy mt-4 text-[1rem] text-slate-600">
              Shieldify IP is backed by live operating surfaces for brand protection,
              anti-piracy, and Meta-related rights reporting, not abstract workflow claims.
            </p>
          </MotionItem>

          <MotionItem className="max-w-md">
            <div className="surface-panel-muted rounded-[1.6rem] p-6">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-slate-500">
                Platform access
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                See the live product environments used by operations teams handling detection,
                moderation, review, and takedown workflows.
              </p>
              <div className="mt-5">
                <Button asChild variant="premium" size="lg">
                  <Link href="/platform-logins">
                    View Platform Logins
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </MotionItem>
        </div>

        <MotionStagger className="grid gap-5 lg:grid-cols-3" delayChildren={0.06} staggerChildren={0.08}>
          {productPreviews.map((preview) => {
            const Icon = preview.icon;

            return (
              <MotionItem key={preview.title}>
                <article className="group surface-panel surface-panel-hover flex h-full flex-col rounded-[1.9rem] p-4">
                  <div className="relative overflow-hidden rounded-[1.5rem] border border-slate-900/10 bg-slate-950 shadow-[0_24px_56px_rgba(15,23,42,0.14)]">
                    <div className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(2,6,23,0.05),transparent_18%,transparent_74%,rgba(2,6,23,0.3)_100%)]" />
                    <div className="absolute left-4 top-4 z-20 md:left-5 md:top-5">
                      <PreviewPill icon={Icon} label={preview.eyebrow} />
                    </div>
                    <div className="aspect-[1.62/1] overflow-hidden">
                      <Image
                        src={preview.image}
                        alt={preview.alt}
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.015]"
                        sizes="(min-width: 1024px) 32vw, 100vw"
                        style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-cyan-100/80 bg-[linear-gradient(145deg,rgba(15,23,42,1),rgba(15,23,42,0.9))] text-cyan-300 shadow-[0_18px_36px_rgba(15,23,42,0.12)]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-slate-500">
                          {preview.eyebrow}
                        </p>
                        <h3 className="mt-3 text-xl font-semibold leading-tight text-slate-950">
                          {preview.title}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-slate-600">{preview.description}</p>

                    <div className="mt-auto pt-5">
                      <div className="flex flex-wrap gap-2">
                        {preview.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-slate-500"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </MotionItem>
            );
          })}
        </MotionStagger>
      </div>
    </MotionSection>
  );
}
