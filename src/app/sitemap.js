import { absoluteUrl, paths } from "@/data/site";

/** /sitemap.xml — every indexable page. Update LAST_MODIFIED when content changes. */
const LAST_MODIFIED = "2026-12-08";

export default function sitemap() {
    return [
        { url: absoluteUrl(paths.home), lastModified: LAST_MODIFIED, changeFrequency: "weekly", priority: 1 },
        { url: absoluteUrl(paths.about), lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.9 },
        { url: absoluteUrl(paths.caseStudies), lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.8 },
        { url: absoluteUrl(paths.speaking), lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.7 },
    ];
}