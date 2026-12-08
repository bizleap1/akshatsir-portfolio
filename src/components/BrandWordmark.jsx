import Link from "next/link";

export function BrandWordmarkText({ className = "" }) {
  return (
    <span
      className={`inline-flex flex-col items-end text-right font-sans font-bold uppercase leading-[0.9] tracking-[-0.03em] text-[#F4F1EB] ${className}`.trim()}
    >
      <span className="block">AKSHAT</span>
      <span className="sr-only"> </span>
      <span className="block">SONI</span>
    </span>
  );
}

export default function BrandWordmark({
  href = "/",
  ariaLabel = "Akshat Soni — Home",
  size = "hero",
  className = "",
}) {
  const sizeClasses =
    size === "compact"
      ? "text-[20px] xl:text-[22px]"
      : "text-[22px] sm:text-[24px] lg:text-[28px] xl:text-[30px]";

  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={`inline-flex min-h-[44px] shrink-0 items-center py-1 transition-opacity duration-[250ms] ease-out hover:opacity-80 focus-visible:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A900] motion-reduce:transition-none ${className}`.trim()}
    >
      <BrandWordmarkText className={sizeClasses} />
    </Link>
  );
}
