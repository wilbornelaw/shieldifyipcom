import type { Metadata } from 'next';
import { FileText } from 'lucide-react';
import { Footer } from '@/components/Footer';
import { HeroSignature, MotionSection } from '@/components/motion';
import { Navbar } from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'Documentation | Shieldify IP',
  description: 'Onboarding documentation for Shieldify IP brand protection and enforcement services.',
};

const onboardingRows = [
  {
    task: 'Portal / account set-up',
    responsibility: 'Shieldify IP',
    description:
      'Includes client account creation, contact details registration, asset configuration (brands, trademarks, logos) and preferred communication channels for enforcement updates.',
  },
  {
    task: 'Provide business information',
    responsibility: 'Customer',
    description:
      'Legal entity name, registered address, tax / company ID (if applicable) and main contact person for IP enforcement matters.',
  },
  {
    task: 'Provide Letter of Authorization (LoA)',
    responsibility: 'Customer',
    description:
      'Document signed by the IP rights owner authorizing Shieldify IP to submit IP infringement reports and takedown requests on its behalf. Recommended format and sample template can be requested from our team.',
  },
  {
    task: 'Provide IP rights documentation',
    responsibility: 'Customer',
    description:
      'Trademark and/or copyright certificates for the brands to be protected. The customer should provide clear copies of the original certificates for each protected territory and class.',
  },
  {
    task: 'Provide non-infringing sellers / official channels',
    responsibility: 'Customer',
    description:
      'A list of official websites, stores, marketplaces and social media accounts owned or authorized by the brand. This allows Shieldify IP to create whitelist rules and avoid action against legitimate channels.',
  },
  {
    task: 'Enforcement account creation & IP rights submission',
    responsibility: 'Shieldify IP',
    description:
      'Using the LoA and IP documentation, Shieldify IP creates or configures enforcement accounts on platforms (Meta, TikTok, marketplaces, etc.) and links the rights holder information where required.',
  },
  {
    task: 'Onboarding and training call',
    responsibility: 'Customer & Shieldify IP',
    description:
      'An optional onboarding session to walk through the enforcement workflow, reporting formats, priority rules and communication process for urgent cases.',
  },
  {
    task: 'Validations & test cases',
    responsibility: 'Customer',
    description:
      'Customer reviews initial detections or test reports, confirms which listings, pages or accounts should be enforced, and aligns on enforcement thresholds (e.g. price deviations, product categories, regions).',
  },
  {
    task: 'Automation & monitoring rules set-up',
    responsibility: 'Shieldify IP',
    description:
      'Shieldify IP configures monitoring rules, keywords, image patterns and whitelists to automate detection as much as possible, while keeping manual review for sensitive or borderline cases.',
  },
  {
    task: 'First enforcement batch',
    responsibility: 'Shieldify IP',
    description:
      'Once validation is complete and all documents are in place, the first set of takedown actions is submitted on the agreed platforms. Results and learnings are reviewed together with the customer to fine-tune future enforcement.',
  },
];

export default function DocumentationPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <main>
        <MotionSection
          className="hero-deep-gradient relative overflow-hidden px-6 pb-16 pt-24 text-white md:pb-20 md:pt-28"
          inView={false}
        >
          <HeroSignature />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/74 via-slate-900/42 to-transparent" />

          <div className="relative mx-auto max-w-6xl">
            <div className="max-w-4xl">
              <div className="mb-6 flex items-center gap-3 text-cyan-100/78">
                <FileText className="h-5 w-5" />
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em]">Documentation</p>
              </div>

              <h1 className="text-white">Onboarding Documentation</h1>
              <p className="section-copy mt-6 max-w-none text-base text-cyan-50/88 md:text-[1.05rem]">
                This onboarding guide explains the key documents and steps required to start using
                <span className="font-semibold text-white"> Shieldify IP</span> brand protection and
                enforcement services.
              </p>
            </div>
          </div>
        </MotionSection>

        <MotionSection className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 px-6 py-14 md:py-16">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,_rgba(56,189,248,0.14),_transparent_34%),radial-gradient(circle_at_82%_72%,_rgba(59,130,246,0.1),_transparent_36%)]" />
          <div className="mx-auto max-w-6xl">
            <h2 className="relative mb-8 text-white">Onboarding Docs: Details</h2>

            <div className="relative overflow-x-auto rounded-[1.5rem] border border-white/10 bg-slate-950/36 shadow-[0_28px_72px_rgba(2,8,23,0.28)]">
              <table className="min-w-full border-collapse text-left">
                <thead className="bg-slate-950/45">
                  <tr>
                    <th className="border-b border-r border-white/10 px-4 py-4 text-sm font-semibold text-white/92">
                      Task
                    </th>
                    <th className="border-b border-r border-white/10 px-4 py-4 text-sm font-semibold text-white/92">
                      Responsibility
                    </th>
                    <th className="border-b border-white/10 px-4 py-4 text-sm font-semibold text-white/92">
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {onboardingRows.map((row) => (
                    <tr key={row.task} className="align-top">
                      <td className="border-b border-r border-white/10 px-4 py-4 text-sm leading-7 text-white/90 last:border-b-0">
                        {row.task}
                      </td>
                      <td className="border-b border-r border-white/10 px-4 py-4 text-sm leading-7 text-white/90 last:border-b-0">
                        {row.responsibility}
                      </td>
                      <td className="border-b border-white/10 px-4 py-4 text-sm leading-7 text-white/82 last:border-b-0">
                        {row.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </MotionSection>
      </main>

      <Footer />
    </div>
  );
}
