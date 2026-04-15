import type { Metadata } from 'next';
import { MessageCircleQuestion } from 'lucide-react';
import { Footer } from '@/components/Footer';
import { HeroSignature, MotionFaqItem, MotionItem, MotionSection } from '@/components/motion';
import { Navbar } from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'FAQ | Shieldify IP',
  description: 'Frequently asked questions about Shieldify IP onboarding documents, validation steps, and enforcement readiness.',
};

const faqItems = [
  {
    question: 'What documents should be prepared before onboarding begins?',
    answer:
      'The main items are your business information, Letter of Authorization, trademark and/or copyright documentation, and a list of official channels or approved sellers. These materials allow Shieldify IP to configure the account correctly and avoid action against legitimate assets.',
  },
  {
    question: 'Is a Letter of Authorization required for every engagement?',
    answer:
      'In most cases, yes. The Letter of Authorization confirms that Shieldify IP is permitted to submit enforcement reports and takedown requests on behalf of the rights owner. If there are multiple brands or rights holders involved, additional authorization details may be needed.',
  },
  {
    question: 'Can onboarding start before all IP certificates are submitted?',
    answer:
      'Initial setup discussions can begin, but full enforcement configuration usually depends on the required rights documentation being in place. Missing certificates or incomplete ownership records can delay account setup, reporting access, or the first enforcement batch.',
  },
  {
    question: 'Who reviews the first detections or test cases?',
    answer:
      'The customer typically reviews the first detections or test reports to confirm what should be enforced, what should be ignored, and which thresholds matter. This validation step helps align the system with your brand, channels, and enforcement priorities.',
  },
  {
    question: 'What should be included in the list of official channels?',
    answer:
      'This list should include your legitimate websites, brand-owned social media accounts, approved stores, authorized marketplace sellers, and any official content channels. It helps Shieldify IP create whitelists and reduce false positives during monitoring and enforcement.',
  },
  {
    question: 'When does the first enforcement batch usually begin?',
    answer:
      'The first enforcement batch normally starts after the onboarding documents are complete, account configurations are ready, and validation or test cases have been reviewed. At that stage, Shieldify IP can file the initial set of agreed actions and use the results to refine future enforcement.',
  },
];

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main>
        <MotionSection
          className="hero-deep-gradient relative overflow-hidden px-6 pb-16 pt-24 text-white md:pb-20 md:pt-28"
          inView={false}
        >
          <HeroSignature />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/74 via-slate-900/42 to-transparent" />

          <div className="relative mx-auto max-w-5xl">
            <div className="max-w-3xl">
              <div className="mb-6 flex items-center gap-3 text-cyan-100/78">
                <MessageCircleQuestion className="h-5 w-5" />
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em]">FAQ</p>
              </div>

              <h1 className="text-white">Frequently Asked Questions</h1>
              <p className="section-copy mt-6 max-w-none text-base text-cyan-50/88 md:text-[1.05rem]">
                Common questions about onboarding documents, validation steps, and how Shieldify IP
                prepares the first enforcement setup.
              </p>
            </div>
          </div>
        </MotionSection>

        <MotionSection className="bg-white px-6 py-20 md:py-24">
          <div className="mx-auto max-w-4xl">
            <MotionItem className="mb-12 text-center">
              <p className="text-[0.74rem] font-semibold uppercase tracking-[0.22em] text-slate-500">
                Documentation support
              </p>
              <h2 className="mt-4 text-slate-950">Answers for onboarding and document readiness</h2>
              <p className="section-copy mx-auto mt-4 text-[1rem] text-slate-600">
                Use this page for quick clarification on what is required before account setup,
                validation, and initial enforcement submission.
              </p>
            </MotionItem>

            <div className="surface-panel rounded-[1.8rem] px-7 py-2 md:px-9">
              {faqItems.map((item) => (
                <MotionFaqItem
                  key={item.question}
                  answer={item.answer}
                  question={item.question}
                />
              ))}
            </div>
          </div>
        </MotionSection>
      </main>

      <Footer />
    </div>
  );
}
