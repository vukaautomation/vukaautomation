import { buttonVariants } from "@/src/components/ui/button";
import { Label } from "@/src/components/ui/label";
import { Switch } from "@/src/components/ui/switch";
import { cn } from "@/src/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { Check, Star } from "lucide-react";
import { useRef, useState } from "react";
import confetti from "canvas-confetti";

const formatZarPrice = (value: string) => {
  const num = Number(value);
  if (Number.isNaN(num)) return `R${value}`;
  return `R${new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(num)}`;
};

export interface PricingPlan {
  name: string;
  price: string;
  yearlyPrice: string;
  pricePrefix?: string;
  period: string;
  billingNoteStandard: string;
  billingNoteBundled: string;
  features: string[];
  description: string;
  buttonText: string;
  href: string;
  isPopular: boolean;
}

interface PricingProps {
  plans: PricingPlan[];
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function Pricing({
  plans,
  eyebrow = "Start Here",
  title = "Clear ways to start building",
  description = "Pick the stage your operations need right now — transparent pricing, full ownership, zero surprises.",
}: PricingProps) {
  const [isStandard, setIsStandard] = useState(true);
  const switchRef = useRef<HTMLButtonElement>(null);

  const handleToggle = (checked: boolean) => {
    setIsStandard(!checked);
    if (checked && switchRef.current) {
      const rect = switchRef.current.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      confetti({
        particleCount: 45,
        spread: 55,
        origin: {
          x: x / window.innerWidth,
          y: y / window.innerHeight,
        },
        colors: ["#2B6BF3", "#F59E0B", "#8CA4D6", "#1A2530"],
        ticks: 180,
        gravity: 1.2,
        decay: 0.94,
        startVelocity: 28,
        shapes: ["circle"],
      });
    }
  };

  return (
    <div className="mx-auto max-w-[920px] px-4 md:px-6">
      <div className="text-center space-y-2 mb-6">
        <p className="text-[11.5px] font-bold tracking-[0.14em] uppercase text-[#5B8DEF]">
          {eyebrow}
        </p>
        <h2 className="font-display text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] text-[#1A2530] leading-[1.12]">
          {title}
        </h2>
        <p className="text-[#4B5563] text-[14px] md:text-[15px] max-w-[540px] mx-auto leading-[1.6] whitespace-pre-line">
          {description}
        </p>
      </div>

      {/* Compact Bundle Toggle */}
      <div className="flex items-center justify-center gap-2.5 mb-7">
        <span
          className={cn(
            "text-[12.5px] font-semibold transition-colors",
            isStandard ? "text-[#1A2530]" : "text-[#64748B]"
          )}
        >
          Standard
        </span>
        <Label className="inline-flex items-center cursor-pointer">
          <Switch
            ref={switchRef}
            checked={!isStandard}
            onCheckedChange={handleToggle}
            aria-label="Toggle annual care bundle discount"
          />
        </Label>
        <span
          className={cn(
            "text-[12.5px] font-semibold transition-colors",
            !isStandard ? "text-[#1A2530]" : "text-[#64748B]"
          )}
        >
          Annual Bundle{" "}
          <span className="text-[#2B6BF3] font-bold">(Save 20%)</span>
        </span>
      </div>

      {/* Balanced 3-Column Offer Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        {plans.map((plan, index) => {
          const activeAmount = formatZarPrice(
            isStandard ? plan.price : plan.yearlyPrice
          );

          return (
            <motion.div
              key={plan.name}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
              }}
              className={cn(
                "rounded-2xl p-6 bg-white text-center flex flex-col justify-between relative transition-all duration-300",
                plan.isPopular
                  ? "border border-[#BFDBFE] ring-2 ring-[#5B8DEF]/25 shadow-[0_16px_42px_rgba(91,141,239,0.11)] md:-translate-y-1.5 z-10"
                  : "border border-[#E5E7EB]/75 shadow-[0_10px_34px_rgba(26,37,48,0.04)] hover:border-[#BFDBFE] z-0"
              )}
            >
              {plan.isPopular && (
                <div className="absolute -top-3 right-4 bg-[#F59E0B] text-white py-0.5 px-2.5 rounded-lg flex items-center gap-1 shadow-[0_4px_12px_rgba(245,158,11,0.28)]">
                  <Star className="h-3 w-3 fill-current" />
                  <span className="text-[10px] font-bold tracking-[0.06em] uppercase">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="flex-1 flex flex-col">
                <p className="font-display text-[14px] font-extrabold tracking-[0.015em] text-[#1A2530]">
                  {plan.name}
                </p>

                <div className="mt-3.5 flex flex-wrap items-baseline justify-center gap-x-1.5 gap-y-0.5">
                  {plan.pricePrefix && (
                    <span className="text-[12px] font-semibold text-[#64748B]">
                      {plan.pricePrefix}
                    </span>
                  )}
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={activeAmount}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="font-display font-mono-tabular tabular-nums text-[32px] font-extrabold tracking-[-0.025em] text-[#1A2530] leading-none"
                    >
                      {activeAmount}
                    </motion.span>
                  </AnimatePresence>
                  {plan.period && (
                    <span className="text-[12.5px] font-medium text-[#64748B]">
                      {plan.period}
                    </span>
                  )}
                </div>

              <p className="mt-1 text-[10.5px] font-medium text-[#8CA4D6]">
                {isStandard ? plan.billingNoteStandard : plan.billingNoteBundled}
              </p>

              <p className="mt-3 text-[12px] leading-[1.55] text-[#4B5563]">
                {plan.description}
              </p>

              <hr className="w-full my-3.5 border-[#E5E7EB]" />

              <ul className="gap-2 flex flex-col text-left">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-[#2B6BF3] mt-0.5 shrink-0" />
                    <span className="text-[12px] leading-[1.45] text-[#374151]">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 pt-1">
              <a
                href={plan.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({
                    variant: plan.isPopular ? "default" : "outline",
                    size: "sm",
                  }),
                  "w-full h-10 rounded-xl text-[12.5px] font-semibold transition-all duration-300",
                  plan.isPopular
                    ? "bg-[#2B6BF3] hover:bg-[#1E56D0] text-white shadow-[0_8px_22px_rgba(43,107,243,0.22)]"
                    : "bg-[#F9F6F0] text-[#1A2530] border-[#E5E7EB] hover:bg-[#2B6BF3] hover:text-white hover:border-[#2B6BF3]"
                )}
              >
                {plan.buttonText}
              </a>
            </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
