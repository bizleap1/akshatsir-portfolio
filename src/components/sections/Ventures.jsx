import SectionHeading from "@/components/SectionHeading";
import { ventures } from "@/data/content";
import { BIZLEAP_URL } from "@/data/site";

export default function Ventures() {
    return (
        <section id="ventures" aria-labelledby="ventures-heading" className="scroll-mt-20 border-t border-white/10">
            <div className="mx-auto max-w-[1360px] px-5 py-20 sm:px-6 lg:px-12 lg:py-28">
                <SectionHeading id="ventures-heading" eyebrow="Ventures" title="Beyond the agency" />

                <ul className="grid gap-px bg-white/10 md:grid-cols-3">
                    <li className="bg-canvas p-6 lg:p-10">
                        <p className="text-[11px] uppercase tracking-[0.1em] text-accent">Digital agency</p>
                        <h3 className="mt-3 font-display text-3xl font-semibold uppercase text-heading">
                            <a href={`${BIZLEAP_URL}/`} target="_blank" rel="noopener" className="editorial-nav-link">
                                Bizleap
                            </a>
                        </h3>
                        <p className="mt-3 text-[15px] leading-relaxed text-body">
                            Full-service digital marketing and technology agency, co-founded and led as CEO.
                        </p>
                    </li>
                    {ventures.map((v) => (
                        <li key={v.name} className="bg-canvas p-6 lg:p-10">
                            <p className="text-[11px] uppercase tracking-[0.1em] text-accent">{v.type}</p>
                            <h3 className="mt-3 font-display text-3xl font-semibold uppercase text-heading">{v.name}</h3>
                            <p className="mt-3 text-[15px] leading-relaxed text-body">{v.desc}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}