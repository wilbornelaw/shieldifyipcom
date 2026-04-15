'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { HeroTrustMarquee } from '@/components/HeroTrustMarquee';
import { HeroSignature, MotionItem, MotionReveal, MotionSection, MotionStagger } from '@/components/motion';
import type { HomepagePartnerLogo } from '@/lib/partner-types';
import { ArrowRight } from 'lucide-react';

export function HeroSection({
  partners,
}: {
  partners?: HomepagePartnerLogo[];
}) {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <MotionSection className="reveal-section relative overflow-hidden hero-deep-gradient pb-28 pt-32 text-white md:pb-32 md:pt-36" inView={false}>
      <div className="hero-aurora" />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-900/40 to-slate-800/20 pointer-events-none" />
      <HeroSignature />
      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid items-start gap-16 md:grid-cols-[1.2fr_0.8fr]">
          <MotionStagger className="space-y-6" delayChildren={0.08} inView={false} staggerChildren={0.08}>
            <MotionItem as="div">
              <p className="eyebrow-label text-cyan-100/78">Enterprise brand &amp; IP protection</p>
            </MotionItem>
            <MotionItem as="div" distance={18}>
              <h1 className="max-w-4xl text-5xl font-extrabold tracking-tight leading-[1.04] text-white md:text-6xl">
                Precision takedowns for global IP abuse
              </h1>
            </MotionItem>
            <MotionItem as="div" distance={18}>
              <p className="text-hero-sub text-lg text-cyan-100/84 md:text-[1.18rem]">
                Fast, compliant enforcement against trademark misuse, counterfeit listings, and impersonation with auditable evidence packages.
              </p>
            </MotionItem>

            <MotionItem as="div" distance={14}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <motion.div
                  transition={reducedMotion ? undefined : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={reducedMotion ? undefined : { y: -2, scale: 1.015 }}
                  whileTap={reducedMotion ? undefined : { y: 0, scale: 0.985 }}
                >
                  <Button asChild variant="premium" size="lg" className="group px-8 shadow-[0_22px_44px_rgba(8,22,46,0.22)] hover:shadow-[0_28px_58px_rgba(8,22,46,0.32)]">
                    <Link href="/contact">
                      <span>Submit a Case</span>
                      <span className="inline-flex transition-transform duration-200 ease-out group-hover:translate-x-1">
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </span>
                    </Link>
                  </Button>
                </motion.div>

                <motion.div
                  transition={reducedMotion ? undefined : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={reducedMotion ? undefined : { y: -2, scale: 1.012 }}
                  whileTap={reducedMotion ? undefined : { y: 0, scale: 0.988 }}
                >
                  <Button
                    asChild
                    variant="secondary"
                    size="lg"
                    className="border border-white/18 bg-white/[0.08] px-8 text-white shadow-[0_14px_28px_rgba(8,22,46,0.12)] transition-[background-color,border-color,box-shadow] hover:border-cyan-200/28 hover:bg-white/[0.14] hover:shadow-[0_20px_38px_rgba(8,22,46,0.2)]"
                  >
                    <Link href="/#contact">Talk to an Expert</Link>
                  </Button>
                </motion.div>
              </div>
            </MotionItem>
          </MotionStagger>

          <div className="relative flex justify-center items-start">
            <MotionReveal
              className="surface-panel-dark rounded-[1.75rem] p-7"
              distance={18}
              inView={false}
              style={{ transformOrigin: 'center top' }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(34,211,238,0.14),transparent_34%),linear-gradient(180deg,rgba(255,255,255,0.03),transparent_30%)]" />
              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-100/18 to-transparent" />

              <div className="relative flex flex-col gap-6">
                <div className="space-y-3">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-cyan-100/78">
                    COMPLIANCE-FIRST PROCESS
                  </p>
                  <h3 className="max-w-[12ch] text-2xl font-semibold tracking-[-0.03em] text-white md:text-[2rem]">
                    Platform-aligned workflows
                  </h3>
                </div>

                <div className="h-px bg-gradient-to-r from-cyan-100/18 via-white/8 to-transparent" />

                <div className="rounded-[1.35rem] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(15,23,42,0.18))] px-5 py-5 shadow-[0_18px_34px_rgba(2,8,23,0.14),inset_0_1px_0_rgba(255,255,255,0.03)]">
                  <ul className="space-y-4">
                    {[
                      'Verified submission formats per channel',
                      'Legal-ready notices and escalation paths',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[0.95rem] leading-7 text-cyan-50/88">
                        <span className="mt-2 h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_0_4px_rgba(34,211,238,0.08)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
        <HeroTrustMarquee partners={partners} />
      </div>
    </MotionSection>
  );
}
