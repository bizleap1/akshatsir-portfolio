import { facts } from './site.ts';

export interface TimelineItem {
  year: string;
  title: string;
  desc: string;
}

/** Career journey — from Akshat Soni's LinkedIn profile. */
export const timeline: TimelineItem[] = [
  {
    year: '2019',
    title: 'Computer Science Engineering',
    desc: 'Started a B.E. in Computer Science at G H Raisoni Institute of Engineering and Technology, Nagpur (August 2019 – May 2023).',
  },
  {
    year: '2021',
    title: 'Vice President, JCI India',
    desc: 'Vice President of International Opportunity at JCI India: 15+ charitable events, two recognised at national level, and a team of 15 people.',
  },
  {
    year: '2021',
    title: 'Mr. MIDCON Award',
    desc: 'Won the Mr. MIDCON award for exceptional performance at JCI Midcon 2021, a competition between three states.',
  },
  {
    year: '2022',
    title: 'Sales & Business Development',
    desc: 'Customer relationship manager at Infinite Space India, then business development executive at Kailash Masale — sales calls, promotions, social media and WhatsApp marketing, and deals worth lakhs of rupees.',
  },
  {
    year: '2023',
    title: 'Co-Founder & CEO, Bizleap',
    desc: 'After roles at Vidharbha Professional Academy and Clearout, took charge of Bizleap as co-founder & CEO with a vision, a laptop and the refusal to quit — building a growth partner brands could actually trust.',
  },
  {
    year: '2024',
    title: `Scaled to ${facts.teamSize}+ Specialists`,
    desc: `Grew Bizleap's ${facts.teamSize}+ member team working with D2C startups and legacy businesses going digital: 100+ clients, an 18-month average retention and a 60% referral rate.`,
  },
  {
    year: '2024',
    title: 'Keynote Speaker & Mentor',
    desc: 'Spoke and mentored at ICAI, IIM Nagpur, Symbiosis Pune, Kirti College Mumbai, Raisoni Group, SVPCET Nagpur and several government platforms.',
  },
  {
    year: '2025',
    title: '12K+ Community',
    desc: 'Built a community of 12,000+ students and young founders he mentors on marketing and entrepreneurship.',
  },
  {
    year: '2026',
    title: 'Gulf EXPO 2026, Dubai',
    desc: 'Represented India at Gulf EXPO 2026 in Dubai, UAE — proof that a self-made founder from Central India can hold his own on a global stage.',
  },
];