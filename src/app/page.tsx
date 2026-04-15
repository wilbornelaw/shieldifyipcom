import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { PlatformCoverage } from '@/components/PlatformCoverage';
import { ProductProofSection } from '@/components/ProductProofSection';
import { FeaturedResourcesSection } from '@/components/FeaturedResourcesSection';
import { ServicesSection } from '@/components/ServicesSection';
import { WorkflowSection } from '@/components/WorkflowSection';
import { WhyShieldifySection } from '@/components/WhyShieldifySection';
import { ProofSection } from '@/components/ProofSection';
import { WhoWeSupportSection } from '@/components/WhoWeSupportSection';
import { TrustSection } from '@/components/TrustSection';
import { CTASection } from '@/components/CTASection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { siteConfig } from '@/lib/site';
import { StructuredData } from '@/components/StructuredData';
import type { ContentPost } from '@/lib/content-types';
import type { HomepagePartnerLogo } from '@/lib/partner-types';
import { getHomepageFeaturedContentPosts } from '@/lib/content-store';
import { getPublicPartners } from '@/lib/partner-store';
import {
  createStructuredDataGraph,
  getOrganizationJsonLd,
  getWebsiteJsonLd,
} from '@/lib/structured-data';

export const metadata: Metadata = {
  title: `${siteConfig.name} | Brand Protection & IP Enforcement`,
  description: `${siteConfig.name} helps rights holders protect trademarks, copyrights, and brand assets across social platforms, marketplaces, and websites.`,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `${siteConfig.name} | Global Brand Protection`,
    description: 'Platform-aware intellectual property enforcement for trademarks, copyrights, counterfeit and impersonation violations.',
    siteName: siteConfig.name,
    type: 'website',
    url: '/',
  },
};

export default async function Home() {
  const structuredData = createStructuredDataGraph(
    getWebsiteJsonLd(),
    getOrganizationJsonLd()
  );
  let partners: HomepagePartnerLogo[] = [];
  let featuredResources: ContentPost[] = [];

  try {
    partners = await getPublicPartners();
  } catch {}

  try {
    featuredResources = await getHomepageFeaturedContentPosts(3);
  } catch {}

  return (
    <div className="min-h-screen bg-white">
      <StructuredData data={structuredData} />
      <Navbar />
      <HeroSection partners={partners} />
      <PlatformCoverage />
      <ProductProofSection />
      <ServicesSection />
      <WorkflowSection />
      <WhyShieldifySection />
      <ProofSection />
      <WhoWeSupportSection />
      <TrustSection />
      <FeaturedResourcesSection posts={featuredResources} />
      <CTASection />
      <ContactSection />
      <Footer />
    </div>
  );
}
