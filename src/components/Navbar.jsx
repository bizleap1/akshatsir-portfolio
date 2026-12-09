"use client";

/**
 * Navbar — same design as Kaushal sir's portfolio:
 * - fixed on top, transparent over the hero, turns black + blurred after ~60px of scroll
 * - left: "Akshat Soni" (desktop) / "A.S" (mobile)
 * - right: ABOUT · WORK · SPEAKING · VENTURES · CONTACT with a gold underline on hover
 * - mobile: 2-line burger -> full-screen menu with big Anton links
 *
 * Self-contained (fonts inside, no extra packages). Edit links in NAV_LINKS below.
 */

import { useEffect, useRef, useState } from "react";
import { Anton, Inter } from "next/font/google";

const anton = Anton({ subsets: ["latin"], weight: ["400"], display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });

// Section links start with "/#" so they work from every page.
const NAV_LINKS = [
  { name: "About", href: "/#about" },
  { name: "Work", href: "/#work" },
  { name: "Speaking", href: "/#speaking" },
  { name: "Ventures", href: "/#ventures" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const burgerRef = useRef(null);
  const firstLinkRef = useRef(null);

  // Compact + dark header after 60px of scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: lock page scroll, focus first link, close on Escape
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => firstLinkRef.current?.focus(), 50);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const burger = burgerRef.current;
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      burger?.focus();
    };
  }, [open]);

  // Smooth scroll for "/#section" links when already on the home page
  const handleClick = (e, href) => {
    setOpen(false);
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!href.startsWith("/#") || window.location.pathname !== "/") return;
    const el = document.getElementById(href.slice(2));
    if (!el) return;
    e.preventDefault();
    window.history.pushState(null, "", href.slice(1));
    const offset = window.innerWidth >= 768 ? 72 : 64;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: "smooth" });
  };

  const handleHome = (e) => {
    setOpen(false);
    if (window.location.pathname !== "/" || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    if (window.location.hash) window.history.pushState(null, "", "/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const transparent = !scrolled && !open;

  return (
    <>
      <header
        className={`${inter.className} fixed inset-x-0 top-0 z-50 flex items-center justify-center transition-all duration-200 ease-out motion-reduce:transition-none ${scrolled && !open ? "h-14 py-2 md:h-[60px] md:py-2.5" : "h-16 py-3.5 md:h-[72px] md:py-4"
          } ${transparent
            ? "border-b border-transparent bg-transparent"
            : "border-b border-[#F5F3EE]/10 bg-[#050505]/95 shadow-sm backdrop-blur-md"
          }`}
      >
        <div className="mx-auto flex w-full max-w-[1920px] items-center justify-between px-6 md:px-16">
          {/* Wordmark */}
          <a
            href="/"
            onClick={handleHome}
            aria-label="Akshat Soni — Home"
            className="select-none rounded-sm text-[18px] font-medium text-[#F5F3EE] transition-colors duration-200 hover:text-[#D6A11F] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6A11F] md:text-[20px] lg:text-[22px]"
          >
            <span className="hidden sm:inline">Akshat Soni</span>
            <span className="sm:hidden">A.S</span>
          </a>

          {/* Desktop links */}
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex lg:gap-8 xl:gap-10">
            {NAV_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleClick(e, item.href)}
                className="group relative rounded-sm py-1 text-[13px] font-medium uppercase tracking-[0.16em] text-[#F5F3EE]/80 transition-colors duration-200 hover:text-[#D6A11F] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6A11F] md:text-[14px]"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-[#D6A11F] transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Mobile burger (2 lines) */}
          <button
            ref={burgerRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="z-[60] flex h-10 w-10 flex-col items-end justify-center gap-1.5 rounded-md text-[#F5F3EE] transition-colors duration-200 hover:text-[#D6A11F] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6A11F] lg:hidden"
          >
            <span className={`h-[1.5px] w-5 bg-current transition-all duration-300 ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`h-[1.5px] bg-current transition-all duration-300 ${open ? "w-5 -translate-y-[4px] -rotate-45" : "w-3.5"}`} />
          </button>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#050505]/98 px-6 backdrop-blur-xl transition-opacity duration-200 lg:hidden ${open ? "opacity-100" : "pointer-events-none invisible opacity-0"
          }`}
      >
        <nav aria-label="Mobile primary" className="flex flex-col items-center gap-7 sm:gap-8">
          <a
            ref={firstLinkRef}
            href="/"
            onClick={handleHome}
            className={`${anton.className} rounded-sm text-3xl uppercase tracking-widest text-[#D6A11F] sm:text-4xl`}
          >
            A.S
          </a>
          {NAV_LINKS.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleClick(e, item.href)}
              className={`${anton.className} rounded-sm text-3xl uppercase tracking-widest text-[#F5F3EE] transition-colors duration-200 hover:text-[#D6A11F] sm:text-4xl`}
            >
              {item.name}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}