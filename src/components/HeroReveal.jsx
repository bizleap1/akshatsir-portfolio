"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function HeroReveal({ children }) {
  const containerRef = useRef(null);

  useIsomorphicLayoutEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      return;
    }

    let ctx;
    try {
      ctx = gsap.context(() => {
        const imageTarget = root.querySelector("[data-hero-image]");
        const headlineLines = root.querySelectorAll("[data-hero-headline-line]");
        const metaTargets = root.querySelectorAll("[data-hero-meta]");

        if (imageTarget) {
          gsap.from(imageTarget, {
            opacity: 0,
            duration: 0.75,
            ease: "power2.out",
            clearProps: "opacity",
          });
        }

        if (headlineLines.length > 0) {
          gsap.from(headlineLines, {
            yPercent: 100,
            opacity: 0,
            duration: 0.58,
            stagger: 0.07,
            delay: 0.06,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }

        if (metaTargets.length > 0) {
          gsap.from(metaTargets, {
            y: 10,
            opacity: 0,
            duration: 0.5,
            stagger: 0.06,
            delay: 0.14,
            ease: "power2.out",
            clearProps: "transform,opacity",
          });
        }
      }, root);
    } catch {
      const targets = root.querySelectorAll(
        "[data-hero-image], [data-hero-headline-line], [data-hero-meta]"
      );
      targets.forEach((el) => {
        el.style.opacity = "";
        el.style.transform = "";
      });
    }

    return () => {
      if (ctx) {
        ctx.revert();
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full">
      {children}
    </div>
  );
}
