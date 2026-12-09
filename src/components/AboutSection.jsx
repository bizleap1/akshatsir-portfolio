"use client";

/**
 * About — same design and animations as Kaushal sir's About section:
 * "Meet / Akshat Soni" heading whose words light up on scroll, intro text, two links,
 * photo that unveils from the top, and three milestones that count up.
 *
 * Self-contained (fonts + colours inside, only needs gsap). Photo: public/images/akshat-about.webp
 */

import { Fragment, useEffect, useRef } from "react";
import { Anton, Inter } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const anton = Anton({ subsets: ["latin"], weight: ["400"], display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "700"], display: "swap" });

const GOLD = "#D6A11F";
const WHITE = "#F5F3EE";
const GREY = "#A8A8A8";

const LINKEDIN = "https://www.linkedin.com/in/theakshatsoni/";

/** 2000 -> "2,000" */
const withCommas = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

const milestones = [
    { label: "Bizleap", value: 350, unit: "", text: "brands served across 5 Indian states." },
    { label: "Team", value: 35, unit: "", text: "designers, developers and marketers he leads as Founder & CEO." },
    { label: "Community", value: 12, unit: "K", text: "students and young founders in the community he mentors." },
];

/** Splits a line into word spans so the scroll animation can colour them one by one. */
function RevealWords({ text, gold }) {
    const words = text.split(" ");
    return (
        <>
            {words.map((word, i) => (
                <Fragment key={`${word}-${i}`}>
                    <span className="about-reveal-word inline-block" data-gold={gold ? "true" : "false"}>
                        {word}
                    </span>
                    {i < words.length - 1 ? " " : null}
                </Fragment>
            ))}
        </>
    );
}

export default function AboutSection() {
    const containerRef = useRef(null);
    const headingRef = useRef(null);
    const copyRef = useRef(null);
    const photoRef = useRef(null);
    const statsRef = useRef(null);

    useEffect(() => {
        if (!containerRef.current) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const mm = gsap.matchMedia();
            const words = headingRef.current?.querySelectorAll(".about-reveal-word");

            // Heading: words go from grey to white / gold as you scroll (desktop), one by one on enter (mobile)
            if (words && words.length) {
                gsap.set(words, { color: "#707070" });

                mm.add("(min-width: 768px)", () => {
                    const tl = gsap.timeline({
                        scrollTrigger: { trigger: headingRef.current, start: "top 82%", end: "bottom 45%", scrub: 0.6 },
                    });
                    words.forEach((word, i) => {
                        tl.to(word, { color: word.dataset.gold === "true" ? GOLD : WHITE, duration: 1, ease: "power1.out" }, i * 0.45);
                    });
                });

                mm.add("(max-width: 767px)", () => {
                    words.forEach((word, i) => {
                        gsap.to(word, {
                            color: word.dataset.gold === "true" ? GOLD : WHITE,
                            duration: 0.5,
                            delay: i * 0.08,
                            ease: "power2.out",
                            scrollTrigger: { trigger: headingRef.current, start: "top 85%", once: true },
                        });
                    });
                });
            }

            // Label, paragraph and links rise in one by one
            if (copyRef.current) {
                gsap.fromTo(
                    copyRef.current.querySelectorAll("[data-rise]"),
                    { opacity: 0, y: 22 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        stagger: 0.12,
                        ease: "power3.out",
                        scrollTrigger: { trigger: copyRef.current, start: "top 82%", once: true },
                    }
                );
            }

            // Photo: unveils from the top, settles from a slight zoom, then drifts gently on scroll
            if (photoRef.current) {
                const frame = photoRef.current.querySelector(".about-photo-frame");
                const drift = photoRef.current.querySelector(".about-photo-drift");
                const img = photoRef.current.querySelector(".about-photo-img");
                const caption = photoRef.current.querySelector(".about-photo-caption");

                const reveal = gsap.timeline({ scrollTrigger: { trigger: photoRef.current, start: "top 85%", once: true } });
                reveal
                    .fromTo(frame, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.3, ease: "power3.inOut" })
                    .fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.8, ease: "power3.out" }, 0)
                    .fromTo(caption, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, 0.9);

                mm.add("(min-width: 768px)", () => {
                    gsap.fromTo(
                        drift,
                        { yPercent: -4 },
                        {
                            yPercent: 4,
                            ease: "none",
                            scrollTrigger: { trigger: photoRef.current, start: "top bottom", end: "bottom top", scrub: true },
                        }
                    );
                });
            }

            // Milestones: top line draws across, columns rise, numbers count up from 0
            if (statsRef.current) {
                const root = statsRef.current;
                const line = root.querySelector(".about-stats-line");
                const cols = gsap.utils.toArray(".about-stat", root);
                const counters = gsap.utils.toArray(".about-count", root);

                gsap.set(cols, { opacity: 0, y: 26 });
                counters.forEach((el) => (el.textContent = "0"));
                gsap.set(line, { scaleX: 0, transformOrigin: "left center" });

                let played = false;
                const play = () => {
                    if (played) return;
                    played = true;
                    gsap.to(line, { scaleX: 1, duration: 1.4, ease: "power3.out" });
                    gsap.to(cols, { opacity: 1, y: 0, duration: 0.9, stagger: 0.15, ease: "power3.out" });
                    counters.forEach((el, i) => {
                        const target = Number(el.dataset.count ?? 0);
                        const state = { v: 0 };
                        gsap.to(state, {
                            v: target,
                            duration: 2,
                            delay: 0.25 + i * 0.15,
                            ease: "power2.out",
                            onUpdate: () => (el.textContent = withCommas(Math.round(state.v))),
                            onComplete: () => (el.textContent = withCommas(target)),
                        });
                    });
                };
                ScrollTrigger.create({ trigger: root, start: "top 88%", onEnter: play, onEnterBack: play });
            }
        }, containerRef);

        return () => ctx.revert();
    }, []);

    const linkLine =
        "absolute bottom-0 left-0 h-px w-0 transition-all duration-300 ease-out group-hover:w-full group-focus-visible:w-full";

    return (
        <section
            ref={containerRef}
            id="about"
            aria-label="About"
            className={`${inter.className} relative z-10 scroll-mt-16 overflow-hidden border-t border-[#F5F3EE]/10 bg-[#050505] md:scroll-mt-[72px]`}
            style={{ color: WHITE }}
        >
            <div className="mx-auto w-full max-w-[1920px] px-6 pb-16 pt-16 sm:pb-24 sm:pt-24 md:px-16 lg:pb-28 lg:pt-28">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-20">
                    {/* Left: heading, intro, links */}
                    <div ref={copyRef} className="lg:col-span-7">
                        <p data-rise className="mb-6 text-xs font-medium uppercase tracking-[0.28em] sm:mb-7 sm:text-sm" style={{ color: GOLD }}>
                            About
                        </p>

                        <h2
                            ref={headingRef}
                            className="mb-7 text-[clamp(30px,4.5vw,68px)] font-bold normal-case leading-[1.1] tracking-tight sm:mb-9"
                        >
                            <span className="block xl:whitespace-nowrap" style={{ color: WHITE }}>
                                <RevealWords text="Meet" gold={false} />
                            </span>
                            <span className="block font-normal italic sm:font-medium xl:whitespace-nowrap" style={{ color: GOLD }}>
                                <RevealWords text="Akshat Soni" gold />
                            </span>
                        </h2>

                        <p
                            data-rise
                            className="mb-8 max-w-[620px] text-base font-light leading-[1.7] sm:mb-10 sm:text-lg md:text-[19px]"
                            style={{ color: "rgba(245,243,238,0.8)" }}
                        >
                            <strong className="font-medium" style={{ color: WHITE }}>
                                Akshat Soni
                            </strong>{" "}
                            is the Founder &amp; CEO of Bizleap, a digital marketing and technology agency in Nagpur, Maharashtra. A
                            computer science engineer turned marketer, he helps brands turn attention into real growth — leads,
                            revenue and retention. He has spoken at ICAI, IIM Nagpur and Symbiosis Pune, won the Mr. MIDCON award with
                            JCI India, and represented India at Gulf EXPO 2026 in Dubai.
                        </p>

                        <div data-rise className="flex flex-wrap items-center gap-x-10 gap-y-4">
                            <a
                                href={LINKEDIN}
                                target="_blank"
                                rel="me noopener noreferrer"
                                className="group inline-block py-2 text-sm font-medium focus-visible:outline-none sm:text-base"
                                style={{ color: GOLD }}
                            >
                                <span className="relative inline-block pb-1">
                                    Read the full profile
                                    <span className={linkLine} style={{ backgroundColor: GOLD }} />
                                </span>
                            </a>
                            <a
                                href="#contact"
                                className="group inline-block py-2 text-sm font-medium text-[#F5F3EE]/80 transition-colors duration-300 hover:text-[#F5F3EE] focus-visible:outline-none sm:text-base"
                            >
                                <span className="relative inline-block pb-1">
                                    Get in touch
                                    <span className={linkLine} style={{ backgroundColor: GOLD }} />
                                </span>
                            </a>
                        </div>
                    </div>

                    {/* Right: photo */}
                    <figure ref={photoRef} className="m-0 lg:col-span-5">
                        <div className="about-photo-frame group relative aspect-[11/10] overflow-hidden bg-[#050505]">
                            <div className="about-photo-drift absolute inset-x-0 -inset-y-[6%]">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src="/images/akshat-about.webp"
                                    width={1672}
                                    height={941}
                                    alt="Akshat Soni, Founder & CEO of Bizleap"
                                    loading="lazy"
                                    decoding="async"
                                    className="about-photo-img block h-full w-full object-cover object-[58%_center] transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                                />
                            </div>
                        </div>
                        <figcaption className="about-photo-caption mt-3.5 text-sm" style={{ color: GREY }}>
                            Akshat Soni, Founder &amp; CEO, Bizleap.
                        </figcaption>
                    </figure>
                </div>

                {/* Three milestones */}
                <div ref={statsRef} className="relative mt-16 sm:mt-24 lg:mt-28">
                    <div aria-hidden="true" className="about-stats-line absolute left-0 right-0 top-0 h-px bg-[#F5F3EE]/15" />
                    <div className="grid grid-cols-1 md:grid-cols-3">
                        {milestones.map((item) => (
                            <article
                                key={item.label}
                                className="about-stat border-t border-[#F5F3EE]/15 pb-8 pt-8 first:border-t-0 md:border-l md:border-t-0 md:px-10 md:pb-0 md:pt-10 first:md:border-l-0 first:md:pl-0 last:md:pr-0"
                            >
                                <p className="mb-3.5 text-[11px] font-medium uppercase tracking-[0.24em] sm:text-xs" style={{ color: GREY }}>
                                    {item.label}
                                </p>
                                <div className={`${anton.className} mb-3.5 flex items-baseline text-5xl leading-none sm:text-6xl lg:text-[72px]`}>
                                    <span className="about-count" data-count={item.value}>
                                        {withCommas(item.value)}
                                    </span>
                                    {item.unit ? <span>{item.unit}</span> : null}
                                    <span className="ml-1" style={{ color: GOLD }}>
                                        +
                                    </span>
                                </div>
                                <p className="max-w-[340px] text-[15px] font-light leading-relaxed text-[#F5F3EE]/70 sm:text-base">
                                    {item.text}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}