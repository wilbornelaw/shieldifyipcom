'use client';

import Link from 'next/link';
import { MotionItem, MotionReveal, MotionSection, MotionStagger } from '@/components/motion';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';

export function ContactSection() {
  return (
    <MotionSection id="contact" className="bg-gradient-to-b from-slate-100 to-white py-28">
      <div className="max-w-4xl mx-auto px-6">
        <MotionItem className="mb-12 text-center">
          <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-indigo-600">Dedicated intake</p>
          <h2 className="mb-4 text-4xl font-bold text-slate-900 md:text-5xl">
            Submit Your Case
          </h2>
          <p className="text-lg text-slate-600">
            Use our central intake form for production-ready case submission and tracking.
          </p>
        </MotionItem>

        <MotionStagger className="mb-8 grid gap-6 lg:grid-cols-2" delayChildren={0.08} staggerChildren={0.08}>
          <MotionReveal as="article" className="surface-panel-muted surface-panel-hover rounded-[1.6rem] p-7">
            <h3 className="text-lg font-semibold text-slate-900 mb-3">Checklist</h3>
            <p className="text-sm text-slate-600 mb-4">Prepare these details before submitting your case:</p>
            <ul className="space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-3"><CheckCircle2 className="mt-0.5 h-4 w-4 text-indigo-600" /> Direct platform URLs to infringing content</li>
              <li className="flex items-start gap-3"><CheckCircle2 className="mt-0.5 h-4 w-4 text-indigo-600" /> Proof of IP ownership such as registrations or certificates</li>
              <li className="flex items-start gap-3"><CheckCircle2 className="mt-0.5 h-4 w-4 text-indigo-600" /> Evidence links, screenshots, and prior complaint references</li>
              <li className="flex items-start gap-3"><CheckCircle2 className="mt-0.5 h-4 w-4 text-indigo-600" /> A clear explanation of the rights violation and business impact</li>
            </ul>
          </MotionReveal>

          <MotionReveal className="surface-panel surface-panel-hover rounded-[1.85rem] p-10 text-center" delay={0.08}>
            <h3 className="text-lg font-semibold text-slate-900 mb-3">Dedicated Case Intake</h3>
            <p className="text-sm text-slate-700 mb-5">For reliable review and routing, submit via the dedicated case intake page.</p>
            <Button asChild size="lg">
              <Link href="/contact">Start Case Submission</Link>
            </Button>
          </MotionReveal>
        </MotionStagger>
      </div>
    </MotionSection>
  );
}
