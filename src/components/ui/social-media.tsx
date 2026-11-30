import React from "react";
import { cn } from "@/src/lib/utils";

export interface SocialItem {
  href: string;
  ariaLabel: string;
  tooltip: string;
  svgUrl?: string;
  icon?: React.ReactNode;
  color: string;
}

export interface SocialTooltipProps extends React.HTMLAttributes<HTMLUListElement> {
  items: SocialItem[];
}

const SocialTooltip = React.forwardRef<HTMLUListElement, SocialTooltipProps>(
  ({ className, items, ...props }, ref) => {
    const baseIconStyles =
      "relative flex items-center justify-center w-11 h-11 rounded-full bg-white border border-[#E5E7EB]/85 shadow-[0_6px_18px_rgba(26,37,48,0.05)] overflow-hidden transition-all duration-300 ease-in-out group-hover:border-transparent group-hover:-translate-y-0.5 group-hover:shadow-[0_10px_24px_rgba(26,37,48,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B6BF3]";
    const baseGraphicStyles =
      "relative z-10 w-5 h-5 text-[#1A2530] transition-colors duration-300 ease-in-out group-hover:text-white";
    const baseFilledStyles =
      "absolute bottom-0 left-0 w-full h-0 transition-all duration-300 ease-in-out group-hover:h-full";
    const baseTooltipStyles =
      "pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 text-[11.5px] font-semibold text-white whitespace-nowrap rounded-lg shadow-[0_6px_16px_rgba(26,37,48,0.16)] opacity-0 invisible transition-all duration-300 ease-in-out group-hover:opacity-100 group-hover:visible group-hover:-top-11";

    return (
      <ul
        ref={ref}
        className={cn("flex flex-wrap items-center justify-center gap-3.5", className)}
        {...props}
      >
        {items.map((item, index) => (
          <li key={item.ariaLabel + index} className="relative group">
            <a
              href={item.href}
              aria-label={item.ariaLabel}
              className={cn(baseIconStyles)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div
                aria-hidden="true"
                className={cn(baseFilledStyles)}
                style={{ backgroundColor: item.color }}
              />
              {item.icon ? (
                <span className={cn(baseGraphicStyles, "flex items-center justify-center")}>
                  {item.icon}
                </span>
              ) : item.svgUrl ? (
                <img
                  src={item.svgUrl}
                  alt={item.ariaLabel}
                  referrerPolicy="no-referrer"
                  className={cn(baseGraphicStyles, "object-contain")}
                />
              ) : null}
            </a>
            <div
              role="tooltip"
              className={cn(baseTooltipStyles)}
              style={{ backgroundColor: item.color }}
            >
              {item.tooltip}
            </div>
          </li>
        ))}
      </ul>
    );
  }
);

SocialTooltip.displayName = "SocialTooltip";

export { SocialTooltip };

export default SocialTooltip;
