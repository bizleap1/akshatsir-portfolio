import {
    BIZLEAP_URL,
    SITE_URL,
    absoluteUrl,
    facts,
    images,
    knowsAbout,
    person,
    sameAs,
    summary,
} from "@/data/site";
import { caseStudies, faq } from "@/data/content";

export const PERSON_ID = `${SITE_URL}/#person`;
export const ORG_ID = `${BIZLEAP_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const address = {
    "@type": "PostalAddress",
    addressLocality: person.city,
    addressRegion: person.region,
    addressCountry: person.countryCode,
};

function personNode() {
    return {
        "@type": "Person",
        "@id": PERSON_ID,
        name: person.name,
        givenName: person.givenName,
        familyName: person.familyName,
        url: `${SITE_URL}/`,
        image: {
            "@type": "ImageObject",
            url: absoluteUrl(images.portrait),
            width: images.portraitWidth,
            height: images.portraitHeight,
            caption: `${person.name}, ${person.jobTitle} of ${person.company}`,
        },
        jobTitle: person.jobTitle,
        description: summary.long,
        worksFor: { "@id": ORG_ID },
        address,
        alumniOf: { "@type": "EducationalOrganization", name: person.education.school },
        knowsAbout,
        sameAs,
    };
}

function organizationNode() {
    return {
        "@type": "Organization",
        "@id": ORG_ID,
        name: person.company,
        url: `${BIZLEAP_URL}/`,
        description: `${person.company} is a full-service digital marketing and technology agency in ${person.city}, ${person.region}.`,
        founder: [
            { "@id": PERSON_ID },
            { "@type": "Person", name: facts.coFounder, url: facts.coFounderUrl },
        ],
        address,
        areaServed: facts.states.map((name) => ({ "@type": "AdministrativeArea", name })),
        numberOfEmployees: { "@type": "QuantitativeValue", minValue: facts.teamSize },
    };
}

function websiteNode() {
    return {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: person.name,
        description: summary.short,
        inLanguage: "en-IN",
        publisher: { "@id": PERSON_ID },
    };
}

/**
 * Full JSON-LD graph for a page.
 * kind: "home" | "about" | "speaking" | "case-studies"
 */
export function buildJsonLd({ kind, path, title, description, crumbs = [] }) {
    const pageUrl = absoluteUrl(path);
    const page = {
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: "en-IN",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
    };

    let pageNode;
    if (kind === "home" || kind === "about") {
        pageNode = { "@type": "ProfilePage", ...page, mainEntity: { "@id": PERSON_ID } };
    } else if (kind === "case-studies") {
        pageNode = {
            "@type": "CollectionPage",
            ...page,
            mainEntity: {
                "@type": "ItemList",
                itemListElement: caseStudies.map((c, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    name: c.title,
                    url: `${pageUrl}#${c.slug}`,
                })),
            },
        };
    } else {
        pageNode = { "@type": "WebPage", ...page };
    }

    const graph = [personNode(), organizationNode(), websiteNode(), pageNode];

    if (crumbs.length > 1) {
        graph.push({
            "@type": "BreadcrumbList",
            itemListElement: crumbs.map((c, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: c.name,
                item: absoluteUrl(c.path),
            })),
        });
    }

    if (kind === "about") {
        graph.push({
            "@type": "FAQPage",
            "@id": `${pageUrl}#faq`,
            mainEntity: faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
        });
    }

    return { "@context": "https://schema.org", "@graph": graph };
}