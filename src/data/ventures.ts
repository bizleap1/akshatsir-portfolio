import { facts } from './site.ts';

export interface Venture {
  id: number;
  title: string;
  type: string;
  desc: string;
  /**
   * Photo for the panel. To swap it, put the new file in /public and change these three lines,
   * for example: image: '/quickbites.webp', imageWidth: 1600, imageHeight: 1000.
   * Without a photo the panel is shown as clean typography.
   */
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  /** Which part of the photo stays in view when it is cropped, e.g. 'center 40%'. */
  imagePosition?: string;
  /** True for logos and graphics: they are hidden when the panel is folded, so no cropped pieces show. */
  imageIsGraphic?: boolean;
  /** True when the image already shows the name (a logotype): the heading is kept for screen readers and search, but not shown twice. */
  titleIsLogo?: boolean;
}

/** TODO: add photos for HiTech Study Circle and QuickBites (they show as typography until then). */
export const ventures: Venture[] = [
  {
    id: 1,
    title: 'Bizleap',
    type: 'Digital Marketing Agency',
    desc: `A digital marketing and media company with offices in Nagpur, Mumbai and Pune: SEO, social media, content strategy and data-driven solutions from a team of ${facts.teamSize}+. 100+ clients, 18-month average retention, 60% referral rate.`,
    image: '/bizleap-office.webp',
    imageWidth: 1400,
    imageHeight: 1395,
    imagePosition: 'center 30%',
  },
  {
    id: 2,
    title: 'HiTech Study Circle',
    type: 'Reading Room & Library',
    desc: 'A focused study space and library for students preparing for their exams.',
  },
  {
    id: 3,
    title: 'QuickBites',
    type: 'Cloud Kitchen',
    desc: 'A fast-food cloud kitchen brand.',
  },
  {
    id: 4,
    title: 'JCI India',
    type: 'Leadership · 2021–2023',
    desc: 'Vice President of International Opportunity: 15+ charitable events, two recognised at national level, a team of 15, and the Mr. MIDCON award.',
  },
];