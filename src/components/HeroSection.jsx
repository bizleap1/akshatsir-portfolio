"use client";

/**
 * Hero — same design as Kaushal sir's portfolio:
 * gold BIZLEAP watermark, "Hello, I'm" script, big Anton name, role line, intro text,
 * count-up stats on the right and the portrait rising from the bottom.
 *
 * Self-contained: fonts, colours and animations are all inside this file (only needs gsap,
 * which is already installed). Portrait: public/images/akshat-hero-cutout.webp
 */

import { useEffect, useRef, useState } from "react";
import { Anton, Inter, Dancing_Script } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const anton = Anton({ subsets: ["latin"], weight: ["400"], display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "700"], display: "swap" });
const dancing = Dancing_Script({ subsets: ["latin"], weight: ["500", "700"], display: "swap" });

const HERO_IMAGE = "/images/akshat-hero-cutout.webp";

const GOLD = "#D6A11F";
const WHITE = "#F5F3EE";

const stats = [
  { num: 350, suffix: "+", label: "BRANDS\nSERVED" },
  { num: 35, suffix: "+", label: "TEAM\nMEMBERS" },
  { num: 6, suffix: "+", label: "INSTITUTIONS\nSPOKEN AT" },
];

export default function HeroSection() {
  const sectionRef = useRef(null);
  const watermarkRef = useRef(null);
  const portraitRef = useRef(null);
  const parallaxRef = useRef(null);
  const [ready, setReady] = useState(false);
  // Intro screen ("A.S's Portfolio"), same as Kaushal sir's site
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    // Skip the intro when opening a #section link or with reduced motion (same rule as Kaushal sir's site)
    if (window.location.hash || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIntroDone(true);
      return;
    }
    document.body.style.overflow = "hidden";
    // Safety net in case the animationend event never fires
    const t = setTimeout(() => setIntroDone(true), 3000);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (introDone) document.body.style.overflow = "";
  }, [introDone]);

  // Start the entrance once the portrait has decoded (no half-loaded image flash)
  useEffect(() => {
    let active = true;
    const img = new window.Image();
    img.src = HERO_IMAGE;
    const done = () => active && setReady(true);
    if (typeof img.decode === "function") img.decode().then(done).catch(done);
    else img.onload = img.onerror = done;
    const fallback = setTimeout(done, 2500);
    return () => {
      active = false;
      clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    if (!ready || !introDone || !sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = sectionRef.current;

    const ctx = gsap.context(() => {
      const q = (sel) => root.querySelectorAll(sel);

      if (reduce) {
        gsap.set(q("[data-anim]"), { opacity: 1, x: 0, y: 0 });
        return;
      }

      // Entrance (same timings as Kaushal sir's hero)
      const ease = "power4.inOut";
      gsap.fromTo(portraitRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease, delay: 0.15 });
      gsap.fromTo(q("[data-anim='hello']"), { x: -20, opacity: 0 }, { x: 0, opacity: 1, duration: 1, delay: 0.3, ease: "power2.out" });
      gsap.fromTo(q("[data-anim='name']"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease, stagger: 0.1, delay: 0.4 });
      gsap.fromTo(q("[data-anim='fade']"), { opacity: 0 }, { opacity: 1, duration: 1, stagger: 0.1, delay: 0.6 });
      gsap.fromTo(q("[data-anim='stat']"), { x: 20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, stagger: 0.1, delay: 0.8 });

      // Count-up numbers
      q("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const state = { v: 0 };
        el.textContent = "0";
        gsap.to(state, {
          v: target,
          duration: 3,
          delay: 0.2,
          ease: "power1.out",
          onUpdate: () => (el.textContent = Math.floor(state.v)),
          onComplete: () => (el.textContent = target),
        });
      });

      // Scroll parallax: watermark and portrait drift as you scroll
      gsap.to(watermarkRef.current, {
        y: 100,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(parallaxRef.current, {
        y: 20,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);

    return () => ctx.revert();
  }, [ready, introDone]);

  const nameLine = `${anton.className} block font-normal text-[52px] sm:text-[65px] md:text-[90px] lg:text-[110px] leading-[0.85] tracking-tight uppercase drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]`;

  return (
    <>
      {/* Intro — same timings and curve as Kaushal sir's Loader:
          text rises 0.8s · gold line fills 1.5s (after 0.2s) · screen slides up 0.8s (after 1.5s) */}
      <style>{`
        @keyframes as-intro-text { from { transform: translateY(100%); } to { transform: translateY(0); } }
        @keyframes as-intro-bar { from { width: 0%; } to { width: 100%; } }
        @keyframes as-intro-up { from { transform: translateY(0); } to { transform: translateY(-100%); } }
      `}</style>
      {!introDone && (
        <div
          aria-hidden="true"
          onAnimationEnd={(e) => e.target === e.currentTarget && setIntroDone(true)}
          className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#050505]"
          style={{ animation: "as-intro-up 0.8s cubic-bezier(0.76,0,0.24,1) 1.5s forwards" }}
        >
          <div className="relative mb-8 overflow-hidden">
            <p
              className={`${anton.className} text-5xl uppercase tracking-widest md:text-8xl`}
              style={{ color: GOLD, animation: "as-intro-text 0.8s cubic-bezier(0.76,0,0.24,1) both" }}
            >
              A.S&apos;s Portfolio
            </p>
          </div>
          <div className="relative h-px w-64 overflow-hidden bg-[#F5F3EE]/20">
            <div
              className="absolute inset-y-0 left-0"
              style={{ backgroundColor: GOLD, animation: "as-intro-bar 1.5s ease-in-out 0.2s both" }}
            />
          </div>
        </div>
      )}

      <section
        id="hero-section"
        ref={sectionRef}
        aria-label="Akshat Soni – introduction"
        className={`${inter.className} ${introDone ? "opacity-100" : "opacity-0"} transition-opacity duration-700 relative z-20 flex h-screen min-h-[800px] w-full items-center justify-center overflow-hidden bg-[#050505] pt-12`}
        style={{ color: WHITE }}
      >
        {/* Giant gold BIZLEAP watermark (decorative) */}
        <div className="pointer-events-none absolute inset-0 z-0 mx-auto flex w-full max-w-[1920px] items-center justify-start overflow-hidden px-6 md:px-16">
          <div
            ref={watermarkRef}
            aria-hidden="true"
            className={`${anton.className} relative -left-4 origin-center scale-y-[1.3] select-none whitespace-nowrap leading-none opacity-90`}
            style={{
              fontSize: "clamp(15rem, 33vw, 45rem)",
              backgroundImage: "linear-gradient(180deg, #E0AE2B 0%, #D6A11F 35%, #8B6105 75%, #050505 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            BIZLEAP
          </div>
        </div>

        {/* Dark fade from the bottom so the text stays readable */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-t from-[#050505]/85 via-[#050505]/50 via-50% to-transparent"
        />

        {/* Portrait */}
        {/* Portrait — head starts just under the navbar (same height as Kaushal sir's), body runs past the bottom edge and is clipped.
          Two wrappers, like Kaushal sir's hero: outer = scroll parallax, inner = entrance.
          (One element animated by both caused the jump/glitch while scrolling.) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-center md:bottom-auto md:top-[9vh] md:items-start">
          <div ref={parallaxRef} className="flex w-full items-end justify-center will-change-transform md:items-start">
            <div ref={portraitRef} data-anim className="flex w-full origin-bottom items-end justify-center opacity-0 md:items-start">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HERO_IMAGE}
                alt="Akshat Soni, Founder & CEO of Bizleap"
                width={704}
                height={1300}
                fetchPriority="high"
                decoding="async"
                className="h-[62vh] w-auto max-w-full select-none object-contain object-bottom md:h-[115vh] md:max-w-none md:object-top"
              />
            </div>
          </div>
        </div>

        {/* Solid black fade at the very bottom (on top of the photo) so the jacket ends cleanly — photo stays fully solid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[14vh] bg-gradient-to-t from-[#050505] to-transparent"
        />

        {/* Text + stats */}
        <div className="relative z-20 mx-auto flex h-full w-full max-w-[1920px] flex-col justify-end px-6 pb-12 md:justify-center md:px-16 md:pb-0">
          <div className="relative flex h-full w-full flex-col items-end justify-between pt-24 md:flex-row md:items-center md:pt-0">
            {/* Left */}
            <div className="relative -top-24 mb-12 flex w-full max-w-sm flex-col sm:-top-16 md:top-28 md:mb-0 md:max-w-md lg:max-w-lg">
              <div data-anim="hello" className="relative z-30 ml-2 opacity-0">
                <span
                  className={`${dancing.className} block origin-left rotate-[-4deg] text-[35px] drop-shadow-lg md:text-[45px] lg:text-[55px]`}
                  style={{ color: GOLD, WebkitTextStroke: "0.5px rgba(0,0,0,0.3)" }}
                >
                  Hello, I&apos;m
                </span>
              </div>

              {/* The page's only <h1> */}
              <h1 className="-mt-4 mb-3 flex flex-col md:-mt-8 md:mb-5">
                <span data-anim="name" className={`${nameLine} opacity-0`}>
                  Akshat
                </span>{" "}
                <span data-anim="name" className={`${nameLine} opacity-0`}>
                  Soni
                </span>{" "}
                <span
                  data-anim="fade"
                  className="mt-4 block text-[11px] font-bold uppercase leading-snug tracking-wider opacity-0 md:mt-6 md:text-[14px] lg:text-[16px]"
                  style={{ color: GOLD }}
                >
                  Founder &amp; CEO, Bizleap <br />
                  Digital Marketing &amp; Technology Agency
                </span>
              </h1>

              <p
                data-anim="fade"
                className="mb-8 max-w-[280px] text-[10px] font-light leading-relaxed opacity-0 md:mb-12 md:max-w-[320px] md:text-[12px]"
              >
                I help brands turn attention into real growth — leads, revenue and retention. As Founder &amp; CEO of
                Bizleap, I lead strategy, SEO, social media and content for brands across India.
              </p>
            </div>

            {/* Right: stats */}
            <div className="relative top-12 mt-16 flex flex-col md:top-[140px] md:mt-0 md:min-w-[180px]">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  data-anim="stat"
                  className={`flex items-center justify-between gap-5 py-5 opacity-0 ${i ? "border-t border-[#F5F3EE]/10" : ""}`}
                >
                  <span className={`${anton.className} flex items-start text-[30px] leading-none md:text-[40px] lg:text-[45px]`}>
                    <span data-count={s.num}>{s.num}</span>
                    <span className={`${inter.className} ml-0.5 mt-1 text-[0.6em] font-light opacity-90`}>{s.suffix}</span>
                  </span>
                  <span
                    className="whitespace-pre-line text-[12px] font-medium uppercase leading-[1.4] tracking-[0.08em] md:text-[14px]"
                    style={{ color: GOLD }}
                  >
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}