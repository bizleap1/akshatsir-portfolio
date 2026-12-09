import Image from "next/image";
import Link from "next/link";
import portrait from "../../../public/images/akshat-soni.jpg";
import SectionHeading from "@/components/SectionHeading";
import { facts, paths, person, summary } from "@/data/site";
import { clients } from "@/data/content";

const stats = [
    { value: `${facts.brands}+`, label: "Brands served" },
    { value: `${facts.teamSize}+`, label: "Team members" },
    { value: String(facts.states.length), label: "States" },
];

export default function About() {
    return (
        <section id="about" aria-labelledby="about-heading" className="scroll-mt-20 border-t border-white/10">
            <div className="mx-auto max-w-[1360px] px-5 py-20 sm:px-6 lg:px-12 lg:py-28">
                <SectionHeading id="about-heading" eyebrow="About" title="Building Bizleap from Nagpur" />

                <div className="grid gap-12 lg:grid-cols-[320px_1fr] lg:gap-20">
                    <Image
                        src={portrait}
                        alt={`${person.name}, ${person.jobTitle} of ${person.company}`}
                        sizes="(min-width: 1024px) 320px, 100vw"
                        className="aspect-square w-full max-w-[320px] object-cover grayscale"
                    />

                    <div>
                        <p className="max-w-[62ch] text-[17px] leading-relaxed text-body lg:text-[19px]">{summary.long}</p>

                        <dl className="mt-10 grid max-w-xl grid-cols-3 gap-6">
                            {stats.map((s) => (
                                <div key={s.label}>
                                    <dt className="text-[11px] uppercase tracking-[0.1em] text-body">{s.label}</dt>
                                    <dd className="mt-1 font-display text-4xl font-semibold text-heading lg:text-5xl">{s.value}</dd>
                                </div>
                            ))}
                        </dl>

                        <p className="mt-10 text-[11px] uppercase tracking-[0.1em] text-body">Bizleap has worked with</p>
                        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-display text-xl uppercase text-heading/80">
                            {clients.map((c) => (
                                <li key={c}>{c}</li>
                            ))}
                        </ul>

                        <Link
                            href={paths.about}
                            className="cta-text-link mt-10 inline-flex text-[15px] font-medium uppercase tracking-[0.06em] text-heading"
                        >
                            <span className="cta-underline-label">Full story →</span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}