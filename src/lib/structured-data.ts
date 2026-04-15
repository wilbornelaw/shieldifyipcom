import { siteConfig } from '@/lib/site';

type SchemaNode = Record<string, unknown>;

const websiteId = `${siteConfig.url}/#website`;
const organizationId = `${siteConfig.url}/#organization`;

const serviceDefinitions = [
  {
    description:
      'Platform-aware enforcement support for unauthorized use of trademarks, logos, trade dress, and confusingly similar brand identifiers across social platforms, marketplaces, and websites.',
    name: 'Trademark Enforcement',
    path: '/services/trademark',
  },
  {
    description:
      'Operational copyright enforcement support for protected imagery, video, written materials, and other creative works used without authorization across digital channels.',
    name: 'Copyright Enforcement',
    path: '/services/copyright',
  },
  {
    description:
      'Structured counterfeit listing review, evidence preparation, and takedown support for fake products and unauthorized marketplace sellers.',
    name: 'Counterfeit Listing Removal',
    path: '/services/counterfeit',
  },
  {
    description:
      'Coordinated action against fake profiles, cloned brand pages, scam identities, and deceptive accounts impersonating brands, teams, or executives.',
    name: 'Impersonation and Fake Account Removal',
    path: '/services/impersonation',
  },
  {
    description:
      'Brand abuse response for misleading use of logos, brand assets, campaigns, and identifying materials in abusive, deceptive, or unauthorized contexts.',
    name: 'Brand Abuse and Unauthorized Asset Use',
    path: '/services/brand-abuse',
  },
] as const;

export function createStructuredDataGraph(...nodes: SchemaNode[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
}

export function getWebsiteJsonLd(): SchemaNode {
  return {
    '@id': websiteId,
    '@type': 'WebSite',
    alternateName: ['Shieldify', 'shieldifyip.com'],
    description: siteConfig.description,
    name: siteConfig.name,
    publisher: {
      '@id': organizationId,
    },
    url: `${siteConfig.url}/`,
  };
}

export function getOrganizationJsonLd(): SchemaNode {
  return {
    '@id': organizationId,
    '@type': 'Organization',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        availableLanguage: ['en'],
        contactType: 'customer support',
        email: siteConfig.email,
        url: `${siteConfig.url}/contact`,
      },
    ],
    description: siteConfig.description,
    email: siteConfig.email,
    knowsAbout: [
      'Online brand protection',
      'Trademark enforcement',
      'Copyright enforcement',
      'Counterfeit listing removal',
      'Impersonation removal',
      'Digital platform compliance',
    ],
    logo: `${siteConfig.url}${siteConfig.logoPath}`,
    name: siteConfig.name,
    url: siteConfig.url,
  };
}

export function getServiceJsonLd(): SchemaNode[] {
  return serviceDefinitions.map((service) => ({
    '@id': `${siteConfig.url}${service.path}#service`,
    '@type': 'Service',
    areaServed: 'Worldwide',
    audience: {
      '@type': 'Audience',
      audienceType:
        'Rights holders, legal teams, compliance teams, brand protection teams, and authorized representatives',
    },
    availableChannel: {
      '@type': 'ServiceChannel',
      availableLanguage: ['en'],
      serviceUrl: `${siteConfig.url}${service.path}`,
    },
    description: service.description,
    name: service.name,
    provider: {
      '@id': organizationId,
    },
    serviceType: service.name,
    url: `${siteConfig.url}${service.path}`,
  }));
}
