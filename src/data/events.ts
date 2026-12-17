export interface SpeakingEvent {
  id: number;
  title: string;
  role: string;
  topic: string;
  desc: string;
}

/** Institutions from Akshat Soni's LinkedIn profile. TODO: replace topics with the real talk titles when available. */
export const events: SpeakingEvent[] = [
  {
    id: 1,
    title: 'ICAI',
    role: 'Keynote Speaker',
    topic: 'Digital Marketing for Growing Businesses',
    desc: 'Spoke to chartered accountants and professionals about using digital marketing to grow a business.',
  },
  {
    id: 2,
    title: 'IIM Nagpur',
    role: 'Guest Speaker',
    topic: 'Building a Business from Zero',
    desc: 'Shared what it actually takes to build a company from zero, from a laptop and a coworking desk to a full agency.',
  },
  {
    id: 3,
    title: 'Symbiosis Pune',
    role: 'Guest Speaker',
    topic: 'Entrepreneurship & Marketing',
    desc: 'Mentored students on entrepreneurship, sales and turning attention into real growth.',
  },
  {
    id: 4,
    title: 'Kirti College, Mumbai',
    role: 'Guest Speaker',
    topic: 'Digital Marketing & Career Growth',
    desc: 'Spoke to students about digital marketing careers and building a personal brand.',
  },
  {
    id: 5,
    title: 'Raisoni Group & SVPCET Nagpur',
    role: 'Speaker & Mentor',
    topic: 'Youth Entrepreneurship',
    desc: 'Shared his entrepreneurial journey with engineering students in Nagpur.',
  },
];

/** TODO: replace with a real on-stage photo of Akshat sir when available. */
export const speakingPhoto = {
  src: '/akshat-soni-speaking.webp',
  width: 718,
  height: 1080,
  alt: 'Akshat Soni, Co-Founder & CEO of Bizleap, in a black blazer and turtleneck',
};
