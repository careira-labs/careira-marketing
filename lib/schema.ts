// Shared schema.org JSON-LD definitions. One source of truth: pages import
// from here so the Organization/SoftwareApplication story never forks.

const SITE = 'https://www.careira.com';

export const ORGANIZATION = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE}/#organization`,
  name: 'Careira',
  legalName: 'Careira Ltd',
  url: SITE,
  logo: `${SITE}/assets/LOGO-Careira-bitone.png`,
  email: 'info@careira.com',
  description:
    'Careira is a UK-based career intelligence company. It builds structured, explained job matching and employability tools for universities, careers services, recruiters, employers and jobseekers.',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'GB',
  },
};

export const SOFTWARE_APPLICATION = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': `${SITE}/#software`,
  name: 'Careira',
  url: SITE,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description:
    'A career intelligence platform that matches people to roles based on their whole background, not keywords. Every match is scored across explicit dimensions and explained, so jobseekers, careers services, recruiters and employers can see the reasoning behind every recommendation.',
  featureList: [
    'Structured career profiles built from CVs, skills, education and preferences',
    'Explained job matching with written reasoning, strengths, gaps and preference conflicts',
    'Careers-service workspace: cohort onboarding, shared caseloads, targeted opportunities and outcome tracking',
    'Career path exploration for students and early-career candidates',
    'Role-tailored CV generation grounded in real experience',
    'Ranked, explained longlists and shortlists for recruiters and in-house talent teams',
    'Rematching of known candidates and past applicants against new roles',
    'API integration for partner systems',
  ],
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'GBP',
    description: 'Free tier for jobseekers; organisational plans for universities, recruiters and employers.',
  },
  publisher: { '@id': `${SITE}/#organization` },
};

/** Audience-specific Service schema for the segment landing pages. */
export function serviceSchema(opts: {
  path: string;
  name: string;
  description: string;
  audienceType: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE}${opts.path}#service`,
    name: opts.name,
    url: `${SITE}${opts.path}`,
    description: opts.description,
    serviceType: 'Job matching and career intelligence',
    provider: { '@id': `${SITE}/#organization` },
    audience: {
      '@type': 'Audience',
      audienceType: opts.audienceType,
    },
  };
}
