import { facts, person } from "@/data/site";

/** What Akshat sir does — Expertise section. */
export const expertise = [
    {
        title: "Sales & Business Development",
        desc: "Closing and growing client relationships for Bizleap — from first pitch to long-term retainer.",
    },
    {
        title: "Digital Marketing Strategy",
        desc: "Results-driven plans across SEO, social media and content, built around measurable ROI.",
    },
    {
        title: "Growth & Analytics",
        desc: "Reading the numbers behind campaigns so every rupee of spend has a clear job.",
    },
    {
        title: "Small-Business Enablement",
        desc: "Tech-enabled solutions and partnerships that help local businesses compete online.",
    },
];

/** Career journey — About page timeline (newest first). */
export const timeline = [
    {
        period: "2023 – Present",
        title: `${person.jobTitle}, ${person.company}`,
        desc: `Leads sales, client strategy and growth for ${person.company} alongside co-founder ${facts.coFounder}.`,
    },
    {
        period: "2021 – 2023",
        title: "Vice President, International Opportunity — JCI India",
        desc: "Led international-opportunity initiatives for members of Junior Chamber International (JCI) India.",
    },
    {
        period: "2022 – 2023",
        title: "Business Development",
        desc: "Business development roles at Vidharbha Professional Academy and Kailash Masale.",
    },
    {
        period: "2019 – 2023",
        title: person.education.degree,
        desc: person.education.school,
    },
];

/** Institutions Akshat sir has spoken at. */
export const speaking = [
    { name: "ICAI", place: "Institute of Chartered Accountants of India" },
    { name: "IIM Nagpur", place: "Indian Institute of Management, Nagpur" },
    { name: "Symbiosis", place: "Pune" },
    { name: "Kirti College", place: "Mumbai" },
    { name: "Raisoni Group", place: "Nagpur" },
    { name: "SVPCET", place: "Nagpur" },
];

export const speakingTopics = [
    "Digital marketing for growing businesses",
    "Sales and client acquisition",
    "Entrepreneurship for students",
    "Building an agency from Nagpur",
];

/** Other ventures. */
export const ventures = [
    {
        name: "HiTech Study Circle",
        type: "Reading room & library",
        desc: "A focused study space for students preparing for exams.",
    },
    {
        name: "QuickBites",
        type: "Cloud kitchen",
        desc: "A fast-food cloud kitchen brand.",
    },
];

/** Bizleap work — add `results` (numbers) when available; they render automatically. */
export const caseStudies = [
    {
        slug: "solar-manufacturing-linkedin-strategy",
        title: "Solar Manufacturing LinkedIn Strategy",
        category: "B2B",
        desc: "LinkedIn content plan for a solar manufacturer, with corporate messaging aimed at decision-makers to position the brand as an industry voice.",
        tags: ["B2B", "LinkedIn", "Thought Leadership"],
        results: [],
    },
    {
        slug: "healthcare-dental-practice-video-series",
        title: "Healthcare Dental Practice Video Series",
        category: "Healthcare",
        desc: "Educational video content for dental professionals that builds patient trust through clear, value-driven storytelling.",
        tags: ["Video", "Storytelling", "Trust"],
        results: [],
    },
    {
        slug: "hospitality-resort-travel-marketing",
        title: "Hospitality Resort & Travel Marketing",
        category: "Hospitality",
        desc: "SEO-driven content and 3-month social plans for travel and resort clients, connected to direct-booking funnels.",
        tags: ["SEO", "Social", "Bookings"],
        results: [],
    },
    {
        slug: "automotive-nexa-social-media-growth",
        title: "Automotive — Nexa Dealership Social Growth",
        category: "Automotive",
        desc: "Social media management for a Nexa dealership in Yavatmal, with a brand-aligned content strategy and steady lead generation.",
        tags: ["Social Media", "Lead Gen", "Content"],
        results: [],
    },
];

/** Clients Bizleap has worked with (shown as a trust strip). */
export const clients = ["Britannia", "Honda", "Tunwal E-Motors", "ECE India", "TONI&GUY"];

/** FAQ — About page + FAQPage schema. Answers should stay plain, factual sentences. */
export const faq = [
    {
        q: "Who is Akshat Soni?",
        a: `Akshat Soni is the co-founder & CEO of ${person.company}, a full-service digital marketing and technology agency in ${person.city}, ${person.region}, India. He leads sales, client strategy and business growth.`,
    },
    {
        q: "What is Bizleap?",
        a: `${person.company} (bizleap.in) is a ${person.city}-based digital marketing and technology agency co-founded by Akshat Soni and ${facts.coFounder}. Its ${facts.teamSize}+ member team has worked with ${facts.brands}+ brands across ${facts.states.length} Indian states.`,
    },
    {
        q: "Where has Akshat Soni spoken?",
        a: `He has spoken at ${speaking.map((s) => s.name).join(", ")} on digital marketing, sales and entrepreneurship.`,
    },
    {
        q: "What did Akshat Soni study?",
        a: `He holds a ${person.education.degree} from ${person.education.school}.`,
    },
    {
        q: "How can I contact Akshat Soni?",
        a: "Through the contact section of this website, or via Bizleap at bizleap.in.",
    },
];