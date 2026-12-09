import SectionHeading from "@/components/SectionHeading";
import { expertise } from "@/data/content";

export default function Expertise() {
    return (
        <section id="expertise" aria-labelledby="expertise-heading" className="scroll-mt-20 border-t border-white/10">
            <div className="mx-auto max-w-[1360px] px-5 py-20 sm:px-6 lg:px-12 lg:py-28">
                <SectionHeading id="expertise-heading" eyebrow="Expertise" title="What I bring to the table" />

                <ol className="grid gap-px bg-white/10 sm:grid-cols-2">
                    {expertise.map((item, i) => (
                        <li key={item.title} className="bg-canvas p-6 lg:p-10">
                            <span className="font-display text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                            <h3 className="mt-3 font-display text-2xl font-semibold uppercase text-heading lg:text-3xl">
                                {item.title}
                            </h3>
                            <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-body">{item.desc}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}