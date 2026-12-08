/**
 * Central navigation and CTA destination configuration.
 *
 * Only set `href` when the target section or route actually exists.
 * Items with `href: null` remain visible in the editorial layout as
 * non-navigating controls so there are zero dead links or 404 routes.
 */
export const SITE_NAVIGATION = {
  brand: {
    label: "AKSHAT SONI",
    href: "/",
    ariaLabel: "Akshat Soni — Home",
  },
  links: [
    {
      id: "about",
      label: "About",
      href: null,
    },
    {
      id: "expertise",
      label: "Expertise",
      href: null,
    },
    {
      id: "work",
      label: "Work",
      href: null,
    },
    {
      id: "insights",
      label: "Insights",
      href: null,
    },
  ],
  cta: {
    letsTalk: {
      label: "Let’s Talk",
      href: null,
    },
    exploreWork: {
      label: "Explore My Work",
      href: null,
    },
  },
};
