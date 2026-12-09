import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { speaking } from "@/data/content";
import { paths } from "@/data/site";

export default function Speaking() {
    return (
        <section id="speaking" aria-labelledby="speaking-heading" className="scroll-mt-20 border-t border-white/10">
            <div className="mx-auto max-w-[1360px] px-5 py-20 sm:px-6 lg:px-12 lg:py-28">
                <SectionHeading id="speaking-heading" eyebrow="Speaking" title="On stage at" />

                <ul className="grid grid-cols-2 gap-px bg-white/10 md:grid-cols-3">
                    {speaking.map((s) => (
                        <li key={s.name} className="bg-canvas p-5 lg:p-8">
                            <p className="font-display text-2xl font-semibold uppercase text-heading lg:text-4xl">{s.name}</p>
                            <p className="mt-1 text-[13px] text-body">{s.place}</p>
                        </li>
                    ))}
                </ul>

                <Link
                    href={paths.speaking}
                    className="cta-text-link mt-10 inline-flex text-[15px] font-medium uppercase tracking-[0.06em] text-heading"
                >
                    <span className="cta-underline-label">Invite me to speak →</span>
                </Link>
            </div>
        </section>
    );
}