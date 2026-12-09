import { email, phone, phoneHref, social } from "@/data/site";

export default function Contact() {
    const rows = [
        { label: "Email", value: email, href: `mailto:${email}` },
        { label: "Phone", value: phone, href: phoneHref },
        social.linkedin && { label: "LinkedIn", value: "Connect", href: social.linkedin, me: true },
        social.instagram && { label: "Instagram", value: "Follow", href: social.instagram, me: true },
    ].filter(Boolean);

    return (
        <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-20 border-t border-white/10">
            <div className="mx-auto max-w-[1360px] px-5 py-20 sm:px-6 lg:px-12 lg:py-32">
                <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.12em] text-accent sm:text-[12px]">Contact</p>
                <h2
                    id="contact-heading"
                    className="font-display text-[clamp(3rem,11vw,8rem)] font-semibold uppercase leading-[0.88] text-heading"
                >
                    Let’s grow
                    <br />
                    your business.
                </h2>

                <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {rows.map((r) => (
                        <li key={r.label}>
                            <p className="text-[11px] uppercase tracking-[0.1em] text-body">{r.label}</p>
                            <a
                                href={r.href}
                                rel={r.me ? "me noopener" : undefined}
                                target={r.href.startsWith("http") ? "_blank" : undefined}
                                className="editorial-nav-link mt-1 text-[17px] text-heading"
                            >
                                {r.value}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}