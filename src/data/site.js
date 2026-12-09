/**
 * Single source of truth for every fact on the site AND in the SEO layer
 * (metadata, JSON-LD, sitemap, llms.txt). Change a value once here and it
 * updates everywhere.
 */

/** Canonical origin — change this to the real domain before going live. */
export const SITE_URL = "https://akshatsoni.in";
export const BIZLEAP_URL = "https://bizleap.in";

export const person = {
    name: "Akshat Soni",
    givenName: "Akshat",
    familyName: "Soni",
    jobTitle: "Co-Founder & CEO",
    company: "Bizleap",
    city: "Nagpur",
    region: "Maharashtra",
    country: "India",
    countryCode: "IN",
    education: {
        school: "G H Raisoni Institute of Engineering and Technology, Nagpur",
        degree: "B.E. in Computer Science",
        years: "2019–2023",
    },
};

export const email = "akshat@bizleap.in"; // TODO: confirm Akshat sir's public email
export const phone = "+91 812 812 1004";
export const phoneHref = "tel:+918128121004";

export const social = {
    // TODO: add exact profile URLs (LinkedIn / Instagram) — they are the strongest `sameAs` signals.
    linkedin: "",
    instagram: "",
    bizleap: `${BIZLEAP_URL}/`,
    bizleapTeam: `${BIZLEAP_URL}/team`,
};

/** Profiles that are the same person — JSON-LD `sameAs` + rel="me". Empty entries are skipped. */
export const sameAs = [social.linkedin, social.instagram, social.bizleapTeam].filter(Boolean);

export const facts = {
    teamSize: 35,
    brands: 350,
    states: ["Maharashtra", "Gujarat", "Delhi", "Karnataka", "West Bengal"],
    coFounder: "Kaushal Banginwar",
    coFounderUrl: "https://kaushalbanginwar.in/",
};

export const knowsAbout = [
    "Sales",
    "Digital marketing",
    "Business development",
    "Search engine optimization",
    "Social media marketing",
    "Content marketing",
    "Marketing analytics",
    "Entrepreneurship",
    "Public speaking",
];

export const summary = {
    short:
        "Akshat Soni is the co-founder & CEO of Bizleap, a Nagpur digital marketing and technology agency. Sales, marketing, business growth and speaking.",
    long:
        `Akshat Soni is an entrepreneur from Nagpur, Maharashtra, India, and the co-founder & CEO of Bizleap, ` +
        `a full-service digital marketing and technology agency he leads with co-founder ${facts.coFounder}. ` +
        `He drives sales, client strategy and business growth for a ${facts.teamSize}+ member team that has worked with ` +
        `${facts.brands}+ brands across ${facts.states.length} Indian states. A computer science engineer from G H Raisoni, ` +
        `he has spoken at ICAI, IIM Nagpur, Symbiosis Pune and other institutions, and mentors young entrepreneurs.`,
};

export const paths = {
    home: "/",
    about: "/about/",
    speaking: "/speaking/",
    caseStudies: "/case-studies/",
};

export const absoluteUrl = (path) => SITE_URL + (path.startsWith("/") ? path : `/${path}`);

export const images = {
    og: "/images/akshat-soni-portrait.png",
    ogWidth: 1672,
    ogHeight: 941,
    portrait: "/images/akshat-soni.jpg",
    portraitWidth: 400,
    portraitHeight: 400,
};