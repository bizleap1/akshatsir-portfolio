import Image from "next/image";
import akshatHero from "../../public/images/akshat-hero.png";
import { SITE_NAVIGATION } from "@/config/navigation";
import { ActionControl } from "@/components/ActionControl";
import HeroReveal from "@/components/HeroReveal";

export default function HeroSection() {
  const { cta } = SITE_NAVIGATION;

  return (
    <HeroReveal>
      <section
        id="hero-section"
        aria-labelledby="hero-heading"
        className="relative flex w-full flex-col justify-end overflow-hidden bg-[#050505] md:min-h-[min(100svh,760px)] lg:min-h-svh"
      >
        {/* Continuous full-bleed photographic portrait */}
        <div
          data-hero-image
          className="absolute inset-0 h-full w-full overflow-hidden bg-[#050505]"
        >
          <Image
            src={akshatHero}
            alt="Akshat Soni, Co-Founder and CEO of Bizleap"
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-[50%_15%] lg:object-top"
          />

          {/* Smooth bottom gradient on mobile/tablet starting at ~65% height; preserves face & blazer detail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,transparent_65%,rgba(5,5,5,0.48)_82%,rgba(5,5,5,0.92)_100%)] lg:hidden"
          />

          {/* Subtle local bottom & edge contrast scrims on desktop only where copy sits */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[48%] bg-gradient-to-t from-[#050505]/90 via-[#050505]/40 to-transparent lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-[36%] bg-gradient-to-r from-[#050505]/40 via-[#050505]/10 to-transparent lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-[32%] bg-gradient-to-l from-[#050505]/40 via-[#050505]/10 to-transparent lg:block"
          />
        </div>

        {/* Lower editorial content layer */}
        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pt-[clamp(300px,78vw,360px)] pb-9 sm:px-6 md:pt-28 md:pb-10 lg:px-12 lg:pt-28 lg:pb-11 xl:pb-14">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            {/* Lower-left: designation + condensed 3-line display headline */}
            <div className="min-w-0">
              <p
                data-hero-meta
                className="mb-2.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#F4F1EB]/80 sm:mb-3 sm:text-[12px] lg:mb-6 lg:text-[15px] lg:text-[#B8B6B2] xl:text-[16px]"
              >
                CO-FOUNDER &amp; CEO, BIZLEAP
              </p>

              <h1
                id="hero-heading"
                className="font-display text-[clamp(2.5rem,11.2vw,3.125rem)] font-semibold uppercase leading-[0.91] tracking-[-0.015em] text-[#F4F1EB] md:text-[3.25rem] lg:text-[clamp(4.4rem,5.85vw,6.05rem)]"
              >
                <span className="block overflow-hidden pb-[0.04em] -mb-[0.04em]">
                  <span data-hero-headline-line className="block">
                    SALES.
                  </span>
                </span>
                <span className="sr-only"> </span>
                <span className="block overflow-hidden pb-[0.04em] -mb-[0.04em]">
                  <span data-hero-headline-line className="block">
                    MARKETING.
                  </span>
                </span>
                <span className="sr-only"> </span>
                <span className="block overflow-hidden pb-[0.04em] -mb-[0.04em]">
                  <span data-hero-headline-line className="block">
                    BUSINESS GROWTH.
                  </span>
                </span>
              </h1>
            </div>

            {/* Lower-right (desktop) / below headline (mobile): plain-text CTA */}
            <div
              data-hero-meta
              className="flex flex-col items-start lg:items-end lg:pb-2"
            >
              <ActionControl item={cta.letsTalk} variant="primary" />
            </div>
          </div>
        </div>
      </section>
    </HeroReveal>
  );
}
