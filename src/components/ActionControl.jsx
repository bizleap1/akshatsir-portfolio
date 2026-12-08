import Link from "next/link";

function isExternalHref(href) {
  return (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  );
}

/**
 * Renders either an active Next.js Link / external anchor (when `href` exists)
 * or a non-navigating accessible element (when `href` is null).
 */
export function NavItem({
  item,
  isActive = false,
  className = "",
  activeClassName = "",
  inactiveClassName = "",
  onNavigate,
  children,
}) {
  const labelContent = children ?? item.label;

  if (!item.href) {
    return (
      <span
        aria-disabled="true"
        className={`${className} ${inactiveClassName}`.trim()}
      >
        {labelContent}
      </span>
    );
  }

  if (isExternalHref(item.href)) {
    return (
      <a
        href={item.href}
        target={item.href.startsWith("http") ? "_blank" : undefined}
        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
        onClick={onNavigate}
        className={`${className} ${activeClassName}`.trim()}
      >
        {labelContent}
      </a>
    );
  }

  return (
    <Link
      href={item.href}
      aria-current={isActive ? "page" : undefined}
      onClick={onNavigate}
      className={`${className} ${activeClassName}`.trim()}
    >
      {labelContent}
    </Link>
  );
}

/**
 * Renders a plain editorial text CTA (active Link/anchor when `item.href` exists,
 * or non-navigating accessible control when unconfigured) with a 250ms
 * left-to-right underline hover, keyboard focus indicator, and comfortable mobile tap area.
 */
export function ActionControl({
  item,
  variant = "primary",
  size = "md",
  className = "",
  children,
  onNavigate,
}) {
  let sizeClasses;
  if (variant === "verticalNav") {
    sizeClasses =
      "py-0.5 text-[16px] xl:text-[17px] font-normal leading-none tracking-[0.01em] text-[#F4F1EB]/90 hover:text-[#F4F1EB] focus-visible:text-[#F4F1EB]";
  } else if (variant === "stickyNav") {
    sizeClasses =
      "py-0.5 text-[14px] font-normal leading-none tracking-[0.01em]";
  } else if (variant === "nav" || size === "sm") {
    sizeClasses =
      "min-h-[44px] lg:min-h-0 py-2 text-xs font-medium uppercase tracking-[0.08em]";
  } else {
    sizeClasses =
      "min-h-[44px] lg:min-h-0 py-2 lg:py-1 text-[16px] lg:text-[17px] font-medium uppercase tracking-[0.06em]";
  }

  const baseClasses =
    "cta-text-link inline-flex items-center bg-transparent border-0 px-0 text-[#F4F1EB] whitespace-nowrap transition-colors duration-[250ms] ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A900]";

  const resolvedClassName = `${baseClasses} ${sizeClasses} ${className}`.trim();
  const content = (
    <span className="cta-underline-label">{children ?? item.label}</span>
  );

  if (!item.href) {
    return (
      <button
        type="button"
        aria-disabled="true"
        className={`${resolvedClassName} cursor-pointer`}
      >
        {content}
      </button>
    );
  }

  if (isExternalHref(item.href)) {
    return (
      <a
        href={item.href}
        target={item.href.startsWith("http") ? "_blank" : undefined}
        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
        onClick={onNavigate}
        className={resolvedClassName}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={item.href} onClick={onNavigate} className={resolvedClassName}>
      {content}
    </Link>
  );
}
