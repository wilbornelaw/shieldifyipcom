import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { StructuredData } from '@/components/StructuredData';
import { HeroSignature, MotionSection } from '@/components/motion';
import { Button } from '@/components/ui/button';
import { createStructuredDataGraph, getOrganizationJsonLd } from '@/lib/structured-data';
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Users,
  Target,
  Globe,
  ClipboardList,
  AlertTriangle,
  Clock,
  Award,
  Building,
  Scale,
  Eye,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'About | Shieldify IP',
  description: 'Learn how Shieldify IP delivers enterprise-grade intellectual property enforcement and brand protection services.',
};

export default function AboutPage() {
  const structuredData = createStructuredDataGraph(getOrganizationJsonLd());

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <StructuredData data={structuredData} />
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <MotionSection className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 text-white pt-32 pb-32" inView={false}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_rgba(56,189,248,0.2),_transparent_55%),radial-gradient(circle_at_80%_60%,_rgba(147,197,253,0.13),_transparent_45%)] pointer-events-none" />
          <HeroSignature />
          <div className="relative max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-[1fr_300px] gap-12 items-start">
              <div className="space-y-8">
                <div>
                  <p className="text-xs uppercase tracking-widest text-cyan-200/70 mb-4">About Shieldify IP</p>
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight">
                    Professional IP Enforcement for Enterprise Brand Protection
                  </h1>
                </div>
                <p className="text-hero-sub text-xl md:text-2xl text-cyan-100">
                  Enterprise IP enforcement with platform expertise, legal documentation, and audit-ready workflows for trademark and copyright protection.
                </p>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-4">
                  <Link href="/contact" passHref>
                    <Button size="lg" className="shadow-2xl text-base">
                      Submit a Case
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href="/#contact" passHref>
                    <Button variant="secondary" size="lg" className="text-white border-white/50 bg-white/10 hover:bg-white/20 text-base">
                      Talk to an Expert
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="lg:pt-8">
                <div className="surface-panel-dark surface-panel-hover rounded-[1.65rem] p-6">
                  <h3 className="text-sm font-semibold text-white mb-4">Enterprise enforcement standards</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <ShieldCheck className="w-4 h-4 text-cyan-300 flex-shrink-0" />
                      <span className="text-sm text-cyan-100">Platform-compliant submissions</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <FileText className="w-4 h-4 text-cyan-300 flex-shrink-0" />
                      <span className="text-sm text-cyan-100">Legal documentation packages</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-cyan-300 flex-shrink-0" />
                      <span className="text-sm text-cyan-100">Status tracking & audit trails</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Award className="w-4 h-4 text-cyan-300 flex-shrink-0" />
                      <span className="text-sm text-cyan-100">Escalation protocol execution</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        <MotionSection className="py-32 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center space-y-6 mb-14">
              <p className="text-xs uppercase tracking-wider text-indigo-600 font-semibold">Professional enforcement service</p>
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">Enterprise IP Protection Operations</h2>
            </div>

            <div className="editorial-measure mx-auto space-y-12">
              <p className="editorial-lead">
                Shieldify IP operates as a professional enforcement service for organizations requiring systematic brand protection across digital platforms.
              </p>

              <div className="editorial-cluster">
                <p>
                  We execute structured takedown procedures, manage platform complaint workflows, and provide legal-ready documentation for trademark, copyright, and brand abuse enforcement.
                </p>

                <p>
                  Our service model is designed for enterprise compliance requirements, with particular focus on Meta (Facebook/Instagram), TikTok, YouTube, Amazon, eBay, and other major marketplace platforms.
                </p>
              </div>

              <div className="editorial-cluster">
                <p>
                  We maintain current knowledge of platform policy changes, complaint formatting requirements, and escalation procedures to ensure maximum enforcement effectiveness.
                </p>

                <p>
                  Unlike ad-hoc reporting services, Shieldify IP provides operational discipline with documented evidence validation, platform-specific complaint preparation, and status tracking that meets enterprise audit standards.
                </p>
              </div>

              <p className="editorial-lead">
                We serve legal teams, brand protection departments, and authorized representatives who require professional-grade IP enforcement services.
              </p>
            </div>
          </div>
        </MotionSection>

        {/* WHAT WE ARE BUILT TO HANDLE */}
        <MotionSection className="py-28 bg-slate-50">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">Platform Enforcement Expertise</h2>
              <p className="section-copy mx-auto text-lg text-slate-700">
                Shieldify IP maintains specialized knowledge and procedures for major platform complaint systems, ensuring optimal enforcement outcomes across different digital environments.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="surface-panel surface-panel-hover rounded-[1.8rem] p-10">
                  <ShieldCheck className="w-8 h-8 text-indigo-600 mb-6" />
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">Meta Platform Enforcement</h3>
                  <p className="text-slate-600 leading-relaxed text-base">
                    Specialized procedures for Facebook and Instagram complaint systems, including trademark counterfeiting reports, brand abuse takedowns, and impersonation account removal with proper evidence formatting.
                  </p>
                </div>

                <div className="surface-panel surface-panel-hover rounded-[1.8rem] p-10">
                  <FileText className="w-8 h-8 text-indigo-600 mb-6" />
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">Marketplace Counterfeit Removal</h3>
                  <p className="text-slate-600 leading-relaxed text-base">
                    Amazon, eBay, and other marketplace-specific counterfeit listing removal procedures with product verification, seller identification, and volume enforcement capabilities.
                  </p>
                </div>

                <div className="surface-panel surface-panel-hover rounded-[1.8rem] p-10">
                  <AlertTriangle className="w-8 h-8 text-indigo-600 mb-6" />
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">Video Platform Content Takedowns</h3>
                  <p className="text-slate-600 leading-relaxed text-base">
                    YouTube and TikTok copyright infringement procedures, unauthorized brand usage reports, and content moderation escalation protocols for rapid video removal.
                  </p>
                </div>
              </div>

              <div className="space-y-8">
                <div className="surface-panel surface-panel-hover rounded-[1.8rem] p-10">
                  <Users className="w-8 h-8 text-indigo-600 mb-6" />
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">Impersonation & Fake Account Removal</h3>
                  <p className="text-slate-600 leading-relaxed text-base">
                    Coordinated takedown procedures for cloned profiles, scam accounts, and deceptive brand impersonation across multiple social platforms with jurisdiction mapping.
                  </p>
                </div>

                <div className="surface-panel surface-panel-hover rounded-[1.8rem] p-10">
                  <Globe className="w-8 h-8 text-indigo-600 mb-6" />
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">Website & Domain Enforcement</h3>
                  <p className="text-slate-600 leading-relaxed text-base">
                    Procedures for unauthorized website takedowns, domain disputes, and web content removal through hosting providers and registrar complaint systems.
                  </p>
                </div>

                <div className="surface-panel surface-panel-hover rounded-[1.8rem] p-10">
                  <Building className="w-8 h-8 text-indigo-600 mb-6" />
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">Repeat Offender Monitoring</h3>
                  <p className="text-slate-600 leading-relaxed text-base">
                    Ongoing surveillance and automated re-check procedures for persistent infringers, with structured escalation plans for recurring brand abuse scenarios.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* HOW WE WORK */}
        <MotionSection className="py-32 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">Professional Enforcement Process</h2>
              <p className="section-copy mx-auto text-lg text-slate-700">
                Our enforcement methodology follows enterprise-grade procedures designed for legal compliance, audit requirements, and maximum platform acceptance rates.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg">1</div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">Case Intake & Rights Verification</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Initial assessment validates ownership rights, jurisdiction, and platform applicability. We require complete documentation including registration details, ownership proof, and infringement evidence before proceeding.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg">2</div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">Platform-Specific Complaint Preparation</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Each platform requires specific formatting, evidence presentation, and legal language. We prepare complaints using current platform templates and policy requirements for maximum acceptance probability.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg">3</div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">Submission & Initial Response Tracking</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Complaints are submitted through official platform channels with immediate tracking established. We monitor initial responses and platform processing times to ensure proper handling.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg">4</div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">Escalation & Follow-Up Procedures</h3>
                    <p className="text-lg text-slate-600 leading-relaxed">
                      When initial complaints require follow-up, we execute structured escalation protocols including additional evidence submission, legal documentation, and platform-specific appeal procedures.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg">5</div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">Resolution Documentation & Reporting</h3>
                    <p className="text-lg text-slate-600 leading-relaxed">
                      Final outcomes are documented with complete audit trails including all communications, evidence, and platform responses. Clients receive comprehensive case reports for legal and compliance records.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* WHAT MAKES THE APPROACH DIFFERENT */}
        <MotionSection className="py-28 bg-slate-50">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">Enterprise Enforcement Advantages</h2>
              <p className="section-copy mx-auto text-lg text-slate-700">
                Professional IP enforcement requires specialized operational capabilities that generic approaches cannot provide. Our methodology delivers measurable results through platform expertise and compliance frameworks.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-16">
              <div className="space-y-10">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">Platform-Specific Legal Frameworks</h3>
                  <p className="text-slate-600 leading-relaxed text-base">
                    Each platform operates under distinct legal interpretations and policy frameworks. We maintain current knowledge of Meta's Community Standards, YouTube's Content ID system, and marketplace-specific DMCA procedures.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">Enterprise-Grade Evidence Standards</h3>
                  <p className="text-slate-600 leading-relaxed text-base">
                    Platform complaint systems require specific evidence formatting and legal documentation. We prepare submissions meeting audit standards with complete ownership chains and jurisdictional proof.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">Multi-Platform Enforcement Protocols</h3>
                  <p className="text-slate-600 leading-relaxed text-base">
                    Coordinated enforcement across Meta, TikTok, YouTube, Amazon, and eBay requires synchronized procedures. Our workflows maintain consistency while adapting to each platform's unique requirements.
                  </p>
                </div>
              </div>

              <div className="space-y-10">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">Structured Escalation Procedures</h3>
                  <p className="text-slate-600 leading-relaxed text-base">
                    When initial complaints require follow-up, we execute documented escalation protocols with additional legal evidence, platform-specific appeal language, and compliance documentation.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">Repeat Offender Case Management</h3>
                  <p className="text-slate-600 leading-relaxed text-base">
                    For persistent infringement scenarios, we implement monitoring programs with automated detection, rapid response procedures, and coordinated multi-platform enforcement strategies.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">Audit-Ready Documentation Standards</h3>
                  <p className="text-slate-600 leading-relaxed text-base">
                    All enforcement actions include timestamped records, evidence chains, platform responses, and compliance documentation meeting enterprise audit and legal requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* WHO WE SUPPORT */}
        <MotionSection className="py-32 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">Who We Support</h2>
              <p className="section-copy mx-auto text-lg text-slate-700">
                Shieldify IP serves organizations and professionals who require structured, professional enforcement against online brand abuse and IP misuse.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="surface-panel-muted surface-panel-hover rounded-[1.8rem] p-10">
                <Building className="w-8 h-8 text-indigo-600 mb-6" />
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Brand Owners</h3>
                <p className="text-slate-600 leading-relaxed text-base mb-6">
                  Direct rights holders managing trademark portfolios, brand assets, and intellectual property across digital channels. Shieldify IP provides the operational structure needed for consistent, defensible enforcement.
                </p>
                <ul className="space-y-3 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                    <span>Portfolio-wide brand protection</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                    <span>Multi-platform enforcement coordination</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                    <span>Audit-ready compliance documentation</span>
                  </li>
                </ul>
              </div>

              <div className="surface-panel-muted surface-panel-hover rounded-[1.8rem] p-10">
                <Scale className="w-8 h-8 text-indigo-600 mb-6" />
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Legal & Compliance Teams</h3>
                <p className="text-slate-600 leading-relaxed text-base mb-6">
                  In-house counsel and compliance professionals managing brand protection programs. Our structured workflows integrate with legal processes and provide the documentation needed for regulatory compliance.
                </p>
                <ul className="space-y-3 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                    <span>Legal-ready complaint preparation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                    <span>Escalation documentation and trails</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                    <span>Risk assessment and compliance reporting</span>
                  </li>
                </ul>
              </div>

              <div className="surface-panel-muted surface-panel-hover rounded-[1.8rem] p-10">
                <Users className="w-8 h-8 text-indigo-600 mb-6" />
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Rights Holders</h3>
                <p className="text-slate-600 leading-relaxed text-base mb-6">
                  Content creators, artists, and IP owners protecting creative works and proprietary assets. Shieldify IP handles the technical complexity of platform enforcement while you focus on your creative work.
                </p>
                <ul className="space-y-3 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                    <span>Copyright and content protection</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                    <span>Asset misuse prevention</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                    <span>Platform-specific rights enforcement</span>
                  </li>
                </ul>
              </div>

              <div className="surface-panel-muted surface-panel-hover rounded-[1.8rem] p-10">
                <ClipboardList className="w-8 h-8 text-indigo-600 mb-6" />
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Authorized Representatives</h3>
                <p className="text-slate-600 leading-relaxed text-base mb-6">
                  Law firms, agents, and authorized representatives acting on behalf of clients. Our structured intake and documentation processes support professional service workflows and client reporting requirements.
                </p>
                <ul className="space-y-3 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                    <span>Client-authorized case handling</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                    <span>Professional service integration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                    <span>Comprehensive status reporting</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* OPERATIONAL PRINCIPLES */}
        <MotionSection className="py-28 bg-slate-50">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">Operational Principles</h2>
              <p className="section-copy mx-auto text-lg text-slate-700">
                Shieldify IP operates on core principles that ensure reliable, defensible enforcement outcomes for serious brand protection needs.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-8">
                  <Eye className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Clarity Before Filing</h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  Every case begins with clear understanding of rights, evidence, and platform requirements. No assumptions, no shortcuts.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-8">
                  <FileText className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Evidence Before Escalation</h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  Actions are taken only when supported by validated evidence and documentation that meets platform standards.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-8">
                  <Target className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Platform Fit Before Action</h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  Every submission is evaluated for platform compatibility and policy alignment before execution.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-8">
                  <ArrowRight className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Structured Follow-Through</h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  Cases include defined escalation paths, follow-up procedures, and clear next-step guidance.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-8">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Documentation for Accountability</h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  All actions are recorded with timestamps, responses, and status updates for complete audit trails.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-8">
                  <Award className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Professional Standards</h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  Every engagement maintains the operational discipline and documentation standards expected by serious organizations.
                </p>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* WHEN CLIENTS USUALLY ENGAGE */}
        <MotionSection className="py-32 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">When Clients Usually Engage Shieldify IP</h2>
              <p className="section-copy mx-auto text-lg text-slate-700">
                Organizations typically reach out to Shieldify IP when they encounter specific online brand abuse scenarios that require structured enforcement.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Fake Pages & Impersonation</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  When malicious actors create cloned websites or social profiles impersonating your brand, requiring coordinated takedown across multiple platforms.
                </p>
              </div>

              <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Counterfeit Marketplace Listings</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  When unauthorized sellers list fake products on e-commerce platforms, damaging brand reputation and diverting legitimate sales.
                </p>
              </div>

              <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Trademark Misuse</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  When competitors or bad actors misuse registered trademarks across social media, web content, or advertising channels.
                </p>
              </div>

              <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Copied Brand Visuals</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  When protected logos, imagery, or brand assets are copied and used without authorization on websites or digital content.
                </p>
              </div>

              <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Repeat Online Abuse</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  When infringement reappears rapidly after removal, requiring ongoing monitoring and automated re-check procedures.
                </p>
              </div>

              <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Multi-Platform Coordination</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  When brand abuse spans multiple platforms simultaneously, requiring coordinated enforcement across different complaint systems.
                </p>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* WHY STRUCTURED ENFORCEMENT MATTERS */}
        <MotionSection className="py-28 bg-slate-50">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">Why Structured Enforcement Matters</h2>
              <p className="section-copy mx-auto text-lg text-slate-700">
                Professional brand protection requires more than reactive reporting. Structured enforcement delivers measurable business value.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">Faster Internal Clarity</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Structured intake processes provide immediate clarity on case viability, evidence requirements, and expected timelines, reducing internal deliberation time.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">Better Platform Readiness</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Submissions are prepared with platform-specific formatting, evidence standards, and policy alignment, maximizing acceptance rates and reducing rejections.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">Less Ad Hoc Reporting</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Replace inconsistent manual reporting with standardized procedures that ensure comprehensive documentation and follow-through.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">More Consistent Follow-Up</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Defined escalation pathways and status tracking ensure cases receive appropriate follow-up, reducing the risk of unresolved infringement.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">Better Support for Serious Programs</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Professional enforcement workflows integrate with legal processes, compliance requirements, and enterprise brand protection programs.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">Measurable Business Impact</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Structured approaches deliver predictable outcomes, audit trails, and the documentation needed for business case development and ROI assessment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* CTA SECTION */}
        <MotionSection className="py-32 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">Need a More Structured Enforcement Partner?</h2>
            <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
              Shieldify IP supports serious online enforcement needs with platform-aware review, documentation-led handling, and clear next-step guidance.
            </p>
            <div className="flex flex-col sm:flex-row sm:justify-center gap-4">
              <Link href="/contact" passHref>
                <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
                  Submit a Case
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/#contact" passHref>
                <Button variant="secondary" size="lg" className="text-white border-white/50 bg-white/10 hover:bg-white/20">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </MotionSection>

        {/* FAQ */}
        <MotionSection className="py-32 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-6">
              <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">What kind of company is Shieldify IP?</h3>
                <p className="text-slate-600">Shieldify IP is a structured brand protection and intellectual property enforcement service focused on digital platforms and online abuse. We provide operational support for rights holders and authorized representatives dealing with trademark misuse, copyright infringement, counterfeit listings, and impersonation accounts.</p>
              </div>

              <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Do you act as a law firm?</h3>
                <p className="text-slate-600">No, Shieldify IP is not a law firm. We are an operational enforcement service that works alongside legal teams, providing the technical execution, platform expertise, and documentation needed for effective online brand protection. We recommend consulting legal counsel for complex matters.</p>
              </div>

              <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">What kinds of issues do you usually support?</h3>
                <p className="text-slate-600">We specialize in online brand abuse including trademark misuse, copyright infringement, counterfeit marketplace listings, impersonation accounts, fake websites, and unauthorized use of brand assets across social media, e-commerce platforms, and web environments.</p>
              </div>

              <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Can authorized representatives submit cases?</h3>
                <p className="text-slate-600">Yes, authorized representatives including law firms, agents, and professional service providers can submit cases on behalf of their clients. We require appropriate authorization documentation and work directly with representatives to ensure proper case handling and reporting.</p>
              </div>

              <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Do you support repeat abuse or recurring misuse?</h3>
                <p className="text-slate-600">Yes, we have specific procedures for handling repeat offenders and recurring abuse scenarios. This includes monitoring programs, automated re-check procedures, and structured escalation plans to prevent rapid reappearance of infringing content.</p>
              </div>

              <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Do you work across multiple platforms?</h3>
                <p className="text-slate-600">Yes, we support enforcement across major platforms including Meta (Facebook/Instagram), TikTok, YouTube, Amazon, eBay, and other social media and marketplace environments. Each platform has unique requirements, and we optimize our approach accordingly.</p>
              </div>
            </div>
          </div>
        </MotionSection>
      </main>

      <Footer />
    </div>
  );
}
