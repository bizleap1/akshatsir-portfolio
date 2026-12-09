import PageShell from "@/components/PageShell";
import SectionHeading from "@/components/SectionHeading";
import JsonLd from "@/components/JsonLd";
import { buildJsonLd } from "@/lib/schema";
import { speaking, speakingTopics } from "@/data/content";
import { paths, person } from "@/data/site";

const title = `${person.name} – Public Speaker | ICAI, IIM Nagpur, Symbiosis`;
const description =
    `${person.name} has spoken at ICAI, IIM Nagpur, Symbiosis Pune, Kirti College, Raisoni Group and SVPCET ` +
    `on digital marketing, sales and entrepreneurship.`;
const crumbs = [
    { name: "Home", path: paths.home },
    { name: "Speaking", path: paths.speaking },
];

export const metadata = {
    title: { absolute: title },
    description,
    alternates: { canonical: paths.speaking },
    openGraph: { title, description, url: paths.speaking },
    twitter: { title, description },
};

export default function SpeakingPage() {
    return (
        <PageShell crumbs={crumbs}>
            <JsonLd data={buildJsonLd({ kind: "speaking", path: paths.speaking, title, description, crumbs })} />

            <SectionHeading as="h1" eyebrow="Public speaking" title={`${person.name} — Speaker`} />
            <p className="max-w-[62ch] pb-16 text-[17px] leading-relaxed text-body lg:text-[19px]">
                {person.name} speaks to students, professionals and business owners about growing a business with digital
                marketing, winning clients, and starting up young.
            </p>

            <section aria-labelledby="venues-heading" className="border-t border-white/10 py-20">
                <SectionHeading id="venues-heading" eyebrow="Institutions" title="Where I’ve spoken" />
                <ul className="grid grid-cols-2 gap-px bg-white/10 md:grid-cols-3">
                    {speaking.map((s) => (
                        <li key={s.name} className="bg-canvas p-5 lg:p-8">
                            <h3 className="font-display text-2xl font-semibold uppercase text-heading lg:text-4xl">{s.name}</h3>
                            <p className="mt-1 text-[13px] text-body">{s.place}</p>
                        </li>
                    ))}
                </ul>
            </section>

            <section aria-labelledby="topics-heading" className="border-t border-white/10 py-20">
                <SectionHeading id="topics-heading" eyebrow="Topics" title="What I talk about" />
                <ul className="grid gap-4 sm:grid-cols-2">
                    {speakingTopics.map((t) => (
                        <li key={t} className="border-l-2 border-accent pl-4 text-[17px] text-heading">{t}</li>
                    ))}
                </ul>
            </section>
        </PageShell>
    );
}