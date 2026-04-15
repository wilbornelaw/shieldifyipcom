import { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { HeroSignature } from '@/components/motion';
import {
  BadgeInfo,
  Database,
  FileSearch,
  Globe2,
  LockKeyhole,
  Mail,
  Scale,
  Shield,
  UserRoundCheck,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy | Shieldify IP',
  description:
    'Review how Shieldify IP collects, uses, shares, protects, and retains personal information across website inquiries, client onboarding, and online IP enforcement workflows.',
};

const policyHighlights = [
  {
    title: 'Built for enforcement workflows',
    body:
      'This policy covers website use, contact requests, client onboarding, platform login environments, and case submissions tied to online brand protection and IP enforcement.',
  },
  {
    title: 'Tailored to real case data',
    body:
      'We may process contact details, rights-holder information, evidence packages, platform URLs, complaint references, and communications required to investigate and route matters.',
  },
  {
    title: 'Professional handling standards',
    body:
      'We use personal information for service delivery, client support, security, compliance, and platform reporting, and disclose it only where needed for those purposes.',
  },
];

const collectionCategories = [
  {
    title: 'Identity, contact, and organization data',
    body:
      'Names, work email addresses, phone numbers, job titles, company or rights-holder names, country or region, and related business contact details.',
  },
  {
    title: 'Rights, authorization, and onboarding data',
    body:
      'Brand names, registration numbers, ownership references, authorization materials, seller or channel whitelists, and other documents used to verify authority to act.',
  },
  {
    title: 'Case, evidence, and enforcement data',
    body:
      'Platform URLs, screenshots, complaint identifiers, issue descriptions, evidence links, marketplace or social account information, and records of review, escalation, and outcome.',
  },
  {
    title: 'Communications and support records',
    body:
      'Emails, call notes, meeting records, support requests, attachments, and operational correspondence with clients, authorized agents, and platform operators.',
  },
  {
    title: 'Technical, device, and security data',
    body:
      'IP address, browser and device metadata, timestamps, request logs, referrer information, and security event data generated when you use the website or platform login pages.',
  },
  {
    title: 'Public-source and third-party information',
    body:
      'Information visible on websites, marketplaces, social platforms, domain records, public profiles, or materials provided by clients, counsel, and service providers.',
  },
];

const usePurposes = [
  'Review, route, and manage contact requests, onboarding, and case submissions',
  'Verify rights ownership, authorization, business identity, and reporting eligibility',
  'Prepare, submit, and support platform complaints, notices, escalations, and follow-up activity',
  'Communicate with clients and authorized representatives about scope, evidence needs, status, and results',
  'Operate, secure, troubleshoot, and improve our website, forms, and support environments',
  'Maintain audit trails, quality controls, records management, and internal governance',
  'Comply with applicable law, contractual obligations, court orders, and platform policies',
  'Protect Shieldify IP, our clients, and other parties against fraud, abuse, misuse, or unauthorized access',
];

const lawfulBases = [
  'Performance of a contract, or taking steps at your request before entering into a contract',
  'Legitimate interests in operating an online intellectual property protection business, responding to inquiries, documenting enforcement activity, and securing our systems',
  'Compliance with legal obligations, regulatory requests, and platform-specific rules for reporting and recordkeeping',
  'Consent, where a specific use depends on consent and applicable law requires it',
];

const sharingCategories = [
  'Platform operators, registrars, marketplaces, social media companies, hosting intermediaries, and other channels relevant to a complaint or enforcement action',
  'Infrastructure, form-processing, communications, hosting, storage, security, and support vendors, including providers used to deliver website inquiry and submission workflows such as EmailJS where applicable',
  'Clients, rights holders, authorized representatives, legal counsel, investigators, and advisers involved in the relevant matter',
  'Courts, regulators, law enforcement, insurers, auditors, or other parties where disclosure is required or reasonably necessary to protect rights and comply with law',
  'Potential transaction counterparties and professional advisers in connection with a merger, financing, reorganization, or sale of all or part of our business',
];

const retentionItems = [
  'Inquiry and business development records are generally retained for as long as needed to respond, evaluate the relationship, and maintain a reasonable record of communications.',
  'Client onboarding records, account materials, and contractual documents may be retained through the active relationship and for a further period needed for legal, tax, audit, or dispute-management purposes.',
  'Case files, complaint histories, evidence records, and platform correspondence may be retained for up to seven years after closure, and longer where required by law, litigation holds, repeat-offender analysis, or client instructions.',
  'Technical and security logs are retained for limited periods appropriate to reliability, fraud prevention, incident response, and operational security, unless preservation is necessary for investigation or compliance.',
];

const privacyRights = [
  'Access or know the personal information we hold about you, subject to verification and applicable exceptions',
  'Request correction of inaccurate or incomplete personal information',
  'Request deletion where there is no overriding legal, contractual, security, or recordkeeping reason to retain the information',
  'Object to or restrict certain processing in jurisdictions that provide those rights',
  'Request portability of certain personal information you provided to us where applicable law requires it',
  'Withdraw consent where processing is based on consent, without affecting earlier lawful processing',
  'Lodge a complaint with a supervisory authority or regulator in the jurisdiction where you live or work, where available',
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main>
        <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 pb-20 pt-32 text-white">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_rgba(56,189,248,0.2),_transparent_55%),radial-gradient(circle_at_80%_60%,_rgba(147,197,253,0.13),_transparent_45%)]" />
          <HeroSignature />
          <div className="relative mx-auto max-w-4xl px-6 text-center">
            <div className="mb-6 flex justify-center">
              <Shield className="h-16 w-16 text-cyan-300" />
            </div>
            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">Privacy Policy</h1>
            <p className="mx-auto mt-4 max-w-3xl text-xl text-cyan-100">
              A detailed explanation of how Shieldify IP handles personal information across website
              inquiries, client onboarding, platform access, and online enforcement workflows.
            </p>
            <p className="mt-4 text-sm text-slate-300">Last updated: April 1, 2026</p>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-5xl px-6">
            <div className="surface-panel rounded-[2rem] p-8 md:p-12">
              <div className="prose prose-slate max-w-none">
                <div className="not-prose mb-10 grid gap-4 md:grid-cols-3">
                  {policyHighlights.map((item) => (
                    <div key={item.title} className="surface-panel-muted rounded-[1.5rem] p-6">
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-indigo-600">
                        Privacy overview
                      </p>
                      <h2 className="mt-3 text-lg font-semibold text-slate-900">{item.title}</h2>
                      <p className="mt-3 text-sm leading-7 text-slate-600">{item.body}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-12">
                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <BadgeInfo className="h-6 w-6 text-indigo-600" />
                      <h2 className="text-2xl font-bold text-slate-900">Scope of This Policy</h2>
                    </div>
                    <p className="text-slate-700">
                      This Privacy Policy applies to the Shieldify IP public website, contact forms,
                      case submission workflows, onboarding materials, support pages, platform login
                      pages, and related digital services that link to or reference this notice. It
                      explains how we collect, use, disclose, store, and protect personal
                      information in connection with our online intellectual property protection,
                      brand protection, anti-counterfeit, anti-impersonation, and content
                      enforcement services.
                    </p>
                    <p className="mt-4 text-slate-700">
                      Depending on the context, Shieldify IP may act as the independent controller
                      or business for website inquiries and commercial relationships, or as a
                      processor or service provider handling information on behalf of a client under
                      a separate contract. If a client-specific agreement, data processing addendum,
                      or platform-specific notice applies to your engagement, that more specific
                      document will supplement this Policy and control where it conflicts.
                    </p>
                  </div>

                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <Database className="h-6 w-6 text-indigo-600" />
                      <h2 className="text-2xl font-bold text-slate-900">Information We Collect</h2>
                    </div>
                    <p className="mb-4 text-slate-700">
                      We collect only the categories of information reasonably necessary to operate
                      the website, evaluate service requests, verify authority to act, and perform
                      brand protection and IP enforcement work.
                    </p>
                    <div className="space-y-5">
                      {collectionCategories.map((item) => (
                        <div key={item.title}>
                          <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                          <p className="mt-1 text-slate-600">{item.body}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-sm text-slate-600">
                        <strong>Important:</strong> Please do not submit highly sensitive personal
                        information unless it is strictly necessary for the relevant matter and you
                        are authorized to provide it. Where sensitive or special-category data is
                        unavoidably included in evidence materials, we use it only for legitimate
                        case handling, compliance, and legal protection purposes.
                      </p>
                    </div>
                  </div>

                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <FileSearch className="h-6 w-6 text-indigo-600" />
                      <h2 className="text-2xl font-bold text-slate-900">How We Collect Information</h2>
                    </div>
                    <ul className="legal-list space-y-3 text-slate-600">
                      <li>Directly from you when you contact us, request a demo, submit a case, or correspond with us</li>
                      <li>From clients, brand owners, authorized agents, or counsel who instruct us to review or manage a matter</li>
                      <li>From publicly accessible sources such as websites, platforms, marketplace listings, domain records, and social profiles</li>
                      <li>From platform operators, intermediaries, vendors, or counterparties involved in complaints, appeals, and account review</li>
                      <li>Automatically from your browser or device through standard server, security, and operational logs when you use our services</li>
                    </ul>
                  </div>

                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <Scale className="h-6 w-6 text-indigo-600" />
                      <h2 className="text-2xl font-bold text-slate-900">How We Use Information</h2>
                    </div>
                    <p className="mb-4 text-slate-700">
                      We use personal information to run a professional, accountable, and
                      platform-aware enforcement service.
                    </p>
                    <ul className="legal-list space-y-2 text-slate-600">
                      {usePurposes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <h3 className="mt-6 text-lg font-semibold text-slate-900">
                      Lawful bases where required by applicable law
                    </h3>
                    <ul className="legal-list mt-3 space-y-2 text-slate-600">
                      {lawfulBases.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <UserRoundCheck className="h-6 w-6 text-indigo-600" />
                      <h2 className="text-2xl font-bold text-slate-900">
                        Information You Submit About Other People
                      </h2>
                    </div>
                    <p className="text-slate-700">
                      Enforcement cases often involve information about third parties, including
                      alleged infringers, sellers, account operators, or website contacts. If you
                      submit personal information about another person, you are responsible for
                      ensuring that you have a lawful basis, authority, or other valid reason to
                      provide that information for review and enforcement purposes. We expect you to
                      provide only information that is relevant, accurate, and reasonably necessary
                      for the matter.
                    </p>
                  </div>
                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <Globe2 className="h-6 w-6 text-indigo-600" />
                      <h2 className="text-2xl font-bold text-slate-900">How We Disclose Information</h2>
                    </div>
                    <p className="mb-4 text-slate-700">
                      We disclose personal information only where necessary to operate our services,
                      pursue a complaint, support a client instruction, or comply with law.
                    </p>
                    <ul className="legal-list space-y-2 text-slate-600">
                      {sharingCategories.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <div className="mt-6 rounded-xl border border-indigo-100 bg-indigo-50/70 p-4">
                      <p className="text-sm text-slate-700">
                        <strong>Platform reporting notice:</strong> When we prepare or submit an IP
                        complaint, we may need to disclose the rights holder&apos;s identity,
                        authorized representative details, ownership records, complaint narrative,
                        evidence references, and related case data to the relevant platform or
                        intermediary so the matter can be assessed and actioned.
                      </p>
                    </div>
                    <p className="mt-4 text-slate-700">
                      As of the effective date of this Policy, Shieldify IP does not sell personal
                      information for monetary consideration and does not use the public website to
                      share personal information for cross-context behavioral advertising.
                    </p>
                  </div>

                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <Globe2 className="h-6 w-6 text-indigo-600" />
                      <h2 className="text-2xl font-bold text-slate-900">International Transfers</h2>
                    </div>
                    <p className="text-slate-700">
                      Shieldify IP operates in an international digital enforcement environment.
                      Personal information may be processed in countries other than the one where
                      you are located, including in jurisdictions where our vendors, clients,
                      platform operators, or support teams operate. Where required by applicable
                      law, we use reasonable contractual, organizational, and technical safeguards to
                      support lawful cross-border transfers.
                    </p>
                  </div>

                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <LockKeyhole className="h-6 w-6 text-indigo-600" />
                      <h2 className="text-2xl font-bold text-slate-900">Security and Confidentiality</h2>
                    </div>
                    <p className="mb-4 text-slate-700">
                      We use administrative, technical, and organizational safeguards designed to
                      protect personal information against unauthorized access, misuse, disclosure,
                      alteration, or destruction. These measures may include access controls, vendor
                      management, environment segregation, least-privilege practices, and encryption
                      in transit where supported.
                    </p>
                    <p className="text-slate-700">
                      No method of transmission, storage, or security control is completely secure.
                      For that reason, we cannot guarantee absolute security, but we do review and
                      improve our controls in line with operational and legal risk.
                    </p>
                  </div>

                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <Database className="h-6 w-6 text-indigo-600" />
                      <h2 className="text-2xl font-bold text-slate-900">Data Retention</h2>
                    </div>
                    <p className="mb-4 text-slate-700">
                      We keep personal information only for as long as necessary for the purposes
                      described in this Policy, taking into account the nature of the engagement,
                      the sensitivity of the information, operational requirements, contractual
                      commitments, and applicable legal obligations.
                    </p>
                    <ul className="legal-list space-y-2 text-slate-600">
                      {retentionItems.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <BadgeInfo className="h-6 w-6 text-indigo-600" />
                      <h2 className="text-2xl font-bold text-slate-900">Cookies, Logs, and External Services</h2>
                    </div>
                    <p className="text-slate-700">
                      The public website may rely on standard technical logging, essential browser
                      interactions, and service infrastructure to load pages, receive submissions,
                      and protect against abuse. Separate portals, login environments, or third-party
                      services that you access through links on our website may operate under their
                      own terms, security controls, and privacy notices. We encourage you to review
                      those notices before using those services.
                    </p>
                    <p className="mt-4 text-slate-700">
                      We may also use third-party service providers to deliver website inquiries and
                      communications workflows. Those providers process information only on our
                      behalf and subject to contractual or equivalent confidentiality and use
                      restrictions.
                    </p>
                  </div>

                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <Scale className="h-6 w-6 text-indigo-600" />
                      <h2 className="text-2xl font-bold text-slate-900">Your Privacy Rights</h2>
                    </div>
                    <p className="mb-4 text-slate-700">
                      Depending on where you are located, you may have rights under applicable data
                      protection law. These rights are not absolute and may be limited by legal,
                      contractual, security, litigation, and recordkeeping obligations.
                    </p>
                    <ul className="legal-list space-y-2 text-slate-600">
                      {privacyRights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <p className="mt-4 text-slate-700">
                      If you are a California resident, you may also have rights to know, correct,
                      and delete certain personal information, subject to statutory exceptions. We
                      will verify requests where required before fulfilling them. If we deny a
                      request, we will explain the basis for that decision where applicable law
                      requires us to do so.
                    </p>
                    <p className="mt-4 text-slate-700">
                      Shieldify IP does not make solely automated decisions on the public website
                      that produce legal or similarly significant effects on individuals. We may use
                      workflow logic, triage, and operational rules to route inquiries and case
                      submissions, but material decisions are reviewed within our service process.
                    </p>
                  </div>

                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <Shield className="h-6 w-6 text-indigo-600" />
                      <h2 className="text-2xl font-bold text-slate-900">Children&apos;s Privacy</h2>
                    </div>
                    <p className="text-slate-700">
                      Shieldify IP services are intended for businesses, rights holders,
                      professional representatives, and organizational users. Our website and
                      services are not directed to children, and we do not knowingly collect
                      personal information directly from children through the public site for
                      consumer use.
                    </p>
                  </div>

                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <BadgeInfo className="h-6 w-6 text-indigo-600" />
                      <h2 className="text-2xl font-bold text-slate-900">Changes to This Policy</h2>
                    </div>
                    <p className="text-slate-700">
                      We may update this Privacy Policy from time to time to reflect changes in our
                      services, operating practices, legal requirements, or risk posture. When we
                      make material changes, we will update the date at the top of this page and may
                      provide additional notice where appropriate for the nature of the change.
                    </p>
                  </div>

                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <Mail className="h-6 w-6 text-indigo-600" />
                      <h2 className="text-2xl font-bold text-slate-900">Contact Us About Privacy</h2>
                    </div>
                    <p className="mb-4 text-slate-700">
                      To ask a privacy question, submit a rights request, or raise a concern about
                      how personal information has been handled, contact Shieldify IP using the
                      details below.
                    </p>
                    <div className="rounded-xl bg-slate-50 p-5">
                      <p className="text-slate-600">
                        <strong>Privacy contact:</strong> privacy@shieldifyip.com
                        <br />
                        <strong>General inquiries:</strong> info@shieldifyip.com
                        <br />
                        <strong>Recommended subject line:</strong> Privacy Request or Privacy Inquiry
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
