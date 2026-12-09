"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ActionControl, NavItem } from "@/components/ActionControl";

/** "/about/" and "/about" are the same page; section links ("/#…") are never "active". */
function isSamePath(href, pathname) {
  if (href.includes("#")) return false;
  const strip = (p) => (p.length > 1 ? p.replace(/\/$/, "") : p);
  return strip(href) === strip(pathname);
}
import BrandWordmark from "@/components/BrandWordmark";

function ActiveDot() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -left-3.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#E5A900]"
    />
  );
}

export default function DesktopNav({ brand, links, letsTalk }) {
  const pathname = usePathname();
  const [isStickyVisible, setIsStickyVisible] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById("hero-section");
    if (!heroEl || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const scrolledPast =
          !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
        setIsStickyVisible(scrolledPast);
      },
      { threshold: 0 }
    );

    observer.observe(heroEl);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* In-hero desktop navigation: top-left brand + top-right vertical link stack */}
      <header
        aria-hidden={isStickyVisible}
        inert={isStickyVisible}
        className="pointer-events-none absolute inset-x-0 top-0 z-40 hidden lg:block"
      >
        <div className="mx-auto flex max-w-[1360px] items-start justify-between px-12 pt-8 xl:pt-9">
          <BrandWordmark
            href={brand.href}
            ariaLabel={brand.ariaLabel}
            className="pointer-events-auto"
          />

          <nav
            aria-label="Primary"
            className="pointer-events-auto flex flex-col items-end"
          >
            <ul className="flex flex-col items-end gap-[18px] xl:gap-5">
              {links.map((item) => {
                const isActive = Boolean(item.href && isSamePath(item.href, pathname));
                return (
                  <li key={item.id} className="relative flex items-center">
                    {isActive ? <ActiveDot /> : null}
                    <NavItem
                      item={item}
                      isActive={isActive}
                      className="py-0.5 text-[16px] font-normal leading-none tracking-[0.01em] xl:text-[17px]"
                      activeClassName="editorial-nav-link text-[#F4F1EB]/90 transition-colors duration-[250ms] hover:text-[#F4F1EB] focus-visible:text-[#F4F1EB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A900]"
                      inactiveClassName="inline-flex items-center text-[#F4F1EB]/75 cursor-default select-none"
                    />
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </header>

      {/* Compact dark sticky horizontal header shown only once the hero leaves the viewport */}
      <header
        aria-hidden={!isStickyVisible}
        inert={!isStickyVisible}
        className={`fixed inset-x-0 top-0 z-50 hidden border-b border-white/10 bg-[#050505]/95 backdrop-blur-sm transition-[opacity,transform] duration-[250ms] ease-out motion-reduce:transition-none lg:block ${isStickyVisible
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-full opacity-0"
          }`}
      >
        <div className="mx-auto flex h-[64px] max-w-[1360px] items-center justify-between gap-8 px-12">
          <BrandWordmark
            href={brand.href}
            ariaLabel={brand.ariaLabel}
            size="compact"
          />

          <nav aria-label="Sticky primary">
            <ul className="flex items-center gap-7">
              {links.map((item) => {
                const isActive = Boolean(item.href && isSamePath(item.href, pathname));
                return (
                  <li key={item.id} className="relative flex items-center">
                    {isActive ? <ActiveDot /> : null}
                    <NavItem
                      item={item}
                      isActive={isActive}
                      className="py-1 text-[14px] font-normal leading-none tracking-[0.01em]"
                      activeClassName="editorial-nav-link text-[#F4F1EB] transition-colors duration-[250ms] hover:text-[#F4F1EB] focus-visible:text-[#F4F1EB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A900]"
                      inactiveClassName="inline-flex items-center text-[#F4F1EB]/75 cursor-default select-none"
                    />
                  </li>
                );
              })}

              <li className="relative flex items-center">
                <ActionControl item={letsTalk} variant="stickyNav" />
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}