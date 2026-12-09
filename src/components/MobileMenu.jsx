"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { ActionControl, NavItem } from "@/components/ActionControl";

/** "/about/" and "/about" are the same page; section links ("/#…") are never "active". */
function isSamePath(href, pathname) {
  if (href.includes("#")) return false;
  const strip = (p) => (p.length > 1 ? p.replace(/\/$/, "") : p);
  return strip(href) === strip(pathname);
}
import { BrandWordmarkText } from "@/components/BrandWordmark";

export default function MobileMenu({ links, letsTalk }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const toggleButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const panelRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        toggleButtonRef.current?.focus();
      }
      wasOpenRef.current = false;
      return;
    }

    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        return;
      }

      if (event.key === "Tab" && panelRef.current) {
        const focusableElements = panelRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen]);

  const dialog =
    isOpen && typeof document !== "undefined"
      ? createPortal(
        <div
          id="mobile-navigation-panel"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          tabIndex={-1}
          className="fixed inset-0 z-50 flex h-dvh w-screen flex-col justify-between overflow-y-auto bg-[#050505] px-5 pt-4 pb-10 sm:px-6 lg:hidden"
        >
          <div className="flex min-h-[60px] shrink-0 items-center justify-between border-b border-white/10 pb-3">
            <BrandWordmarkText className="text-[22px] sm:text-[24px]" />

            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close navigation menu"
              className="cta-text-link inline-flex min-h-[44px] min-w-[44px] items-center justify-end bg-transparent px-0 py-2 text-[14px] font-medium tracking-[0.02em] text-[#F4F1EB] transition-colors duration-[250ms] hover:text-[#F4F1EB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A900] sm:text-[15px]"
            >
              <span className="cta-underline-label">Close</span>
            </button>
          </div>

          <nav aria-label="Mobile primary" className="my-auto py-8">
            <ul className="flex flex-col divide-y divide-white/10 border-y border-white/10">
              {links.map((item) => {
                const isActive = Boolean(item.href && isSamePath(item.href, pathname));
                return (
                  <li key={item.id}>
                    <NavItem
                      item={item}
                      isActive={isActive}
                      onNavigate={() => setIsOpen(false)}
                      className="flex min-h-[54px] w-full items-center justify-between py-3 text-2xl font-medium tracking-[-0.02em]"
                      activeClassName="text-[#F4F1EB] transition-colors duration-[250ms] hover:text-[#E5A900] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A900]"
                      inactiveClassName="text-[#B8B6B2] cursor-default select-none"
                    >
                      <span className="relative inline-flex items-center gap-3">
                        <span>{item.label}</span>
                        {isActive ? (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[#E5A900]"
                          />
                        ) : null}
                      </span>
                    </NavItem>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="shrink-0 pt-4">
            <ActionControl
              item={letsTalk}
              variant="primary"
              onNavigate={() => setIsOpen(false)}
            />
          </div>
        </div>,
        document.body
      )
      : null;

  return (
    <div className="lg:hidden">
      <button
        ref={toggleButtonRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-panel"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="cta-text-link inline-flex min-h-[44px] min-w-[44px] items-center justify-end bg-transparent px-0 py-2 text-[14px] font-medium tracking-[0.02em] text-[#F4F1EB] transition-colors duration-[250ms] hover:text-[#F4F1EB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A900] sm:text-[15px]"
      >
        <span className="cta-underline-label">Menu</span>
      </button>

      {dialog}
    </div>
  );
}