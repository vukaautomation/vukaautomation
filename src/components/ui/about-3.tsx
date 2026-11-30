import { MessageCircle } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";

export interface About3Props {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  mainImage?: {
    src: string;
    alt: string;
    caption?: string;
    className?: string;
  };
  secondaryImage?: {
    src: string;
    alt: string;
    caption?: string;
    className?: string;
  };
  breakout?: {
    src?: string;
    alt?: string;
    title?: string;
    description?: string;
    buttonText?: string;
    buttonUrl?: string;
  };
  companiesTitle?: string;
  companies?: Array<{
    src: string;
    alt: string;
  }>;
  achievementsTitle?: string;
  achievementsDescription?: string;
  achievements?: Array<{
    label: string;
    value: string;
  }>;
}

const defaultCompanies: Array<{ src: string; alt: string }> = [];

const defaultAchievements = [
  { label: "Hours Saved Weekly", value: "15+" },
  { label: "Working Pilot Delivery", value: "7 Days" },
  { label: "Code & IP Ownership", value: "100%" },
  { label: "Automated Monitoring", value: "24/7" },
];

export const About3 = ({
  id,
  eyebrow,
  title = "Meet Rockie",
  description,
  mainImage = {
    src: "/images/founder-rockie.jpg",
    alt: "Rockie — Founder and Smart IT Architect at Vuka Automation",
    caption: "SMART IT & SYSTEM ARCHITECT",
    className: "object-[50%_15%]",
  },
  secondaryImage,
  breakout = {
    title: "Direct Architect Access",
    description:
      "Pretoria-based Smart IT Architect. I engineer intelligent, AI-powered operational ecosystems that replace manual work for South African businesses — from custom databases to automated workflows.\n\nWhen you message us on WhatsApp, you're talking directly to Rockie — the architect who designs, builds, and ships your systems.",
    buttonText: "Talk to Rockie on WhatsApp",
    buttonUrl:
      "https://wa.me/27714443601?text=Hi%20Rockie%2C%20I'd%20like%20to%20automate%20my%20business.",
  },
  companiesTitle = "Trusted by South African teams",
  companies = defaultCompanies,
  achievementsTitle = "Built for Calm, Measurable Operations",
  achievementsDescription = "Every system is built inside your own accounts with clear documentation, rapid pilot delivery, and zero vendor lock-in.",
  achievements = defaultAchievements,
}: About3Props = {}) => {
  const hasSecondaryImage = Boolean(secondaryImage?.src);
  const breakoutParagraphs = breakout.description
    ? breakout.description.split("\n\n").filter(Boolean)
    : [];

  return (
    <section
      id={id}
      className="bg-[#F9F6F0] py-12 md:py-16 border-b border-[#E5E7EB]/65 overflow-hidden"
    >
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        {/* Clean Editorial Header */}
        <div
          className={cn(
            "mb-6 md:mb-7 text-center md:text-left",
            description && "grid gap-4 md:grid-cols-12 md:items-end md:gap-8"
          )}
        >
          <div className={description ? "md:col-span-5" : undefined}>
            {eyebrow && (
              <p className="text-[11.5px] font-bold tracking-[0.14em] uppercase text-[#5B8DEF] mb-2">
                {eyebrow}
              </p>
            )}
            <h2 className="font-display text-[30px] sm:text-[34px] md:text-[38px] font-extrabold tracking-[-0.025em] leading-[1.1] text-[#1A2530] text-balance">
              {title}
            </h2>
          </div>
          {description && (
            <p className="md:col-span-7 text-[15px] md:text-[15.5px] leading-[1.7] text-[#4B5563]">
              {description}
            </p>
          )}
        </div>

        {/* Soft Bento Showcase */}
        {hasSecondaryImage && secondaryImage ? (
          <div className="grid gap-5 lg:grid-cols-3 lg:items-stretch">
            <div className="lg:col-span-2 relative overflow-hidden rounded-2xl bg-white border border-[#E5E7EB]/75 shadow-[0_10px_34px_rgba(26,37,48,0.045)] min-h-[240px] sm:min-h-[300px] lg:min-h-[420px]">
              <img
                src={mainImage.src}
                alt={mainImage.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className={cn(
                  "w-full h-full object-cover lg:absolute lg:inset-0",
                  mainImage.className
                )}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
              <div className="flex flex-col justify-center gap-3.5 rounded-2xl bg-[#F4F0E8]/90 border border-[#E5E7EB]/75 p-6 shadow-[0_8px_26px_rgba(26,37,48,0.03)]">
                {breakout.src && (
                  <div className="flex items-center">
                    <img
                      src={breakout.src}
                      alt={breakout.alt ?? "Logo"}
                      referrerPolicy="no-referrer"
                      className="h-9 w-auto object-contain"
                    />
                  </div>
                )}
                <div className="space-y-1.5">
                  <p className="font-display text-[18px] font-bold text-[#1A2530] leading-snug">
                    {breakout.title}
                  </p>
                  <p className="text-[14px] leading-[1.65] text-[#4B5563]">
                    {breakout.description}
                  </p>
                </div>
                {breakout.buttonText && breakout.buttonUrl && (
                  <Button
                    variant="outline"
                    className="mr-auto rounded-xl border-[#E5E7EB] bg-white text-[#1A2530] hover:bg-[#EAF1FE] hover:text-[#1E4DB7] hover:border-[#BFDBFE] font-semibold px-4 h-10 text-[13px] shadow-none transition-all gap-2 whitespace-nowrap shrink-0"
                    asChild
                  >
                    <a href={breakout.buttonUrl} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                      <span>{breakout.buttonText}</span>
                    </a>
                  </Button>
                )}
              </div>

              <div className="relative overflow-hidden rounded-2xl bg-white border border-[#E5E7EB]/75 h-[240px] sm:h-auto lg:h-[235px] shadow-[0_10px_34px_rgba(26,37,48,0.045)]">
                <img
                  src={secondaryImage.src}
                  alt={secondaryImage.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={cn(
                    "w-full h-full object-cover object-[50%_18%]",
                    secondaryImage.className
                  )}
                />
                {secondaryImage.caption && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A2530]/80 via-[#1A2530]/30 to-transparent px-4 pb-3.5 pt-10">
                    <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-white/95 truncate">
                      {secondaryImage.caption}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-[250px_minmax(0,1fr)] md:items-stretch">
            {/* Compact Left Column: Portrait + Dedicated Role Card */}
            <div className="mx-auto md:mx-0 w-[235px] sm:w-[250px] md:w-full flex flex-col gap-3">
              <div className="relative flex-1 min-h-[210px] h-[225px] md:h-auto overflow-hidden rounded-2xl bg-[#F4F0E8] border border-[#E5E7EB]/75 shadow-[0_8px_28px_rgba(26,37,48,0.04)]">
                <img
                  src={mainImage.src}
                  alt={mainImage.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={cn(
                    "w-full h-full object-cover md:absolute md:inset-0 object-[58%_15%] scale-[1.02] saturate-[0.9]",
                    mainImage.className
                  )}
                />
                {/* Soft warm edge blend to mute high-contrast marble corners */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_54%_42%,transparent_44%,rgba(244,240,232,0.52)_80%,rgba(244,240,232,0.9)_100%)]"
                />
              </div>

              {mainImage.caption && (
                <div className="rounded-xl bg-[#F4F0E8]/90 border border-[#E5E7EB]/75 px-3.5 py-2.5 text-center shadow-[0_6px_20px_rgba(26,37,48,0.03)]">
                  <p className="text-[10.5px] font-bold tracking-[0.1em] uppercase text-[#1A2530] whitespace-nowrap truncate">
                    {mainImage.caption}
                  </p>
                </div>
              )}
            </div>

            {/* Balanced Soft Warm Off-White Bio & Direct Access Card */}
            <div className="flex flex-col justify-center gap-4 rounded-2xl bg-[#F4F0E8]/90 border border-[#E5E7EB]/75 p-6 sm:p-7 shadow-[0_8px_26px_rgba(26,37,48,0.03)]">
              {breakout.src && (
                <div className="flex items-center justify-between gap-4">
                  <img
                    src={breakout.src}
                    alt={breakout.alt ?? "Logo"}
                    referrerPolicy="no-referrer"
                    className="h-9 w-auto object-contain"
                  />
                </div>
              )}

              <div className="space-y-1.5">
                {breakout.title && (
                  <h3 className="font-display text-[20px] sm:text-[22px] font-bold text-[#1A2530] tracking-[-0.015em] leading-snug">
                    {breakout.title}
                  </h3>
                )}
                <div className="space-y-2.5 text-[14.5px] sm:text-[15px] leading-[1.68] text-[#4B5563]">
                  {breakoutParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {breakout.buttonText && breakout.buttonUrl && (
                <div className="pt-0.5">
                  <Button
                    variant="outline"
                    className="rounded-xl border-[#E5E7EB] bg-white text-[#1A2530] hover:bg-[#EAF1FE] hover:text-[#1E4DB7] hover:border-[#BFDBFE] font-semibold px-5 h-10 text-[13.5px] shadow-[0_2px_10px_rgba(26,37,48,0.03)] transition-all gap-2.5 whitespace-nowrap shrink-0"
                    asChild
                  >
                    <a href={breakout.buttonUrl} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                      <span>{breakout.buttonText}</span>
                    </a>
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Optional Partner Logo Row */}
        {companies && companies.length > 0 && (
          <div className="py-10 md:py-12">
            <p className="text-center text-[13px] font-semibold uppercase tracking-[0.12em] text-[#6B85B3]">
              {companiesTitle}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-8">
              {companies.map((company, idx) => (
                <div className="flex items-center gap-3" key={company.src + idx}>
                  <img
                    src={company.src}
                    alt={company.alt}
                    referrerPolicy="no-referrer"
                    className="h-7 w-auto md:h-9 object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Signature Soft Muted Achievements Card */}
        <div className="relative mt-5 overflow-hidden rounded-2xl bg-[#F3EFE7]/85 border border-[#E5E7EB]/75 p-6 sm:p-7 md:p-8 shadow-[0_8px_26px_rgba(26,37,48,0.03)]">
          <div className="relative z-20 flex flex-col gap-1.5 text-center md:text-left">
            <h3 className="font-display text-[21px] sm:text-[24px] md:text-[28px] font-extrabold tracking-[-0.02em] text-[#1A2530]">
              {achievementsTitle}
            </h3>
            <p className="max-w-screen-sm text-[14px] md:text-[14.5px] leading-[1.65] text-[#4B5563]">
              {achievementsDescription}
            </p>
          </div>

          <div className="relative z-20 mt-5 pt-5 border-t border-[#1A2530]/[0.07] grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
            {achievements.map((item, idx) => (
              <div className="flex flex-col gap-1" key={item.label + idx}>
                <span className="font-display font-mono-tabular tabular-nums text-[28px] sm:text-[34px] md:text-[36px] font-extrabold tracking-[-0.03em] text-[#1A2530] leading-none">
                  {item.value}
                </span>
                <p className="text-[13px] font-medium text-[#4B5563]">{item.label}</p>
              </div>
            ))}
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-1 right-1 z-10 hidden h-full w-full bg-[linear-gradient(to_right,rgba(26,37,48,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(26,37,48,0.045)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:linear-gradient(to_bottom_right,#000,transparent,transparent)] md:block"
          />
        </div>
      </div>
    </section>
  );
};
