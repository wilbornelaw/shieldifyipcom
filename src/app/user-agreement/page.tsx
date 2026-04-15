import type { Metadata } from 'next';
import { ClipboardCheck, FileSignature, KeyRound, Scale, ShieldCheck, UserCheck } from 'lucide-react';
import { Footer } from '@/components/Footer';
import { HeroSignature, MotionSection } from '@/components/motion';
import { Navbar } from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'User Agreement | Shieldify IP',
  description: 'Review the user agreement governing access to Shieldify IP websites, portals, and related support environments.',
};

export default function UserAgreementPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main>
        <MotionSection className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 pb-20 pt-32 text-white" inView={false}>
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_rgba(56,189,248,0.2),_transparent_55%),radial-gradient(circle_at_80%_60%,_rgba(147,197,253,0.13),_transparent_45%)]" />
          <HeroSignature />
          <div className="relative mx-auto max-w-4xl px-6 text-center">
            <div className="mb-6 flex justify-center">
              <FileSignature className="h-16 w-16 text-cyan-300" />
            </div>
            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">User Agreement</h1>
            <p className="mx-auto mt-4 max-w-2xl text-xl text-cyan-100">
              Terms governing access to Shieldify IP websites, login environments, support pages,
              and related account-enabled services.
            </p>
            <p className="mt-4 text-sm text-slate-300">Last updated: April 1, 2026</p>
          </div>
        </MotionSection>

        <MotionSection className="bg-white py-20">
          <div className="mx-auto max-w-4xl px-6">
            <div className="surface-panel rounded-[2rem] p-8 md:p-12">
              <div className="prose prose-slate max-w-none">
                <div className="space-y-12">
                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <ClipboardCheck className="h-6 w-6 text-indigo-600" />
                      <h2 className="text-2xl font-bold text-slate-900">Acceptance of This Agreement</h2>
                    </div>
                    <p className="text-slate-700">
                      By accessing or using the Shieldify IP website, platform login pages, support
                      materials, or related service environments, you agree to this User Agreement.
                      If you are using these services on behalf of an organization, you confirm that
                      you are authorized to act for that organization.
                    </p>
                  </div>

                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <UserCheck className="h-6 w-6 text-indigo-600" />
                      <h2 className="text-2xl font-bold text-slate-900">Authorized Use</h2>
                    </div>
                    <p className="mb-4 text-slate-700">
                      Access to Shieldify IP environments is intended for rights holders, approved
                      representatives, clients, and internal stakeholders engaged in legitimate
                      brand protection and intellectual property enforcement activity.
                    </p>
                    <ul className="legal-list space-y-2 text-slate-600">
                      <li>Use only accurate and current identity, business, and contact information</li>
                      <li>Access services only for lawful and authorized enforcement-related purposes</li>
                      <li>Maintain responsibility for users acting under your organization&apos;s account access</li>
                      <li>Notify Shieldify IP if your authority to act for a rights holder changes</li>
                    </ul>
                  </div>

                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <KeyRound className="h-6 w-6 text-indigo-600" />
                      <h2 className="text-2xl font-bold text-slate-900">Accounts, Credentials, and Access</h2>
                    </div>
                    <p className="mb-4 text-slate-700">
                      If you are given access to platform login environments, client portals, or
                      reporting tools, you are responsible for protecting those credentials and
                      limiting access to authorized personnel only.
                    </p>
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                      <p className="text-sm text-slate-600">
                        <strong>Important:</strong> Credentials, login links, and portal access must
                        not be shared with unauthorized parties, used for unrelated reporting, or
                        repurposed outside approved enforcement workflows.
                      </p>
                    </div>
                  </div>

                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <ShieldCheck className="h-6 w-6 text-indigo-600" />
                      <h2 className="text-2xl font-bold text-slate-900">Submitted Materials and Rights Assertions</h2>
                    </div>
                    <p className="mb-4 text-slate-700">
                      You are responsible for ensuring that any evidence, ownership claims,
                      authorizations, and reporting instructions you submit are accurate,
                      supportable, and legally appropriate for the rights at issue.
                    </p>
                    <ul className="legal-list space-y-2 text-slate-600">
                      <li>Do not submit false, misleading, or incomplete rights claims</li>
                      <li>Do not request enforcement against channels you do not control or have not reviewed</li>
                      <li>Provide supporting records promptly when needed for validation or escalation</li>
                    </ul>
                  </div>

                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <Scale className="h-6 w-6 text-indigo-600" />
                      <h2 className="text-2xl font-bold text-slate-900">Restricted Conduct</h2>
                    </div>
                    <p className="mb-4 text-slate-700">
                      You may not misuse Shieldify IP systems, portals, or guidance materials in a
                      way that creates legal, operational, or security risk.
                    </p>
                    <ul className="legal-list space-y-2 text-slate-600">
                      <li>Attempting unauthorized access, scraping, or interference with platform environments</li>
                      <li>Using support content or reporting pathways for harassment, abuse, or bad-faith complaints</li>
                      <li>Copying or redistributing protected materials beyond the scope of permitted business use</li>
                      <li>Using the site or portal in violation of applicable law, platform rules, or contractual obligations</li>
                    </ul>
                  </div>

                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <FileSignature className="h-6 w-6 text-indigo-600" />
                      <h2 className="text-2xl font-bold text-slate-900">Service Changes and Suspension</h2>
                    </div>
                    <p className="text-slate-700">
                      Shieldify IP may modify, suspend, restrict, or terminate access to any
                      website, support page, or portal environment when required for security,
                      operational integrity, contractual compliance, or legal reasons. We may also
                      suspend access if submitted information appears inaccurate, unauthorized, or
                      inconsistent with approved use.
                    </p>
                  </div>

                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <ClipboardCheck className="h-6 w-6 text-indigo-600" />
                      <h2 className="text-2xl font-bold text-slate-900">Related Legal Documents</h2>
                    </div>
                    <p className="text-slate-700">
                      This User Agreement should be read together with the Privacy Policy and Terms
                      of Service. If a service-specific contract, statement of work, or onboarding
                      arrangement applies to your engagement, that more specific agreement will
                      control in the event of conflict.
                    </p>
                  </div>

                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <FileSignature className="h-6 w-6 text-indigo-600" />
                      <h2 className="text-2xl font-bold text-slate-900">Contact Information</h2>
                    </div>
                    <p className="mb-4 text-slate-700">
                      For questions regarding this User Agreement or access to Shieldify IP environments.
                    </p>
                    <div className="rounded-lg bg-slate-50 p-4">
                      <p className="text-slate-600">
                        <strong>Email:</strong> info@shieldifyip.com
                        <br />
                        <strong>Subject Line:</strong> User Agreement Inquiry
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>
      </main>

      <Footer />
    </div>
  );
}
