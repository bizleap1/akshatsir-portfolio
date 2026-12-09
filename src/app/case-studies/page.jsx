import PageShell from "@/components/PageShell";
import SectionHeading from "@/components/SectionHeading";
import JsonLd from "@/components/JsonLd";
import { buildJsonLd } from "@/lib/schema";
import { caseStudies } from "@/data/content";
import { paths, person } from "@/data/site";

const title = `Digital Marketing Case Studies | ${person.name}, ${person.company}`;
const description =
    `Digital marketing case studies by ${person.name} and ${person.company}: B2B LinkedIn, healthcare video, ` +
    `hospitality SEO and automotive social media growth.`;
const crumbs = [
    { name: "Home", path: paths.home },
    { name: "Case Studies", path: paths.caseStudies },
];

export const metadata = {
    title: { absolute: title },
    description,
    alternates: { canonical: paths.caseStudies },
    openGraph: { title, description, url: paths.caseStudies },
    twitter: { title, description },
};

export default function CaseStudiesPage() {
    return (
        <PageShell crumbs={crumbs}>
            <JsonLd data={buildJsonLd({ kind: "case-studies", path: paths.caseStudies, title, description, crumbs })} />

            <SectionHeading as="h1" eyebrow="Work" title="Bizleap case studies" />

            <div className="divide-y divide-white/10 border-y border-white/10 pb-0">
                {caseStudies.map((c) => (
                    <article key={c.slug} id={c.slug} className="scroll-mt-24 py-12 lg:py-16">
                        <p className="text-[11px] uppercase tracking-[0.1em] text-accent">{c.category}</p>
                        <h2 className="mt-3 font-display text-3xl font-semibold uppercase text-heading lg:text-5xl">{c.title}</h2>
                        <p className="mt-4 max-w-[66ch] text-[17px] leading-relaxed text-body">{c.desc}</p>

                        {c.results.length > 0 && (
                            <ul className="mt-6 grid gap-2">
                                {c.results.map((r) => (
                                    <li key={r} className="text-[15px] text-heading">— {r}</li>
                                ))}
                            </ul>
                        )}

                        <ul className="mt-6 flex flex-wrap gap-2">
                            {c.tags.map((t) => (
                                <li key={t} className="border border-white/15 px-3 py-1 text-[12px] uppercase tracking-[0.06em] text-body">
                                    {t}
                                </li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>
            <div className="pb-20" />
        </PageShell>
    );
}