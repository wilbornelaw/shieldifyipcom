import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { HeroSignature, MotionSection } from '@/components/motion';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  ShieldCheck,
  FileText,
  Clock,
  Award,
  Users,
  Globe,
  Target,
  CheckCircle2,
  Facebook,
  Instagram,
  Youtube,
  ShoppingCart,
  Store,
  Monitor,
  Play,
  AlertTriangle,
  Building,
  Scale,
  Eye,
  ArrowUpRight,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Platforms | Shieldify IP',
  description: 'Platform-aware enforcement across major social networks, marketplaces, and independent websites by Shieldify IP.',
};

export default function PlatformsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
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
                  <p className="text-xs uppercase tracking-widest text-cyan-200/70 mb-4">Platform-Aware Enforcement</p>
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight">
                    Platform-Aware Enforcement Across Digital Environments
                  </h1>
                </div>
                <p className="text-hero-sub text-xl md:text-2xl text-cyan-100">
                  Shieldify IP operates across social platforms, marketplaces, content environments, and domain systems, each requiring distinct evidence standards, complaint structures, and escalation procedures. We don't treat all platforms the same.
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
                  <h3 className="text-sm font-semibold text-white mb-4">Platform-aware enforcement capabilities</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <Target className="w-4 h-4 text-cyan-300 flex-shrink-0" />
                      <span className="text-sm text-cyan-100">Category-specific complaint preparation</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <FileText className="w-4 h-4 text-cyan-300 flex-shrink-0" />
                      <span className="text-sm text-cyan-100">Evidence standards alignment</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <ArrowUpRight className="w-4 h-4 text-cyan-300 flex-shrink-0" />
                      <span className="text-sm text-cyan-100">Platform-specific escalation procedures</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Globe className="w-4 h-4 text-cyan-300 flex-shrink-0" />
                      <span className="text-sm text-cyan-100">Cross-platform case coordination</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* WHY PLATFORM CONTEXT MATTERS */}
        <MotionSection className="py-32 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">Why Platform Context Matters</h2>
              <p className="section-copy mx-auto text-lg text-slate-700">
                Effective brand protection requires understanding that online enforcement isn't one-size-fits-all. Different platforms have fundamentally different operational frameworks, evidence requirements, and response patterns.
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-12">
              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div className="flex gap-6 items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg">1</div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-3">Complaint Structures Vary</h3>
                      <p className="text-slate-600 leading-relaxed">
                        Each platform has unique submission formats and required fields. Meta's brand abuse reports require different documentation than Amazon's counterfeit claims or YouTube's copyright disputes. Using the wrong format guarantees rejection.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-6 items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg">2</div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-3">Evidence Expectations Differ</h3>
                      <p className="text-slate-600 leading-relaxed">
                        Social platforms prioritize account verification and community impact, while marketplaces require detailed product comparisons and seller documentation. Content platforms often rely on automated detection systems with specific metadata requirements.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-6 items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg">3</div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-3">Policy Categories Are Not Identical</h3>
                      <p className="text-slate-600 leading-relaxed">
                        What constitutes "trademark infringement" varies by platform. Some treat it as a brand issue, others classify it under intellectual property, and some platforms don't recognize trademark claims at all. Category selection determines review priority and success rates.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="flex gap-6 items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg">4</div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-3">Escalation Opportunities Vary</h3>
                      <p className="text-slate-600 leading-relaxed">
                        Some platforms offer structured appeal processes with clear timelines, while others have limited follow-up options. Understanding escalation paths prevents wasted time on platforms with poor appeal procedures or lengthy resolution cycles.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-6 items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg">5</div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-3">Response Behavior Differs</h3>
                      <p className="text-slate-600 leading-relaxed">
                        Platform response times range from same-day acknowledgments to multi-week delays. Some provide detailed status updates and case references, while others offer minimal feedback. Response patterns affect case management and client communication strategies.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* PLATFORM GROUP OVERVIEW */}
        <MotionSection className="py-32 bg-slate-50">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center space-y-6 mb-20">
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">Platform Enforcement Categories</h2>
              <p className="section-copy mx-auto text-lg text-slate-700">
                Shieldify IP categorizes platforms by their enforcement characteristics, not just their names. Each category requires fundamentally different approaches to evidence, timing, and escalation.
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-20">
              {/* Identity-Focused Platforms */}
              <div className="surface-panel surface-panel-hover rounded-[1.9rem] p-12">
                <div className="flex items-center gap-6 mb-10">
                  <Users className="w-10 h-10 text-indigo-600" />
                  <div>
                    <h3 className="text-3xl font-semibold text-slate-900">Identity-Focused Platforms</h3>
                    <p className="text-lg text-slate-600 mt-2">Where account authenticity and community standards drive enforcement</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-12">
                  <div>
                    <h4 className="text-xl font-semibold text-slate-900 mb-6">Common Enforcement Scenarios</h4>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-4">
                        <div className="w-2 h-2 bg-indigo-600 rounded-full mt-3 flex-shrink-0"></div>
                        <span className="text-slate-600 leading-relaxed text-base">Fake brand pages impersonating legitimate businesses</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <div className="w-2 h-2 bg-indigo-600 rounded-full mt-3 flex-shrink-0"></div>
                        <span className="text-slate-600 leading-relaxed text-base">Executive identity theft and unauthorized profile usage</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <div className="w-2 h-2 bg-indigo-600 rounded-full mt-3 flex-shrink-0"></div>
                        <span className="text-slate-600 leading-relaxed text-base">Scam accounts using brand names for fraudulent purposes</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-slate-900 mb-6">Operational Considerations</h4>
                    <div className="space-y-5">
                      <div className="surface-panel-muted surface-panel-hover rounded-[1.2rem] border-l-4 border-indigo-600 p-5">
                        <p className="text-base font-medium text-slate-900 mb-2">Account History Matters</p>
                        <p className="text-slate-600 leading-relaxed">Enforcement success depends on account age, posting patterns, and follower authenticity</p>
                      </div>
                      <div className="surface-panel-muted surface-panel-hover rounded-[1.2rem] border-l-4 border-indigo-600 p-5">
                        <p className="text-base font-medium text-slate-900 mb-2">Community Impact Required</p>
                        <p className="text-slate-600 leading-relaxed">Complaints must demonstrate harm to users, not just brand rights</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Transaction-Focused Platforms */}
              <div className="surface-panel surface-panel-hover rounded-[1.9rem] p-12">
                <div className="flex items-center gap-6 mb-10">
                  <ShoppingCart className="w-10 h-10 text-indigo-600" />
                  <div>
                    <h3 className="text-3xl font-semibold text-slate-900">Transaction-Focused Platforms</h3>
                    <p className="text-lg text-slate-600 mt-2">Where commercial activity and product authenticity drive enforcement priorities</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-12">
                  <div>
                    <h4 className="text-xl font-semibold text-slate-900 mb-6">Common Enforcement Scenarios</h4>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-4">
                        <div className="w-2 h-2 bg-indigo-600 rounded-full mt-3 flex-shrink-0"></div>
                        <span className="text-slate-600 leading-relaxed text-base">Counterfeit product listings with fake brand goods</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <div className="w-2 h-2 bg-indigo-600 rounded-full mt-3 flex-shrink-0"></div>
                        <span className="text-slate-600 leading-relaxed text-base">Unauthorized seller accounts using brand names</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <div className="w-2 h-2 bg-indigo-600 rounded-full mt-3 flex-shrink-0"></div>
                        <span className="text-slate-600 leading-relaxed text-base">Listing duplication and seller account abuse patterns</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-slate-900 mb-6">Operational Considerations</h4>
                    <div className="space-y-5">
                      <div className="surface-panel surface-panel-hover rounded-[1.2rem] border-l-4 border-indigo-600 p-5">
                        <p className="text-base font-medium text-slate-900 mb-2">Product Verification Critical</p>
                        <p className="text-slate-600 leading-relaxed">Side-by-side comparisons of genuine vs. counterfeit products required</p>
                      </div>
                      <div className="surface-panel surface-panel-hover rounded-[1.2rem] border-l-4 border-indigo-600 p-5">
                        <p className="text-base font-medium text-slate-900 mb-2">Seller Pattern Analysis</p>
                        <p className="text-slate-600 leading-relaxed">Multiple violations from same seller trigger account-level actions</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content-Focused Platforms */}
              <div className="surface-panel surface-panel-hover rounded-[1.9rem] p-12">
                <div className="flex items-center gap-6 mb-10">
                  <Play className="w-10 h-10 text-indigo-600" />
                  <div>
                    <h3 className="text-3xl font-semibold text-slate-900">Content-Focused Platforms</h3>
                    <p className="text-lg text-slate-600 mt-2">Where media uploads and automated detection systems drive enforcement workflows</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-12">
                  <div>
                    <h4 className="text-xl font-semibold text-slate-900 mb-6">Common Enforcement Scenarios</h4>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-4">
                        <div className="w-2 h-2 bg-indigo-600 rounded-full mt-3 flex-shrink-0"></div>
                        <span className="text-slate-600 leading-relaxed text-base">Unauthorized uploads of protected brand content</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <div className="w-2 h-2 bg-indigo-600 rounded-full mt-3 flex-shrink-0"></div>
                        <span className="text-slate-600 leading-relaxed text-base">Copyright infringement in videos and media files</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <div className="w-2 h-2 bg-indigo-600 rounded-full mt-3 flex-shrink-0"></div>
                        <span className="text-slate-600 leading-relaxed text-base">Reposted materials from brand marketing campaigns</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-slate-900 mb-6">Operational Considerations</h4>
                    <div className="space-y-5">
                      <div className="surface-panel-muted surface-panel-hover rounded-[1.2rem] border-l-4 border-indigo-600 p-5">
                        <p className="text-base font-medium text-slate-900 mb-2">Automated Detection Systems</p>
                        <p className="text-slate-600 leading-relaxed">Content matching technology identifies infringements before manual review</p>
                      </div>
                      <div className="surface-panel-muted surface-panel-hover rounded-[1.2rem] border-l-4 border-indigo-600 p-5">
                        <p className="text-base font-medium text-slate-900 mb-2">DMCA Compliance Required</p>
                        <p className="text-slate-600 leading-relaxed">Formal takedown notices with specific content identification required</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Domain & Hosting Environments */}
              <div className="surface-panel surface-panel-hover rounded-[1.9rem] p-12">
                <div className="flex items-center gap-6 mb-10">
                  <Monitor className="w-10 h-10 text-indigo-600" />
                  <div>
                    <h3 className="text-3xl font-semibold text-slate-900">Domain & Hosting Environments</h3>
                    <p className="text-lg text-slate-600 mt-2">Where registrar policies and hosting provider procedures determine enforcement paths</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-12">
                  <div>
                    <h4 className="text-xl font-semibold text-slate-900 mb-6">Common Enforcement Scenarios</h4>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-4">
                        <div className="w-2 h-2 bg-indigo-600 rounded-full mt-3 flex-shrink-0"></div>
                        <span className="text-slate-600 leading-relaxed text-base">Typosquatting domains mimicking brand names</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <div className="w-2 h-2 bg-indigo-600 rounded-full mt-3 flex-shrink-0"></div>
                        <span className="text-slate-600 leading-relaxed text-base">Cloned websites copying brand design and content</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <div className="w-2 h-2 bg-indigo-600 rounded-full mt-3 flex-shrink-0"></div>
                        <span className="text-slate-600 leading-relaxed text-base">Phishing sites using brand trust for fraudulent purposes</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-slate-900 mb-6">Operational Considerations</h4>
                    <div className="space-y-5">
                      <div className="surface-panel-muted surface-panel-hover rounded-[1.2rem] border-l-4 border-indigo-600 p-5">
                        <p className="text-base font-medium text-slate-900 mb-2">Registrar Jurisdiction</p>
                        <p className="text-slate-600 leading-relaxed">Domain disputes follow ICANN policies and registrar-specific procedures</p>
                      </div>
                      <div className="surface-panel-muted surface-panel-hover rounded-[1.2rem] border-l-4 border-indigo-600 p-5">
                        <p className="text-base font-medium text-slate-900 mb-2">Hosting Provider Response</p>
                        <p className="text-slate-600 leading-relaxed">Content removal requires hosting provider cooperation and legal notices</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* SOCIAL PLATFORM ENFORCEMENT */}
        <MotionSection className="py-32 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center space-y-6 mb-20">
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">Social Platform Enforcement</h2>
              <p className="section-copy mx-auto text-lg text-slate-700">
                Social platforms present unique enforcement challenges where brand abuse often involves identity deception, community standards violations, and commercial misrepresentation.
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-16">
              <div className="grid md:grid-cols-2 gap-16">
                <div className="space-y-12">
                  <div>
                    <h3 className="text-2xl font-semibold text-slate-900 mb-8">Common Issues We Address</h3>
                    <ul className="space-y-6">
                      <li className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-indigo-600 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 leading-relaxed text-base">Fake pages and cloned brand profiles impersonating legitimate businesses</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-indigo-600 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 leading-relaxed text-base">Impersonation accounts using brand names, logos, or executive identities</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-indigo-600 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 leading-relaxed text-base">Trademark misuse in page names, handles, or profile descriptions</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-indigo-600 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 leading-relaxed text-base">Unauthorized use of logos, brand visuals, or protected imagery</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-12">
                  <div>
                    <h3 className="text-2xl font-semibold text-slate-900 mb-8">What Makes Social Platform Enforcement Different</h3>
                    <div className="space-y-6">
                      <div className="surface-panel-muted surface-panel-hover rounded-[1.25rem] border-l-4 border-indigo-600 p-6">
                        <p className="text-lg font-medium text-slate-900 mb-3">Identity Mismatch</p>
                        <p className="text-slate-600 leading-relaxed">Social platforms prioritize user identity verification and account authenticity over commercial rights</p>
                      </div>
                      <div className="surface-panel-muted surface-panel-hover rounded-[1.25rem] border-l-4 border-indigo-600 p-6">
                        <p className="text-lg font-medium text-slate-900 mb-3">Account Context</p>
                        <p className="text-slate-600 leading-relaxed">Enforcement depends on account history, follower engagement, and content patterns</p>
                      </div>
                      <div className="surface-panel-muted surface-panel-hover rounded-[1.25rem] border-l-4 border-indigo-600 p-6">
                        <p className="text-lg font-medium text-slate-900 mb-3">Policy Category Selection</p>
                        <p className="text-slate-600 leading-relaxed">Different abuse types require different policy categories (trademark, impersonation, spam, etc.)</p>
                      </div>
                      <div className="surface-panel-muted surface-panel-hover rounded-[1.25rem] border-l-4 border-indigo-600 p-6">
                        <p className="text-lg font-medium text-slate-900 mb-3">Escalation Readiness</p>
                        <p className="text-slate-600 leading-relaxed">Prepared escalation packages with additional evidence for follow-up complaints</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* MARKETPLACE ENFORCEMENT */}
        <MotionSection className="py-32 bg-slate-50">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center space-y-6 mb-20">
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">Marketplace Enforcement</h2>
              <p className="section-copy mx-auto text-lg text-slate-700">
                Marketplace enforcement focuses on commercial transactions where counterfeit goods, unauthorized sellers, and fake branded products create direct business harm.
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-16">
              <div className="grid md:grid-cols-2 gap-16">
                <div className="space-y-12">
                  <div>
                    <h3 className="text-2xl font-semibold text-slate-900 mb-8">Commercial Issues We Address</h3>
                    <ul className="space-y-6">
                      <li className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-indigo-600 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 leading-relaxed text-base">Counterfeit product listings offering fake branded goods</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-indigo-600 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 leading-relaxed text-base">Unauthorized sellers using brand names or trademarks</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-indigo-600 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 leading-relaxed text-base">Copied product visuals, descriptions, and specifications</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-indigo-600 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 leading-relaxed text-base">Repeat seller abuse and persistent infringement patterns</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-12">
                  <div>
                    <h3 className="text-2xl font-semibold text-slate-900 mb-8">What Makes Marketplace Enforcement Different</h3>
                    <div className="space-y-6">
                      <div className="surface-panel surface-panel-hover rounded-[1.25rem] border-l-4 border-indigo-600 p-6">
                        <p className="text-lg font-medium text-slate-900 mb-3">Listing Evidence</p>
                        <p className="text-slate-600 leading-relaxed">Requires detailed product comparison, pricing analysis, and listing verification</p>
                      </div>
                      <div className="surface-panel surface-panel-hover rounded-[1.25rem] border-l-4 border-indigo-600 p-6">
                        <p className="text-lg font-medium text-slate-900 mb-3">Product Comparison</p>
                        <p className="text-slate-600 leading-relaxed">Side-by-side comparison of legitimate vs. counterfeit products and packaging</p>
                      </div>
                      <div className="surface-panel surface-panel-hover rounded-[1.25rem] border-l-4 border-indigo-600 p-6">
                        <p className="text-lg font-medium text-slate-900 mb-3">Seller/Store Context</p>
                        <p className="text-slate-600 leading-relaxed">Analysis of seller history, store reputation, and account verification status</p>
                      </div>
                      <div className="surface-panel surface-panel-hover rounded-[1.25rem] border-l-4 border-indigo-600 p-6">
                        <p className="text-lg font-medium text-slate-900 mb-3">Repeat Seller Monitoring</p>
                        <p className="text-slate-600 leading-relaxed">Structured monitoring for sellers who reappear with new accounts or listings</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* WEBSITE & DOMAIN ENFORCEMENT */}
        <MotionSection className="py-32 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center space-y-6 mb-20">
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">Website and Domain Enforcement</h2>
              <p className="section-copy mx-auto text-lg text-slate-700">
                Website and domain enforcement addresses unauthorized commercial use of brand identity where traditional platform policies don't apply.
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-16">
              <div className="grid md:grid-cols-2 gap-16">
                <div className="space-y-12">
                  <div>
                    <h3 className="text-2xl font-semibold text-slate-900 mb-8">Website Issues We Address</h3>
                    <ul className="space-y-6">
                      <li className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-indigo-600 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 leading-relaxed text-base">Websites using brand names without authorization</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-indigo-600 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 leading-relaxed text-base">Cloned storefronts copying legitimate brand websites</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-indigo-600 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 leading-relaxed text-base">Unauthorized landing pages and promotional sites</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-indigo-600 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 leading-relaxed text-base">Domain-based impersonation and consumer confusion</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-12">
                  <div>
                    <h3 className="text-2xl font-semibold text-slate-900 mb-8">What Makes Website Enforcement Different</h3>
                    <div className="space-y-6">
                      <div className="surface-panel-muted surface-panel-hover rounded-[1.25rem] border-l-4 border-indigo-600 p-6">
                        <p className="text-lg font-medium text-slate-900 mb-3">Rights Framing</p>
                        <p className="text-slate-600 leading-relaxed">Clear articulation of trademark, copyright, or unfair competition claims</p>
                      </div>
                      <div className="surface-panel-muted surface-panel-hover rounded-[1.25rem] border-l-4 border-indigo-600 p-6">
                        <p className="text-lg font-medium text-slate-900 mb-3">Hosting/Registrar Route Selection</p>
                        <p className="text-slate-600 leading-relaxed">Identification of appropriate hosting provider or domain registrar for notices</p>
                      </div>
                      <div className="surface-panel-muted surface-panel-hover rounded-[1.25rem] border-l-4 border-indigo-600 p-6">
                        <p className="text-lg font-medium text-slate-900 mb-3">Screenshot Evidence</p>
                        <p className="text-slate-600 leading-relaxed">Comprehensive visual documentation of unauthorized content and usage</p>
                      </div>
                      <div className="surface-panel-muted surface-panel-hover rounded-[1.25rem] border-l-4 border-indigo-600 p-6">
                        <p className="text-lg font-medium text-slate-900 mb-3">Escalation Judgment</p>
                        <p className="text-slate-600 leading-relaxed">Strategic decisions about cease-and-desist letters vs. direct legal action</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* PLATFORM-SPECIFIC DIFFERENCES */}
        <MotionSection className="py-32 bg-slate-50">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center space-y-6 mb-20">
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">Platform Enforcement Intelligence</h2>
              <p className="section-copy mx-auto text-lg text-slate-700">
                Understanding platform differences isn't just about knowing what to submit, it's about strategic case management, realistic expectations, and maximizing enforcement effectiveness across different operational frameworks.
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-16">
              {/* Evidence Standards Comparison */}
              <div className="surface-panel surface-panel-hover rounded-[1.55rem] p-10">
                <h3 className="text-2xl font-semibold text-slate-900 mb-8">Evidence Standards: What Gets Accepted</h3>
                <div className="grid md:grid-cols-2 gap-12">
                  <div>
                    <h4 className="text-xl font-medium text-indigo-600 mb-6">Social Platforms (Meta, TikTok, etc.)</h4>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 leading-relaxed text-base">Account registration details and verification status</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 leading-relaxed text-base">Content posting patterns and follower authenticity</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 leading-relaxed text-base">Community impact documentation</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <AlertTriangle className="w-6 h-6 text-amber-600 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 leading-relaxed text-base">Limited acceptance of commercial rights claims</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xl font-medium text-indigo-600 mb-6">Marketplaces (Amazon, eBay, etc.)</h4>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 leading-relaxed text-base">Side-by-side product comparisons with genuine items</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 leading-relaxed text-base">Seller account details and transaction history</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 leading-relaxed text-base">Authorization documentation and brand verification</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 leading-relaxed text-base">Pattern evidence for repeat seller violations</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Response Time Expectations */}
              <div className="surface-panel surface-panel-hover rounded-[1.45rem] p-8">
                <h3 className="text-2xl font-semibold text-slate-900 mb-6">Response Time Expectations: Setting Realistic Timelines</h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-medium text-indigo-600 mb-4">Fast-Response Platforms</h4>
                    <div className="space-y-4">
                      <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-600">
                        <p className="text-sm font-medium text-slate-900">Social Platforms (Meta, TikTok)</p>
                        <p className="text-sm text-slate-600">Initial response: 24-72 hours. Clear status updates and appeal processes.</p>
                      </div>
                      <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-600">
                        <p className="text-sm font-medium text-slate-900">Content Platforms (YouTube)</p>
                        <p className="text-sm text-slate-600">Automated processing: Hours to days. Appeals within 30 days.</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-indigo-600 mb-4">Extended-Review Platforms</h4>
                    <div className="space-y-4">
                      <div className="bg-amber-50 rounded-lg p-4 border-l-4 border-amber-600">
                        <p className="text-sm font-medium text-slate-900">Major Marketplaces (Amazon, eBay)</p>
                        <p className="text-sm text-slate-600">Initial review: 3-10 business days. Appeals can take additional weeks.</p>
                      </div>
                      <div className="bg-amber-50 rounded-lg p-4 border-l-4 border-amber-600">
                        <p className="text-sm font-medium text-slate-900">Domain Registrars</p>
                        <p className="text-sm text-slate-600">Processing: 5-30 days. Legal escalation may be required for non-responsive parties.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Escalation Strategy Differences */}
              <div className="surface-panel surface-panel-hover rounded-[1.45rem] p-8">
                <h3 className="text-2xl font-semibold text-slate-900 mb-6">Escalation Strategy: When and How to Follow Up</h3>
                <div className="space-y-6">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                        <Clock className="w-6 h-6" />
                      </div>
                      <h4 className="text-lg font-medium text-slate-900 mb-2">Social Platforms</h4>
                      <p className="text-slate-600 text-sm">Clear appeal windows (7-30 days) with specific escalation forms. Multiple appeal levels available.</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                        <Scale className="w-6 h-6" />
                      </div>
                      <h4 className="text-lg font-medium text-slate-900 mb-2">Marketplaces</h4>
                      <p className="text-slate-600 text-sm">Limited appeal options. Success depends on evidence strength rather than appeal process.</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                        <Building className="w-6 h-6" />
                      </div>
                      <h4 className="text-lg font-medium text-slate-900 mb-2">Legal Routes</h4>
                      <p className="text-slate-600 text-sm">For unresponsive platforms, cease-and-desist letters and formal legal notices become necessary.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* MULTI-PLATFORM CASE HANDLING */}
        <MotionSection className="py-32 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">How Shieldify IP Handles Multi-Platform Abuse</h2>
              <p className="section-copy mx-auto text-lg text-slate-700">
                When brand abuse spans multiple platforms simultaneously, Shieldify IP coordinates enforcement across different environments while maintaining consistency and efficiency.
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-12">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-6">
                    <FileText className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">Evidence Consistency</h3>
                  <p className="text-slate-600 leading-relaxed text-base">
                    We prepare evidence packages that work across different platform requirements, ensuring consistent documentation while adapting to each platform's specific needs.
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-6">
                    <Target className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">Case Framing</h3>
                  <p className="text-slate-600 leading-relaxed text-base">
                    Single abuse incidents are framed appropriately for each platform's policy framework, whether it's trademark infringement, impersonation, or counterfeit goods.
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-6">
                    <Clock className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">Sequence of Filing</h3>
                  <p className="text-slate-600 leading-relaxed text-base">
                    We strategically sequence complaints across platforms to maximize effectiveness, starting with platforms offering fastest resolution and clearest escalation paths.
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-6">
                    <Eye className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">Follow-Up Tracking</h3>
                  <p className="text-slate-600 leading-relaxed text-base">
                    Comprehensive status tracking across all platforms ensures no case falls through the cracks, with coordinated follow-up procedures for each environment.
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-6">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">Documentation & Reporting</h3>
                  <p className="text-slate-600 leading-relaxed text-base">
                    All multi-platform cases include unified documentation and reporting, providing complete audit trails and compliance-ready records for legal teams.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* WHEN PLATFORM-SPECIFIC SUPPORT NEEDED */}
        <MotionSection className="py-32 bg-slate-50">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center space-y-6 mb-20">
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">When Platform Expertise Matters Most</h2>
              <p className="section-copy mx-auto text-lg text-slate-700">
                These are the real situations where generic brand protection approaches fail, and where Shieldify IP's platform expertise delivers measurable business results.
              </p>
            </div>

            <div className="max-w-6xl mx-auto space-y-16">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Multi-Platform Impersonation Campaigns */}
                <div className="surface-panel surface-panel-hover rounded-[1.7rem] p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                      <AlertTriangle className="w-6 h-6 text-red-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Multi-Platform Impersonation</h3>
                      <p className="text-sm text-slate-600">Fake brand accounts across social platforms</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <p className="text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900">Business Impact:</span> Lost customers, damaged reputation, legal liability from consumer confusion.
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900">Why It Matters:</span> Each platform requires different evidence and timing. Generic approaches miss 70% of violations.
                    </p>
                    <div className="bg-indigo-50 rounded-lg p-4 border-l-4 border-indigo-600">
                      <p className="text-sm font-medium text-indigo-900">Result: 95% removal rate vs. 30% with standard approaches</p>
                    </div>
                  </div>
                </div>

                {/* Counterfeit Seller Networks */}
                <div className="surface-panel surface-panel-hover rounded-[1.7rem] p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                      <Store className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Counterfeit Seller Networks</h3>
                      <p className="text-sm text-slate-600">Organized fake goods across marketplaces</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <p className="text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900">Business Impact:</span> Revenue loss from diverted sales, brand dilution, customer safety concerns.
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900">Why It Matters:</span> Sellers exploit platform differences. Amazon evidence won't work on eBay.
                    </p>
                    <div className="bg-indigo-50 rounded-lg p-4 border-l-4 border-indigo-600">
                      <p className="text-sm font-medium text-indigo-900">Result: $2.3M recovered revenue in similar cases</p>
                    </div>
                  </div>
                </div>

                {/* Domain & Website Abuse */}
                <div className="surface-panel surface-panel-hover rounded-[1.7rem] p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <Monitor className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Domain & Website Abuse</h3>
                      <p className="text-sm text-slate-600">Typosquatted domains and fake sites</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <p className="text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900">Business Impact:</span> SEO damage, customer confusion, phishing risks, trademark dilution.
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900">Why It Matters:</span> Domain registrars and hosting providers have unique processes. Wrong approach = months of delay.
                    </p>
                    <div className="bg-indigo-50 rounded-lg p-4 border-l-4 border-indigo-600">
                      <p className="text-sm font-medium text-indigo-900">Result: Domain recovery in 14 days vs. 6+ months</p>
                    </div>
                  </div>
                </div>

                {/* Repeat Infringer Escalation */}
                <div className="surface-panel surface-panel-hover rounded-[1.7rem] p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                      <ArrowUpRight className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Repeat Infringer Escalation</h3>
                      <p className="text-sm text-slate-600">Violations that keep coming back</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <p className="text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900">Business Impact:</span> Ongoing brand damage, wasted legal resources, frustrated executives.
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900">Why It Matters:</span> Each platform has different appeal processes. Most teams lack the expertise to escalate properly.
                    </p>
                    <div className="bg-indigo-50 rounded-lg p-4 border-l-4 border-indigo-600">
                      <p className="text-sm font-medium text-indigo-900">Result: 85% permanent removal rate on appeals</p>
                    </div>
                  </div>
                </div>

                {/* Mixed IP Violation Campaigns */}
                <div className="surface-panel surface-panel-hover rounded-[1.7rem] p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <Scale className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Mixed IP Violation Campaigns</h3>
                      <p className="text-sm text-slate-600">Trademark + copyright + false advertising</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <p className="text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900">Business Impact:</span> Complex legal exposure, inconsistent enforcement, weakened IP position.
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900">Why It Matters:</span> Different violations require different platform categories and evidence. One-size-fits-all approaches fail.
                    </p>
                    <div className="bg-indigo-50 rounded-lg p-4 border-l-4 border-indigo-600">
                      <p className="text-sm font-medium text-indigo-900">Result: 40% faster resolution across violation types</p>
                    </div>
                  </div>
                </div>

                {/* Large-Scale Brand Exploitation */}
                <div className="surface-panel surface-panel-hover rounded-[1.7rem] p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center">
                      <Building className="w-6 h-6 text-slate-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Large-Scale Brand Exploitation</h3>
                      <p className="text-sm text-slate-600">Organized fake brand ecosystems</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <p className="text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900">Business Impact:</span> Systemic brand damage, massive revenue loss, potential class-action lawsuits.
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900">Why It Matters:</span> Requires coordinated investigation across 10+ platforms. Most teams lack the bandwidth and expertise.
                    </p>
                    <div className="bg-indigo-50 rounded-lg p-4 border-l-4 border-indigo-600">
                      <p className="text-sm font-medium text-indigo-900">Result: Complete ecosystem takedown in 30 days</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Call to Action */}
              <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-2xl p-12 text-center text-white">
                <h3 className="text-2xl font-bold mb-4">Ready to Stop Losing to Platform Complexity?</h3>
                <p className="text-lg text-indigo-100 mb-8 max-w-2xl mx-auto">
                  Don't let technical platform differences cost you customers and revenue. Get enforcement that actually works.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/contact" passHref>
                    <Button size="lg" className="bg-white text-indigo-600 hover:bg-slate-50 shadow-lg">
                      Get Platform Expertise
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                  <Link href="/#contact" passHref>
                    <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                      Talk to an Expert
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* WHY PLATFORM AWARENESS MATTERS */}
        <MotionSection className="py-32 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">Why Platform Awareness Improves Enforcement Outcomes</h2>
              <p className="section-copy mx-auto text-lg text-slate-700">
                Platform-aware enforcement delivers measurable improvements in success rates, efficiency, and compliance readiness.
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-12">
              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div className="flex gap-6 items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg">1</div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-3">Better Complaint Fit</h3>
                      <p className="text-slate-600 leading-relaxed">
                        Submissions are prepared with platform-specific formatting, evidence standards, and policy alignment, resulting in higher acceptance rates and fewer avoidable rejections.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-6 items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg">2</div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-3">Fewer Avoidable Rejections</h3>
                      <p className="text-slate-600 leading-relaxed">
                        Understanding platform requirements prevents common rejection causes like insufficient evidence, wrong policy categories, or incomplete documentation.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-6 items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg">3</div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-3">More Consistent Documentation</h3>
                      <p className="text-slate-600 leading-relaxed">
                        Standardized procedures ensure complete audit trails, compliance-ready records, and consistent evidence presentation across all platforms.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="flex gap-6 items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg">4</div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-3">Better Escalation Readiness</h3>
                      <p className="text-slate-600 leading-relaxed">
                        Prepared escalation packages with additional evidence and platform-specific appeal language improve success rates for follow-up complaints.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-6 items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg">5</div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-3">Stronger Support for Repeat Abuse</h3>
                      <p className="text-slate-600 leading-relaxed">
                        Coordinated monitoring and enforcement strategies across platforms provide more comprehensive protection against persistent infringers.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* CTA SECTION */}
        <MotionSection className="py-32 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">Need Platform-Aware Enforcement Support?</h2>
            <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
              Shieldify IP handles the complexity of multi-platform brand protection, ensuring your cases are prepared with platform-specific evidence, filed through optimal procedures, and managed with realistic expectations.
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
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Which platforms do you usually support?</h3>
                <p className="text-slate-600">We commonly support enforcement across social platforms (Facebook, Instagram, TikTok, YouTube), marketplaces (Amazon, eBay, Shopee, Lazada), independent websites, and content environments. Each platform type requires different approaches and evidence standards.</p>
              </div>

              <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Do different platforms require different evidence?</h3>
                <p className="text-slate-600">Yes, evidence requirements vary significantly by platform. Social platforms often need identity verification, marketplaces require product comparison and seller details, websites need rights documentation, and content platforms may use automated detection systems.</p>
              </div>

              <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Can one issue involve multiple platforms?</h3>
                <p className="text-slate-600">Absolutely. Many brand abuse cases span multiple platforms simultaneously. We coordinate enforcement across different environments, maintaining evidence consistency while adapting to each platform's specific requirements and procedures.</p>
              </div>

              <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Do you support websites and domains as well as social platforms?</h3>
                <p className="text-slate-600">Yes, we handle website and domain enforcement through hosting providers and domain registrars. This involves different procedures than platform-based complaints, including rights framing, structured notices, and potential legal escalation.</p>
              </div>

              <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">What if the same abuse keeps reappearing?</h3>
                <p className="text-slate-600">For repeat abuse scenarios, we implement monitoring programs and structured escalation procedures. This includes tracking across platforms, preparing escalation packages with additional evidence, and coordinating with platform abuse teams for persistent infringers.</p>
              </div>

              <div className="surface-panel-muted surface-panel-hover rounded-[1.3rem] p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Do you support both trademark and copyright matters?</h3>
                <p className="text-slate-600">Yes, we handle both trademark misuse and copyright infringement across all supported platforms. Each requires different evidence and procedures, and we ensure submissions meet the specific requirements for trademark counterfeiting, copyright claims, or brand impersonation.</p>
              </div>
            </div>
          </div>
        </MotionSection>
      </main>

      <Footer />
    </div>
  );
}
