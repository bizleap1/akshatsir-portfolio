import Link from "next/link";
import { BIZLEAP_URL, facts, paths, person } from "@/data/site";

// Fixed year: `new Date()` inside a component breaks static prerendering when cacheComponents is on.
const COPYRIGHT_YEAR = 2026;

export default function Footer() {
    return (
        <footer className="border-t border-white/10">
            <div className="mx-auto flex max-w-[1360px] flex-col gap-6 px-5 py-10 text-[13px] text-body sm:px-6 md:flex-row md:items-center md:justify-between lg:px-12">
                <p>
                    © {COPYRIGHT_YEAR} {person.name} · {person.jobTitle},{" "}
                    <a href={`${BIZLEAP_URL}/`} target="_blank" rel="noopener" className="editorial-nav-link text-heading">
                        {person.company}
                    </a>
                </p>
                <nav aria-label="Footer">
                    <ul className="flex flex-wrap gap-x-6 gap-y-2">
                        <li><Link href={paths.about} className="editorial-nav-link">About</Link></li>
                        <li><Link href={paths.caseStudies} className="editorial-nav-link">Case studies</Link></li>
                        <li><Link href={paths.speaking} className="editorial-nav-link">Speaking</Link></li>
                        <li>
                            <a href={facts.coFounderUrl} target="_blank" rel="noopener" className="editorial-nav-link">
                                {facts.coFounder}
                            </a>
                        </li>
                    </ul>
                </nav>
            </div>
        </footer>
    );
}