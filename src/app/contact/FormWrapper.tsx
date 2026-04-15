'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { FloatingPanel, HeroSignature, MotionItem, MotionSection, MotionStagger } from '@/components/motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Phone,
  Mail,
  FileText,
  Users,
  AlertTriangle,
  Clock,
  Target,
  Award,
  Loader2,
} from 'lucide-react';

const typeMapping: Record<string, string> = {
  trademark: 'Trademark',
  copyright: 'Copyright',
  counterfeit: 'Counterfeit',
  impersonation: 'Impersonation',
  'brand-abuse': 'Brand Abuse',
};

// Valid types for validation
const validTypes = Object.keys(typeMapping);

const faqItems = [
  {
    question: 'What should I prepare before submitting?',
    answer: 'Collect direct URLs, screenshots, ownership references, and any prior complaint details to ensure a complete submission.',
  },
  {
    question: 'Do you support trademark and copyright matters?',
    answer: 'Yes, we handle trademark misuse, copyright infringement, counterfeit listings, and related brand protection cases.',
  },
  {
    question: 'Can I submit a case on behalf of a client?',
    answer: 'Authorized representatives and agents can submit cases with appropriate authorization documentation.',
  },
  {
    question: 'Do you review counterfeit marketplace listings?',
    answer: 'Absolutely; we specialize in counterfeit removal across e-commerce platforms and marketplace environments.',
  },
  {
    question: 'What happens if more evidence is needed?',
    answer: 'We\'ll follow up directly to request additional details, ensuring your case is fully prepared before platform submission.',
  },
  {
    question: 'Do you support repeat offenders or recurring misuse?',
    answer: 'Yes, we track repeat infringers and apply structured escalation plans for ongoing brand protection needs.',
  },
];

const intakeItems = [
  { icon: ShieldCheck, text: 'Rights type review' },
  { icon: Target, text: 'Platform routing' },
  { icon: FileText, text: 'Evidence validation' },
  { icon: Award, text: 'Escalation readiness' },
];

const trustSignals = [
  { icon: Users, label: 'Professional use' },
  { icon: ShieldCheck, label: 'Rights review' },
  { icon: Clock, label: 'Structured routing' },
];

type QualificationBlock = {
  desc: string;
  eyebrow?: string;
  title: string;
  variant: 'dark' | 'light';
};

const qualificationBlocks: QualificationBlock[] = [
  {
    desc: 'Unauthorized use of brand names, logos, and trade dress in high-risk domains.',
    eyebrow: 'Core focus',
    title: 'Brand misuse & trademark complaints',
    variant: 'dark' as const,
  },
  {
    desc: 'Unapproved use of imagery, video, and creative assets; content replication requiring rights validation.',
    title: 'Copyright & asset misuse',
    variant: 'light' as const,
  },
  {
    desc: 'Fake products and misleading listings that damage revenue and customer trust.',
    title: 'Counterfeit or unauthorized marketplace listings',
    variant: 'light' as const,
  },
  {
    desc: 'Cloned profiles and scam identities that threaten brand credibility and user safety.',
    title: 'Fake pages, impersonation, and deceptive accounts',
    variant: 'light' as const,
  },
];

const whoUsesBlocks = [
  { title: 'Brand owners handling online misuse', desc: 'Direct rights holders managing infringement.' },
  { title: 'Legal and compliance teams managing escalations', desc: 'In-house counsel and compliance professionals.' },
  { title: 'Rights holders protecting content and assets', desc: 'Content creators and IP owners.' },
  { title: 'Authorized representatives acting for clients', desc: 'Law firms and agents with authorization.' },
];

const processSteps = [
  { step: 1, title: 'Intake review', desc: 'Initial assessment of submission completeness and rights framing.' },
  { step: 2, title: 'Rights and evidence validation', desc: 'Verification of ownership and supporting documentation.' },
  { step: 3, title: 'Platform-specific routing', desc: 'Assignment to appropriate enforcement workflows.' },
  { step: 4, title: 'Case preparation or follow-up request', desc: 'Structured complaint drafting or additional information needs.' },
  { step: 5, title: 'Next-step guidance', desc: 'Clear communication on escalation paths and timelines.' },
];

export default function FormWrapper() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get('type');
  const platformParam = searchParams.get('platform');
  const sourceParam = searchParams.get('source');

  // Validate and map the type parameter to ensure only valid service types are accepted
  const validatedType = typeParam && validTypes.includes(typeParam) ? typeMapping[typeParam] : '';
  const [startedAt, setStartedAt] = useState(() => Date.now());

  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    email: '',
    role: '',
    country: '',
    platform: platformParam || '',
    platformUrls: '',
    rightsType: validatedType, // Prefilled from query param if valid
    brandName: '',
    registrationNumber: '',
    issueDescription: '',
    evidenceUrls: '',
    previousReport: '',
    followUpMethod: '',
    consent: false,
    source: sourceParam || '', // Optional source tracking
    website: '',
  });

  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitCount, setSubmitCount] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    // Required fields
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.company.trim()) newErrors.company = 'Organization is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Please enter a valid email address';
    if (!formData.platform) newErrors.platform = 'Platform selection is required';
    if (!formData.rightsType) newErrors.rightsType = 'Rights type is required';
    if (!formData.platformUrls.trim()) newErrors.platformUrls = 'Platform URL is required';
    if (!formData.issueDescription.trim()) newErrors.issueDescription = 'Issue description is required';
    if (!formData.consent) newErrors.consent = 'You must confirm the accuracy of the information';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    if (submitCount >= 3) {
      setFormState('error');
      setErrors({ general: 'Maximum submission attempts reached. Please contact us directly.' });
      return;
    }

    setFormState('submitting');
    setSubmitCount(prev => prev + 1);
    setStatusMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          startedAt,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        if (result?.errors && typeof result.errors === 'object') {
          setErrors(result.errors as Record<string, string>);
        }
        throw new Error(result?.message || 'Contact form submission failed');
      }

      if (result?.ok) {
        setFormState('success');
        setStatusMessage(
          result?.message ||
            'Your case has been submitted successfully. We will review and follow up within 1-2 business days.'
        );
        // Reset form
        setFormData({
          fullName: '',
          company: '',
          email: '',
          role: '',
          country: '',
          platform: '',
          platformUrls: '',
          rightsType: '',
          brandName: '',
          registrationNumber: '',
          issueDescription: '',
          evidenceUrls: '',
          previousReport: '',
          followUpMethod: '',
          consent: false,
          source: '',
          website: '',
        });
        setStartedAt(Date.now());
        setErrors({});
      } else {
        throw new Error(result?.message || 'Email service returned an error');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setFormState('error');
      setStatusMessage(
        error instanceof Error
          ? error.message
          : 'There was an error submitting your case. Please try again or contact us directly at info@shieldifyip.com'
      );
      setErrors({
        general:
          error instanceof Error
            ? error.message
            : 'There was an error submitting your case. Please try again or contact us directly at info@shieldifyip.com'
      });
    }
  };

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
              <MotionStagger className="space-y-8" delayChildren={0.08} inView={false} staggerChildren={0.08}>
                <MotionItem as="div">
                  <p className="text-xs uppercase tracking-widest text-cyan-200/70 mb-4">Case submission</p>
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight">
                    Submit a Brand Protection Case with Confidence
                  </h1>
                </MotionItem>
                <MotionItem as="div">
                  <p className="text-hero-sub text-xl md:text-2xl text-cyan-100">
                    Provide the core details of the issue, platform, and rights involved. Shieldify IP will review the submission and help determine the most appropriate enforcement path.
                  </p>
                </MotionItem>
                <MotionItem as="div">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-4">
                  <Button size="lg" className="shadow-2xl text-base" onClick={() => document.getElementById('case-form')?.scrollIntoView({ behavior: 'smooth' })}>
                    Start Your Submission
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                  <Link href="/#contact" passHref>
                    <Button variant="secondary" size="lg" className="text-white border-white/50 bg-white/10 hover:bg-white/20 text-base">
                      Talk to an Expert
                    </Button>
                  </Link>
                  </div>
                </MotionItem>
              </MotionStagger>
              <div className="lg:pt-8">
                <FloatingPanel className="surface-panel-dark surface-panel-hover rounded-[1.65rem] p-7">
                  <h3 className="text-sm font-semibold text-white mb-4">Structured intake process</h3>
                  <ul className="space-y-3">
                    {intakeItems.map((item) => (
                      <li key={item.text} className="flex items-center gap-3">
                        <item.icon className="w-4 h-4 text-cyan-300 flex-shrink-0" />
                        <span className="text-sm text-cyan-100">{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </FloatingPanel>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* WHY THIS PAGE EXISTS */}
        <MotionSection className="py-32 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center space-y-6 mb-14">
              <p className="text-xs uppercase tracking-wider text-indigo-600 font-semibold">Structured compliance intake</p>
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">What This Intake Is Designed For</h2>
              <p className="section-copy mx-auto text-lg text-slate-700">
                A workflow built for trademark, copyright, impersonation, counterfeit, and online brand abuse matters that require platform-aware documentation, evidence governance, and escalation readiness.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {qualificationBlocks.map((item, index) => {
                const isPrimary = item.variant === 'dark';

                return (
                  <div
                    key={item.title}
                    className={
                      isPrimary
                        ? 'surface-panel-dark surface-panel-hover rounded-[1.5rem] border border-indigo-800/70 p-6 text-white'
                        : 'surface-panel-muted surface-panel-hover rounded-[1.5rem] p-6'
                    }
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <span
                        className={
                          isPrimary
                            ? 'inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/12 text-sm font-semibold text-white'
                            : 'inline-flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(79,70,229,0.22)]'
                        }
                      >
                        {index + 1}
                      </span>
                      {item.eyebrow ? (
                        <span className="text-xs uppercase tracking-widest text-cyan-200">
                          {item.eyebrow}
                        </span>
                      ) : null}
                    </div>
                    <h3
                      className={
                        isPrimary
                          ? 'text-xl font-semibold text-white'
                          : 'text-base font-semibold text-slate-900'
                      }
                    >
                      {item.title}
                    </h3>
                    <p
                      className={
                        isPrimary
                          ? 'mt-2 text-sm leading-relaxed text-indigo-100'
                          : 'mt-2 text-sm leading-relaxed text-slate-600'
                      }
                    >
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </MotionSection>

        {/* BEFORE YOU SUBMIT */}
        <MotionSection className="py-28 bg-slate-50">
          <div className="max-w-5xl mx-auto px-6">
            <div className="surface-panel rounded-[1.75rem] p-8">
              <div className="flex flex-col md:flex-row md:items-start md:gap-8">
                <div className="flex-shrink-0">
                  <AlertTriangle className="w-8 h-8 text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-3xl font-extrabold text-slate-900">Before You Submit</h2>
                  <p className="section-copy section-copy-tight mt-2 text-base text-slate-700">
                    Submit with confidence by supplying high-quality case inputs. This reduces triage turnaround and accelerates enforcement workflows.
                  </p>
                </div>
              </div>

              <div className="mt-8 grid md:grid-cols-2 gap-5">
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-slate-900">Key evidence guidance</p>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-600 mt-1" /> Direct platform or content URL(s)</li>
                    <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-600 mt-1" /> Clear screenshots or platform capture data</li>
                    <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-600 mt-1" /> Registration or ownership reference where available</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-slate-900">Operational readiness</p>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-600 mt-1" /> Prior complaint IDs (if applicable)</li>
                    <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-600 mt-1" /> Clear risk summary and expected outcome</li>
                    <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-600 mt-1" /> Authorization confirmation for agency submissions</li>
                  </ul>
                </div>
              </div>

              <p className="text-sm text-slate-600 mt-6 pt-4 border-t border-slate-200">
                All submissions are reviewed before filing to confirm evidence quality, rights framing, and platform suitability. Shieldify IP provides guided follow-up and platform-specific pathing to maximize removal velocity.
              </p>
            </div>
          </div>
        </MotionSection>

        {/* MAIN CASE SUBMISSION FORM */}
        <MotionSection id="case-form" className="py-36 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center space-y-4 mb-10">
              <p className="text-xs uppercase tracking-wider text-indigo-600 font-semibold">Intake workflow</p>
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">Case Submission</h2>
              <p className="section-copy section-copy-tight mx-auto text-base text-slate-700">
                Tell us what happened, where it appears, and what rights are involved. Our team validates narrative, evidence, and platform fit, then routes to enforcement workflows.
              </p>
              <p className="text-sm text-slate-500">Estimated completion: 5-7 minutes. Required fields are marked with *</p>
            </div>

            <MotionItem className="mx-auto mb-8 max-w-3xl">
              <div className="surface-panel-muted rounded-[1.45rem] px-5 py-4 md:px-6 md:py-5">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="space-y-1.5">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-indigo-600">Professional intake standard</p>
                    <p className="section-copy section-copy-tight text-sm text-slate-700">
                      Built for rights holders, legal and compliance teams, and authorized representatives. Each submission is reviewed for evidence quality, rights framing, and platform suitability before routing.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2.5 md:max-w-[17rem] md:justify-end">
                    {trustSignals.map((item) => (
                      <span
                        key={item.label}
                        className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-2 text-[0.72rem] font-medium tracking-[0.01em] text-slate-700"
                      >
                        <item.icon className="h-3.5 w-3.5 text-indigo-600" />
                        {item.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </MotionItem>

            <div className="flex justify-center mb-8">
              <div className="inline-flex rounded-full border border-slate-200/80 bg-white p-1.5 shadow-[0_10px_24px_rgba(15,23,42,0.05)]">
                {['1. Overview', '2. Routing', '3. Case Frame'].map((item, index) => (
                  <span key={item} className={"px-4 py-2 text-xs font-medium " + (index === 0 ? 'bg-slate-900 text-white rounded-lg' : 'text-slate-600')}>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div
                aria-hidden="true"
                className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
              >
                <Label htmlFor="website">Leave this field empty</Label>
                <Input
                  autoComplete="off"
                  id="website"
                  name="website"
                  onChange={handleInputChange}
                  tabIndex={-1}
                  value={formData.website}
                />
              </div>
              <div className="surface-panel rounded-[1.75rem] p-8 md:p-10">
                <h3 className="text-xl font-semibold text-slate-900 mb-5">1. Case Overview</h3>
                <p className="text-sm text-slate-600 mb-6">Provide primary contact and organizational details so we can align intake ownership with your brand protection team.</p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="fullName">Primary contact full name <span className="text-indigo-600">*</span></Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className={errors.fullName ? 'border-red-500' : ''}
                      required
                    />
                    {errors.fullName && <p className="text-red-600 text-sm mt-1">{errors.fullName}</p>}
                  </div>
                  <div>
                    <Label htmlFor="company">Organization / Rights holder <span className="text-indigo-600">*</span></Label>
                    <Input
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className={errors.company ? 'border-red-500' : ''}
                      required
                    />
                    {errors.company && <p className="text-red-600 text-sm mt-1">{errors.company}</p>}
                  </div>
                  <div>
                    <Label htmlFor="email">Corporate email address <span className="text-indigo-600">*</span></Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={errors.email ? 'border-red-500' : ''}
                      required
                    />
                    {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <Label htmlFor="role">Function / team role</Label>
                    <Input id="role" name="role" value={formData.role} onChange={handleInputChange} placeholder="e.g. Brand Protection Manager" />
                  </div>
                  <div>
                    <Label htmlFor="country">Country / Region</Label>
                    <Input id="country" name="country" value={formData.country} onChange={handleInputChange} placeholder="e.g. United States" />
                  </div>
                  <div>
                    <Label htmlFor="followUpMethod">Preferred follow-up method</Label>
                    <select id="followUpMethod" name="followUpMethod" value={formData.followUpMethod} onChange={handleInputChange} className="flex h-12 w-full rounded-xl border border-slate-300/80 bg-white px-4 text-sm text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-[border-color,box-shadow,background-color] duration-200 focus-visible:border-sky-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/10">
                      <option value="">Select Method</option>
                      <option value="Email">Email</option>
                      <option value="Phone">Phone</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="surface-panel rounded-[1.75rem] p-8 md:p-10">
                <h3 className="text-xl font-semibold text-slate-900 mb-5">2. Rights & platform routing</h3>
                <p className="text-sm text-slate-600 mb-6">Capture platform data and rights category so we can match each item to operational workflows and escalation paths.</p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="platform">Platform <span className="text-indigo-600">*</span></Label>
                    <select id="platform" name="platform" value={formData.platform} onChange={handleInputChange} className="flex h-12 w-full rounded-xl border border-slate-300/80 bg-white px-4 text-sm text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-[border-color,box-shadow,background-color] duration-200 focus-visible:border-sky-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/10" required>
                      <option value="">Select Platform</option>
                      <option value="Facebook">Facebook</option>
                      <option value="Instagram">Instagram</option>
                      <option value="TikTok">TikTok</option>
                      <option value="YouTube">YouTube</option>
                      <option value="Threads">Threads</option>
                      <option value="Marketplace">Marketplace</option>
                      <option value="Website">Website</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="rightsType">Type of rights <span className="text-indigo-600">*</span></Label>
                    <select id="rightsType" name="rightsType" value={formData.rightsType} onChange={handleInputChange} className="flex h-12 w-full rounded-xl border border-slate-300/80 bg-white px-4 text-sm text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-[border-color,box-shadow,background-color] duration-200 focus-visible:border-sky-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/10" required>
                      <option value="">Select Type</option>
                      <option value="Trademark">Trademark</option>
                      <option value="Copyright">Copyright</option>
                      <option value="Counterfeit">Counterfeit</option>
                      <option value="Impersonation">Impersonation</option>
                      <option value="Brand Abuse">Brand Abuse</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="platformUrls">Exact platform URL(s) <span className="text-indigo-600">*</span></Label>
                    <Input id="platformUrls" name="platformUrls" placeholder="https://..." value={formData.platformUrls} onChange={handleInputChange} required />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="evidenceUrls">Evidence URL(s) (one per line)</Label>
                    <textarea id="evidenceUrls" name="evidenceUrls" value={formData.evidenceUrls} onChange={handleInputChange} rows={3} className="flex min-h-[92px] w-full rounded-xl border border-slate-300/80 bg-white px-4 py-3 text-sm text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-slate-400 focus-visible:border-sky-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/10" placeholder="https://..." />
                  </div>
                </div>
              </div>

              <div className="surface-panel rounded-[1.75rem] p-8 md:p-10">
                <h3 className="text-xl font-semibold text-slate-900 mb-5">3. Incident details & case frame</h3>
                <p className="text-sm text-slate-600 mb-6">Describe misuse and risk, citing counterfeit/product distortion, impersonation mechanics, and disruption to your brand or business.</p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="brandName">Brand / asset name</Label>
                    <Input id="brandName" name="brandName" value={formData.brandName} onChange={handleInputChange} />
                  </div>
                  <div>
                    <Label htmlFor="registrationNumber">Registration number / ownership reference (optional)</Label>
                    <Input id="registrationNumber" name="registrationNumber" value={formData.registrationNumber} onChange={handleInputChange} />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="issueDescription">Description of the issue <span className="text-indigo-600">*</span></Label>
                    <textarea id="issueDescription" name="issueDescription" value={formData.issueDescription} onChange={handleInputChange} rows={6} className="flex min-h-[144px] w-full rounded-xl border border-slate-300/80 bg-white px-4 py-3 text-sm text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-slate-400 focus-visible:border-sky-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/10" placeholder="Summarize what is happening, platform behavior, and your desired outcome." required />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="previousReport">Previous report/complaint ID (optional)</Label>
                    <Input id="previousReport" name="previousReport" value={formData.previousReport} onChange={handleInputChange} />
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <input type="checkbox" name="consent" checked={formData.consent} onChange={handleInputChange} className="mt-1" required />
                <p className="text-sm text-slate-700">
                  I confirm that the information provided is accurate to the best of my knowledge and that I am the rights holder or authorized to act on their behalf.
                </p>
              </div>

              <div className="surface-panel-muted rounded-[1.35rem] p-5 text-sm text-slate-600">
                <p><span className="font-semibold">Operational note:</span> Shieldify IP performs rights verification and evidence quality review before assigning a complaint stream. We may ask for additional documentation if needed for platform-specific filings.</p>
              </div>

              <div aria-atomic="true" aria-live="polite" className="space-y-2">
                <AnimatePresence mode="wait">
                  {formState === 'success' ? (
                    <motion.div
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-emerald-800"
                      exit={{ opacity: 0, y: -6 }}
                      initial={{ opacity: 0, y: 8 }}
                      key="success"
                      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {statusMessage || 'Your case has been submitted successfully. We will review and follow up within 1-2 business days.'}
                    </motion.div>
                  ) : null}

                  {formState === 'error' ? (
                    <motion.div
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-800"
                      exit={{ opacity: 0, y: -6 }}
                      initial={{ opacity: 0, y: 8 }}
                      key="error"
                      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {statusMessage || errors.general || 'There was an issue submitting your case. Please retry or contact info@shieldifyip.com.'}
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>

              <div className="mt-4">
                <Button type="submit" size="lg" className="w-full md:w-auto" disabled={formState === 'submitting'}>
                  {formState === 'submitting' ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </span>
                  ) : (
                    'Send Request'
                  )}
                </Button>
              </div>
            </form>
          </div>
        </MotionSection>

        {/* CONTACT ALTERNATIVES */}
        <MotionSection className="py-32 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-3xl font-extrabold text-slate-900">Need to Speak First?</h2>
              <p className="section-copy section-copy-tight mx-auto text-lg text-slate-700">
                If you need to clarify the issue before submitting, use the contact route that best fits your situation.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="surface-panel surface-panel-hover rounded-[1.45rem] p-7 text-center">
                <Phone className="w-8 h-8 text-indigo-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Phone Consultation</h3>
                <p className="text-slate-600 mb-4">Schedule a call to discuss your case before submitting.</p>
                <Button asChild variant="outline" size="sm"><a href="mailto:info@shieldifyip.com?subject=Consultation%20Request">Request a Call</a></Button>
              </div>
              <div className="surface-panel surface-panel-hover rounded-[1.45rem] p-7 text-center">
                <Mail className="w-8 h-8 text-indigo-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Email Inquiry</h3>
                <p className="text-slate-600 mb-4">Send us details for a structured response and guidance.</p>
                <Button asChild variant="outline" size="sm"><a href="mailto:info@shieldifyip.com">Send Email</a></Button>
              </div>
              <div className="surface-panel surface-panel-hover rounded-[1.45rem] p-7 text-center">
                <FileText className="w-8 h-8 text-indigo-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Case Assessment</h3>
                <p className="text-slate-600 mb-4">Get a preliminary review of your enforcement options.</p>
                <Button asChild variant="outline" size="sm"><Link href="#case-form">Request Assessment</Link></Button>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* TRUST / OPERATIONAL CREDIBILITY SECTION */}
        <MotionSection className="py-32 bg-slate-50">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-3xl md:text-4xl font-extrabold leading-tight text-slate-900">Structured for Serious Enforcement Work</h2>
              <p className="section-copy section-copy-tight mx-auto text-lg text-slate-700">
                Shieldify IP is designed for structured intake, clear evidence framing, and platform-specific complaint preparation across common online enforcement scenarios.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-indigo-600 mt-0.5" />
                  <span className="text-slate-700">Platform-aware case routing</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-indigo-600 mt-0.5" />
                  <span className="text-slate-700">Documentation-led review</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-indigo-600 mt-0.5" />
                  <span className="text-slate-700">Audit-ready handling</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-indigo-600 mt-0.5" />
                  <span className="text-slate-700">Support for ongoing reporting programs</span>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* FINAL CTA */}
        <MotionSection className="py-24 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold">Ready to Protect Your Brand?</h2>
            <p className="text-slate-200 mt-3 max-w-2xl mx-auto">Join hundreds of brands that trust Shieldify IP for professional, results-driven online enforcement.</p>
            <div className="mt-8 flex flex-col sm:flex-row sm:justify-center gap-4">
              <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
                Start Your Case
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Link href="/#contact" passHref>
                <Button variant="secondary" size="lg" className="text-white border-white/50 bg-white/10 hover:bg-white/20">
                  Talk to an Expert
                </Button>
              </Link>
            </div>
          </div>
        </MotionSection>
      </main>

      <Footer />
    </div>
  );
}
