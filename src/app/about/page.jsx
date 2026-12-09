import Image from "next/image";
import portrait from "../../../public/images/akshat-soni.jpg";
import PageShell from "@/components/PageShell";
import SectionHeading from "@/components/SectionHeading";
import JsonLd from "@/components/JsonLd";
import { buildJsonLd } from "@/lib/schema";
import { expertise, faq, timeline } from "@/data/content";
import { facts, paths, person, summary } from "@/data/site";

const title = `About ${person.name} – Co-Founder & CEO of ${person.company}`;
const description =
    `Who is ${person.name}? Co-Founder & CEO of ${person.company}, a ${person.city} digital marketing agency with a ` +
    `${facts.teamSize}+ team and ${facts.brands}+ brands. Journey, expertise and FAQ.`;
const crumbs = [
    { name: "Home", path: paths.home },
    { name: "About", path: paths.about },
];

export const metadata = {
    title: { absolute: title },
    description,
    alternates: { canonical: paths.about },
    openGraph: { type: "profile", title, description, url: paths.about, firstName: person.givenName, lastName: person.familyName },
    twitter: { title, description },
};

export default function AboutPage() {
    return (
        <PageShell crumbs={crumbs}>
            <JsonLd data={buildJsonLd({ kind: "about", path: paths.about, title, description, crumbs })} />

            <div className="grid gap-12 pb-20 lg:grid-cols-[1fr_360px] lg:gap-20">
                <div>
                    <SectionHeading as="h1" eyebrow="About" title={`${person.name} — ${person.jobTitle}, ${person.company}`} />
                    <p className="max-w-[62ch] text-[17px] leading-relaxed text-body lg:text-[19px]">{summary.long}</p>
                </div>
                <Image
                    src={portrait}
                    alt={`${person.name}, ${person.jobTitle} of ${person.company}`}
                    priority
                    sizes="(min-width: 1024px) 360px, 100vw"
                    className="aspect-square w-full max-w-[360px] object-cover"
                />
            </div>

            <section aria-labelledby="journey-heading" className="border-t border-white/10 py-20">
                <SectionHeading id="journey-heading" eyebrow="Journey" title="Career timeline" />
                <ol className="divide-y divide-white/10 border-y border-white/10">
                    {timeline.map((t) => (
                        <li key={t.title} className="grid gap-2 py-7 md:grid-cols-[200px_1fr] md:gap-8">
                            <span className="text-[12px] uppercase tracking-[0.1em] text-accent">{t.period}</span>
                            <div>
                                <h3 className="font-display text-2xl font-semibold uppercase text-heading">{t.title}</h3>
                                <p className="mt-2 text-[15px] text-body">{t.desc}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>

            <section aria-labelledby="skills-heading" className="border-t border-white/10 py-20">
                <SectionHeading id="skills-heading" eyebrow="Expertise" title="Focus areas" />
                <ul className="grid gap-6 sm:grid-cols-2">
                    {expertise.map((e) => (
                        <li key={e.title}>
                            <h3 className="font-display text-2xl font-semibold uppercase text-heading">{e.title}</h3>
                            <p className="mt-2 text-[15px] text-body">{e.desc}</p>
                        </li>
                    ))}
                </ul>
            </section>

            <section id="faq" aria-labelledby="faq-heading" className="border-t border-white/10 py-20">
                <SectionHeading id="faq-heading" eyebrow="FAQ" title="Frequently asked" />
                <dl className="divide-y divide-white/10 border-y border-white/10">
                    {faq.map((f) => (
                        <div key={f.q} className="py-6">
                            <dt className="font-display text-xl font-semibold uppercase text-heading lg:text-2xl">{f.q}</dt>
                            <dd className="mt-2 max-w-[70ch] text-[15px] leading-relaxed text-body">{f.a}</dd>
                        </div>
                    ))}
                </dl>
            </section>
        </PageShell>
    );
}