/** Eyebrow + display heading used by every section. `as` lets sub-pages use h1. */
export default function SectionHeading({ eyebrow, title, as: Tag = "h2", id, className = "" }) {
    return (
        <div className={`mb-10 lg:mb-14 ${className}`}>
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.12em] text-accent sm:text-[12px]">
                {eyebrow}
            </p>
            <Tag
                id={id}
                className="font-display text-[clamp(2.25rem,7vw,4.5rem)] font-semibold uppercase leading-[0.92] tracking-[-0.01em] text-heading"
            >
                {title}
            </Tag>
        </div>
    );
}