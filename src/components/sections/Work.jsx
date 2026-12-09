import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { caseStudies } from "@/data/content";
import { paths } from "@/data/site";

export default function Work() {
    return (
        <section id="work" aria-labelledby="work-heading" className="scroll-mt-20 border-t border-white/10">
            <div className="mx-auto max-w-[1360px] px-5 py-20 sm:px-6 lg:px-12 lg:py-28">
                <SectionHeading id="work-heading" eyebrow="Selected work" title="Bizleap case studies" />

                <ul className="divide-y divide-white/10 border-y border-white/10">
                    {caseStudies.map((c) => (
                        <li key={c.slug}>
                            <Link
                                href={`${paths.caseStudies}#${c.slug}`}
                                className="group grid gap-2 py-7 transition-colors duration-[250ms] hover:bg-white/[0.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:grid-cols-[180px_1fr_auto] md:items-center md:gap-8 md:px-4"
                            >
                                <span className="text-[11px] uppercase tracking-[0.1em] text-accent">{c.category}</span>
                                <span className="font-display text-2xl font-semibold uppercase text-heading lg:text-3xl">{c.title}</span>
                                <span aria-hidden="true" className="hidden text-heading/60 transition-transform duration-[250ms] group-hover:translate-x-1 md:block">
                                    →
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>

                <Link
                    href={paths.caseStudies}
                    className="cta-text-link mt-10 inline-flex text-[15px] font-medium uppercase tracking-[0.06em] text-heading"
                >
                    <span className="cta-underline-label">All case studies →</span>
                </Link>
            </div>
        </section>
    );
}