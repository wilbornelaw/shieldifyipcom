import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MotionItem, MotionSection } from '@/components/motion';
import { ArrowRight } from 'lucide-react';

export function CTASection() {
  return (
    <MotionSection className="reveal-section reveal-delay-4 bg-gradient-to-b from-slate-900/95 via-slate-950/90 to-slate-900/80 py-24">
      <MotionItem className="mx-auto max-w-5xl px-6 text-center" distance={18}>
        <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-cyan-100/70">Ready to move</p>
        <h2 className="mb-5 text-4xl font-extrabold text-white md:text-5xl">
          Start Protecting Your Brand with Confidence
        </h2>
        <p className="mx-auto mb-8 max-w-3xl text-base text-slate-200 md:text-lg">
          Get a rapid assessment and case initiation with Shieldify IP's secure enforcement workflow.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button asChild variant="premium" size="lg" className="px-8">
            <Link href="/contact">
              Submit a Case
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="border-white/20 bg-white text-slate-950 hover:border-white/30 hover:bg-white/96">
            <Link href="/#contact">Contact Us</Link>
          </Button>
        </div>
      </MotionItem>
    </MotionSection>
  );
}