/**
 * Central navigation and CTA destination configuration.
 *
 * Section links always start with "/#" so they work from every page
 * (on /about/ a bare "#work" would point to /about/#work, which doesn't exist).
 */
export const SITE_NAVIGATION = {
  brand: {
    label: "AKSHAT SONI",
    href: "/",
    ariaLabel: "Akshat Soni — Home",
  },
  links: [
    { id: "about", label: "About", href: "/about/" },
    { id: "expertise", label: "Expertise", href: "/#expertise" },
    { id: "work", label: "Work", href: "/case-studies/" },
    { id: "speaking", label: "Speaking", href: "/speaking/" },
  ],
  cta: {
    letsTalk: {
      label: "Let’s Talk",
      href: "/#contact",
    },
    exploreWork: {
      label: "Explore My Work",
      href: "/case-studies/",
    },
  },
};