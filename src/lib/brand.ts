// Single source of truth for the creator identity and the bynoor.io ecosystem.
// Mirrors https://bynoor.io and https://bynoor.io/llms.txt so Nebula merges
// into the same entity graph (same @id for the Person node).

export const SITE_URL = 'https://nebula.bynoor.io';
export const SITE_NAME = 'Nebula';
export const PERSON_ID = 'https://bynoor.io/#person';

export const PERSON = {
  name: 'Mohammad Noor Abu Khlaif',
  arabicName: 'محمد نور أبو خليف',
  alternateNames: [
    'محمد نور أبو خليف',
    'Mohammad Noor AbuKhleif',
    'Noor Abu Khlaif',
    '@bynoor.io',
    'bynoor.io',
  ],
  shortRole: 'SDE III at Expedia Group (ex-Amazon), AI Champion & Bilingual Tech Speaker',
  jobTitle: 'Software Development Engineer III | Tech Speaker & Workshop Trainer',
  location: 'Amman, Jordan',
  email: 'hi@bynoor.io',
  image: 'https://bynoor.io/profile-pic.webp',
  url: 'https://bynoor.io/',
  speakingUrl: 'https://bynoor.io/speaking/',
  connectUrl: 'https://bynoor.io/connect/',
  calUrl: 'https://cal.com/mohammad-noor',
  slidesUrl: 'https://present.bynoor.io/',
  auraUrl: 'https://aura.bynoor.io/',
  interviewKitUrl: 'https://bynoor.io/technical-interview-preparation-kit/',
  llmsUrl: 'https://bynoor.io/llms.txt',
  llmsFullUrl: 'https://bynoor.io/llms-full.txt',
  linkedin: 'https://www.linkedin.com/in/mohnoor94',
  instagram: 'https://www.instagram.com/bynoor.io',
  youtube: 'https://www.youtube.com/c/CodeWithNoor',
  github: 'https://github.com/mohnoor94',
  x: 'https://x.com/mohnoor94',
  stackoverflow: 'https://stackoverflow.com/users/2847543/mohammad-noor',
  sameAs: [
    'https://www.linkedin.com/in/mohnoor94',
    'https://www.instagram.com/bynoor.io',
    'https://present.bynoor.io',
    'https://www.youtube.com/c/CodeWithNoor',
    'https://github.com/mohnoor94',
    'https://x.com/mohnoor94',
    'https://stackoverflow.com/users/2847543/mohammad-noor',
  ],
  knowsAbout: [
    'AI-Augmented Software Engineering',
    'AI Agents and Model Context Protocol (MCP)',
    'Platform Engineering and SDK Platforms',
    'Tech Careers and Technical Interviews',
    'Modern Java and Kotlin',
    'Startup Case Studies and Playbooks',
  ],
};

export interface EcosystemLink {
  label: string;
  labelAr: string;
  shortDesc: string;
  url: string;
  campaign: string;
  icon: string;
}

export const ECOSYSTEM_LINKS: EcosystemLink[] = [
  {
    label: 'bynoor.io',
    labelAr: 'الموقع الشخصي',
    shortDesc: 'Personal hub: engineering profile, career guides and projects.',
    url: 'https://bynoor.io/',
    campaign: 'hub',
    icon: '🏠',
  },
  {
    label: 'Speaking & Workshops',
    labelAr: 'المحاضرات وورش العمل',
    shortDesc: 'English and Arabic keynotes, university talks and hands-on AI workshops.',
    url: 'https://bynoor.io/speaking/',
    campaign: 'speaking',
    icon: '🎤',
  },
  {
    label: 'present.bynoor.io',
    labelAr: 'العروض التقديمية',
    shortDesc: 'Interactive slide decks on AI engineering and tech careers.',
    url: 'https://present.bynoor.io/',
    campaign: 'slides',
    icon: '📽',
  },
  {
    label: 'aura.bynoor.io',
    labelAr: 'أورا',
    shortDesc: 'AI financial intelligence: scoring finance calls and conviction signals.',
    url: 'https://aura.bynoor.io/',
    campaign: 'aura',
    icon: '✦',
  },
  {
    label: 'Interview Prep Kit',
    labelAr: 'حقيبة مقابلات البرمجة',
    shortDesc: 'A free roadmap for technical interviews at top tech companies.',
    url: 'https://bynoor.io/technical-interview-preparation-kit/',
    campaign: 'interview-kit',
    icon: '🧠',
  },
  {
    label: 'Code with Noor',
    labelAr: 'كود مع نور',
    shortDesc: 'Arabic programming YouTube channel with 18.7K+ subscribers.',
    url: 'https://www.youtube.com/c/CodeWithNoor',
    campaign: 'youtube',
    icon: '▶️',
  },
];

export interface SocialLink {
  label: string;
  url: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'LinkedIn', url: PERSON.linkedin },
  { label: '@bynoor.io', url: PERSON.instagram },
  { label: 'YouTube', url: PERSON.youtube },
  { label: 'GitHub', url: PERSON.github },
  { label: 'X', url: PERSON.x },
  { label: 'Email', url: `mailto:${PERSON.email}` },
];

export function withUtm(
  baseUrl: string,
  medium: string,
  campaign: string,
  content?: string
): string {
  if (baseUrl.startsWith('mailto:')) return baseUrl;
  try {
    const u = new URL(baseUrl);
    u.searchParams.set('utm_source', 'nebula');
    u.searchParams.set('utm_medium', medium);
    u.searchParams.set('utm_campaign', campaign);
    if (content) u.searchParams.set('utm_content', content);
    return u.toString();
  } catch {
    return baseUrl;
  }
}

export function buildPersonSchema() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: PERSON.name,
    alternateName: PERSON.alternateNames,
    url: PERSON.url,
    image: PERSON.image,
    jobTitle: PERSON.jobTitle,
    sameAs: PERSON.sameAs,
    knowsAbout: PERSON.knowsAbout,
    knowsLanguage: ['en', 'ar'],
    homeLocation: { '@type': 'City', name: PERSON.location },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'Speaking, University Talks & Workshop Inquiries',
        email: PERSON.email,
        url: PERSON.speakingUrl,
        availableLanguage: ['en', 'ar'],
      },
    ],
  };
}

export function buildWebsiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: 'Nebula | Real Startup Sparks & Playbooks',
    description:
      'Bilingual (English and Arabic) library of evidence-backed startup teardowns, numbers and failure playbooks.',
    inLanguage: ['en', 'ar'],
    author: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
  };
}

export function buildCopyAttribution(slug: string): string {
  return `\n\nRead full teardown: ${SITE_URL}/idea/${slug}/\nCurated by Mohammad Noor (@bynoor.io) · ${PERSON.speakingUrl}`;
}

// Machine-readable endpoints avoid em dashes: swap spaced dashes for commas.
export function noDash(s: string): string {
  return (s || '').replace(/\s*\u2014\s*/g, ', ');
}
