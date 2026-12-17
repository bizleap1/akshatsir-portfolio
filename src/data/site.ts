/**
 * Single source of truth for every fact that appears on the site AND in the
 * SEO layer (meta tags, JSON-LD, llms.txt-style summaries, FAQ).
 *
 * Change a number here once and it updates the hero, About section, About page,
 * structured data and share cards together. (Report item: "pick one set of
 * numbers and use it everywhere".)
 */

/** Canonical origin. akshatsoni.in and akshatsoni.com are taken by other people — set this to the domain you buy. */
export const SITE_URL = 'https://theakshatsoni.com';
export const BIZLEAP_URL = 'https://bizleap.in';

export const person = {
  name: 'Akshat Soni',
  givenName: 'Akshat',
  familyName: 'Soni',
  jobTitle: 'Co-Founder & CEO',
  /** for use mid-sentence */
  jobTitleInline: 'co-founder & CEO',
  company: 'Bizleap',
  city: 'Nagpur',
  region: 'Maharashtra',
  country: 'India',
  countryCode: 'IN',
  /** one-line definition used in meta descriptions and structured data */
  tagline: 'Co-Founder & CEO of Bizleap, a digital marketing and technology agency in Nagpur',
  education: {
    school: 'G H Raisoni Institute of Engineering and Technology, Nagpur',
    degree: 'B.E. in Computer Science',
    batch: '2019–2023',
  },
};

/** The other Bizleap co-founder. Used in structured data and the FAQ so the founding story is stated accurately. */
export const cofounder = {
  name: 'Kaushal Banginwar',
  jobTitle: 'Co-Founder & CTO',
  url: 'https://kaushalbanginwar.in/',
} as const;

export const email = 'akshat12soni@gmail.com';
export const phone = '+91 93071 98119';
export const phoneHref = 'tel:+919307198119';
/** WhatsApp number for click-to-chat links (country code, no plus or spaces). */
export const whatsappNumber = '919307198119';

export const social = {
  linkedin: 'https://www.linkedin.com/in/theakshatsoni/',
  /** TODO: add Akshat sir's Instagram profile URL (leave '' to hide it everywhere) */
  instagram: '',
  bizleap: BIZLEAP_URL + '/',
  /** Bizleap's own LinkedIn company page (used as the organisation's sameAs, not the person's). */
  bizleapLinkedin: 'https://www.linkedin.com/company/bizleapinc',
} as const;

/** Profiles that are the same person — used for JSON-LD `sameAs` and `rel="me"` links. */
export const sameAs = [social.linkedin, social.instagram, social.bizleap].filter(Boolean);

export const facts = {
  foundedYear: 2020,
  /** Years since Bizleap was founded (2020). Update every January. */
  yearsExperience: 6,
  teamSize: 35,
  brands: 350,
  /** institutions named on his LinkedIn: ICAI, IIM Nagpur, Symbiosis Pune, Kirti College, Raisoni Group, SVPCET */
  institutionsSpoken: 6,
  /** size of the founder/student community he mentors (LinkedIn headline: "12k community") */
  community: 12000,
  states: ['Maharashtra', 'Gujarat', 'Delhi', 'Karnataka', 'West Bengal'],
} as const;

/** What Bizleap offers — taken from the site's own copy (hero text + case studies). */
export const services = [
  'digital marketing',
  'social media marketing',
  'SEO and content marketing',
  'video marketing',
  'LinkedIn and B2B marketing',
  'web design and development',
  'e-commerce stores',
  'SaaS and digital products',
  'AI-integrated marketing',
];

export const knowsAbout = [
  'Brand management',
  'Search engine optimization',
  'Social media marketing',
  'Content strategy',
  'Data-driven marketing',
  'Digital marketing',
  'Sales and business development',
  'Entrepreneurship',
  'Public speaking',
];

/** Details from Akshat Soni's LinkedIn profile. */
export const profile = {
  /** Bizleap results as stated on his LinkedIn */
  results: { clients: 100, retentionMonths: 18, referralRate: 60 },
  offices: ['Nagpur', 'Mumbai', 'Pune'],
  /** what Bizleap's work is built on, in his words */
  focus: ['SEO', 'Social Media Marketing', 'Content Strategy', 'Data-Driven Solutions'],
  topSkills: ['Brand Management', 'Search Engine Optimization (SEO)', 'Social Media Marketing'],
  languages: ['English (Professional Working)'],
  certifications: ['LinkedIn Certified Marketing Insider', 'Fundamentals of Digital Marketing'],
  awards: ['Mr. MIDCON — JCI Midcon 2021'],
  /** first-person lines from his LinkedIn summary */
  quote: 'Success isn’t inherited — it’s built through persistence, continuous learning, and the courage to start from scratch.',
  why:
    'I’ve lived every part of that, and it’s why I care about helping other founders build brands that last, not just brands that get noticed.',
} as const;

/** Short factual summary reused across the site, meta description and llms.txt. */
export const summary = {
  short:
    `Akshat Soni is the co-founder & CEO of Bizleap, a digital marketing and technology agency in Nagpur. ` +
    `Case studies, speaking and ventures.`,
  long:
    `Akshat Soni is an entrepreneur from Nagpur, Maharashtra, India, and the co-founder & CEO of Bizleap, ` +
    `a digital marketing and media company he co-founded with ${cofounder.name}, with offices in Nagpur, Mumbai and Pune. ` +
    `He helps brands turn attention into actual growth — not just impressions, but leads, revenue and retention — with a team ` +
    `of ${facts.teamSize}+ specialists working with ${facts.brands}+ brands, from D2C startups to legacy businesses going digital: ` +
    `100+ clients, an 18-month average retention and a 60% referral rate. A computer science engineer, he has spoken at ICAI, ` +
    `IIM Nagpur, Symbiosis Pune and several government platforms, represented India at Gulf EXPO 2026 in Dubai, and mentors ` +
    `a community of 12,000+ young entrepreneurs.`,
};

/** Sections / pages of the site (also drives the sitemap). */
export const paths = {
  home: '/',
  about: '/about/',
  speaking: '/speaking/',
  ventures: '/ventures/',
  caseStudies: '/case-studies/',
} as const;

export const absoluteUrl = (path: string) => SITE_URL + (path.startsWith('/') ? path : '/' + path);

/** Public asset paths (files live in /public). */
export const images = {
  og: '/og-image.jpg',
  ogWidth: 1200,
  ogHeight: 630,
  portrait: '/akshat-soni.jpg',
  portraitWidth: 718,
  portraitHeight: 1080,
};