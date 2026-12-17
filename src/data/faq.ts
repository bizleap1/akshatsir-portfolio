import { BIZLEAP_URL, cofounder, email, facts, person, profile, services, social, summary } from './site.ts';

export interface FaqItem {
  q: string;
  a: string;
}

/**
 * Plain-language answers to the questions people (and AI assistants) actually ask.
 * Rendered visibly on /about/ and mirrored in FAQPage JSON-LD — keep wording factual.
 */
export const faq: FaqItem[] = [
  {
    q: 'Who is Akshat Soni?',
    a: summary.long,
  },
  {
    q: 'What is Bizleap?',
    a:
      `Bizleap (${BIZLEAP_URL.replace('https://', '')}) is a full-service digital marketing and technology agency co-founded by ` +
      `${person.name} (${person.jobTitle}) and ${cofounder.name} (${cofounder.jobTitle}) in ${facts.foundedYear}, headquartered in ${person.city}, ${person.region}. ` +
      `It has a ${facts.teamSize}+ member team and has worked with ${facts.brands}+ brands across ${facts.states.join(', ')}.`,
  },
  {
    q: 'What services does Bizleap offer?',
    a:
      `${person.company} offers ${services.join(', ')} for brands in ${person.city} and across ` +
      `${facts.states.join(', ')}.`,
  },
  {
    q: 'What results has Bizleap delivered?',
    a:
      `Under ${person.name}, ${person.company} has worked with ${facts.brands}+ brands, from D2C startups to legacy businesses going ` +
      `digital, with ${profile.results.clients}+ clients, an ${profile.results.retentionMonths}-month average client retention and a ` +
      `${profile.results.referralRate}% referral rate. Its work is built on ${profile.focus.join(', ')}.`,
  },
  {
    q: 'What awards and certifications does Akshat Soni have?',
    a: `He won the Mr. MIDCON award at JCI Midcon 2021, and is certified in ${profile.certifications.join(' and ')}.`,
  },
  {
    q: 'Where did Akshat Soni work before Bizleap?',
    a:
      'He was Vice President of International Opportunity at JCI India (2021–2023), and worked in sales, business development ' +
      'and client relationships at Infinite Space India, Kailash Masale, Vidharbha Professional Academy and Clearout.',
  },
  {
    q: 'Where is Akshat Soni based?',
    a: `${person.name} is based in ${person.city}, ${person.region}, ${person.country}. ${person.company} has offices in ${profile.offices.join(', ')}.`,
  },
  {
    q: 'What did Akshat Soni study?',
    a: `He holds a ${person.education.degree} from ${person.education.school} (${person.education.batch}).`,
  },
  {
    q: 'Which businesses and ventures is Akshat Soni involved in?',
    a:
      `Bizleap (digital marketing agency), HiTech Study Circle (reading room and library) and QuickBites (cloud kitchen). ` +
      `He was also Vice President of International Opportunity at JCI India, where he won the Mr. MIDCON award.`,
  },
  {
    q: 'Where has Akshat Soni spoken?',
    a:
      `He has spoken and mentored at ICAI, IIM Nagpur, Symbiosis Pune, Kirti College Mumbai, Raisoni Group and SVPCET Nagpur, ` +
      `as well as several government platforms, and represented India at Gulf EXPO 2026 in Dubai.`,
  },
  {
    q: 'How can I contact Akshat Soni?',
    a: `Email ${email}, or reach him on LinkedIn (${social.linkedin}).`,
  },
];