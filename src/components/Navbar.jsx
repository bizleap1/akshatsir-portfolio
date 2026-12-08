import { SITE_NAVIGATION } from "@/config/navigation";
import BrandWordmark from "@/components/BrandWordmark";
import DesktopNav from "@/components/DesktopNav";
import MobileMenu from "@/components/MobileMenu";

export default function Navbar() {
  const { brand, links, cta } = SITE_NAVIGATION;

  return (
    <>
      {/* Mobile & tablet overlaid transparent header */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-40 w-full bg-transparent lg:hidden">
        <div className="mx-auto flex max-w-[1360px] items-start justify-between gap-6 px-5 pt-5 sm:px-6 sm:pt-6">
          <BrandWordmark
            href={brand.href}
            ariaLabel={brand.ariaLabel}
            className="pointer-events-auto"
          />

          <div className="pointer-events-auto">
            <MobileMenu links={links} letsTalk={cta.letsTalk} />
          </div>
        </div>
      </header>

      {/* Desktop in-hero vertical navigation + sticky compact horizontal header */}
      <DesktopNav brand={brand} links={links} letsTalk={cta.letsTalk} />
    </>
  );
}
