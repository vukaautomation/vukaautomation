import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const cardVariants = cva(
  'relative flex flex-col justify-between h-full w-full overflow-hidden rounded-[22px] p-8 md:p-9 bg-white border border-[#E5E7EB] shadow-[0_8px_30px_rgba(26,37,48,0.04)] transition-all duration-300 hover:shadow-[0_14px_36px_rgba(26,37,48,0.075)] hover:border-[#D1D5DB]',
  {
    variants: {
      gradient: {
        orange: 'bg-white',
        blue: 'bg-white',
        gray: 'bg-white',
        purple: 'bg-white',
        green: 'bg-white',
      },
    },
    defaultVariants: {
      gradient: 'gray',
    },
  }
);

export interface GradientCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  badgeText: string;
  badgeIcon?: React.ReactNode;
  badgeColor?: string;
  title: string;
  description: string;
  ctaText: string;
  ctaHref?: string;
  subtitleText?: string;
  onCtaClick?: () => void;
  isExpanded?: boolean;
  expandedContent?: React.ReactNode;
}

const GradientCard = React.forwardRef<HTMLDivElement, GradientCardProps>(
  (
    {
      className,
      gradient,
      badgeText,
      badgeIcon,
      badgeColor: _badgeColor,
      title,
      description,
      ctaText,
      ctaHref,
      subtitleText,
      onCtaClick,
      isExpanded = false,
      expandedContent,
      ...props
    },
    ref
  ) => {
    const prefersReduced = useReducedMotion();

    const cardAnimation = prefersReduced
      ? { rest: { y: 0 }, hover: { y: 0 } }
      : {
          rest: { y: 0 },
          hover: { y: -3 },
        };

    return (
      <motion.div
        variants={cardAnimation}
        initial="rest"
        whileHover="hover"
        animate="rest"
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="h-full w-full"
        ref={ref}
      >
        <div
          className={cn(
            cardVariants({ gradient }),
            isExpanded && 'border-[#5B8DEF] ring-1 ring-[#5B8DEF]/25',
            className
          )}
          {...props}
        >
          {/* Card Content */}
          <div className="relative z-10 flex flex-col h-full">
            {/* Soft Pill Badge with Minimal Line Icon */}
            <div className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold tracking-[0.06em] uppercase text-[#1A2530] w-fit">
              {badgeIcon && <span className="text-[#475569] shrink-0">{badgeIcon}</span>}
              <span>{badgeText}</span>
            </div>

            {/* Title and Description */}
            <div className="flex-grow">
              <h3 className="font-display text-[19px] md:text-[20px] font-bold text-[#1A2530] leading-[1.3] tracking-[-0.015em] mb-3">
                {title}
              </h3>
              <p className="text-[14.5px] leading-relaxed text-[#475569]">
                {description}
              </p>
            </div>

            {/* Footer / CTA */}
            <div className="mt-7 pt-5 border-t border-[#E5E7EB]">
              {subtitleText && (
                <p className="text-[13px] font-semibold text-[#2B6BF3] mb-3.5">
                  {subtitleText}
                </p>
              )}

              {onCtaClick ? (
                <button
                  type="button"
                  onClick={onCtaClick}
                  aria-expanded={isExpanded}
                  className="group/cta inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white hover:bg-[#F9F6F0] hover:border-[#5B8DEF] px-3.5 py-2 text-[13px] font-semibold text-[#1A2530] hover:text-[#2B6BF3] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B6BF3]"
                >
                  <span>{ctaText}</span>
                  <ArrowRight
                    className={cn(
                      'h-3.5 w-3.5 text-[#5B8DEF] transition-transform duration-200',
                      isExpanded ? 'rotate-90 text-[#2B6BF3]' : 'group-hover/cta:translate-x-1 group-hover/cta:text-[#2B6BF3]'
                    )}
                  />
                </button>
              ) : (
                <a
                  href={ctaHref || '#contact'}
                  className="group/cta inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white hover:bg-[#F9F6F0] hover:border-[#5B8DEF] px-3.5 py-2 text-[13px] font-semibold text-[#1A2530] hover:text-[#2B6BF3] transition-all duration-200"
                >
                  <span>{ctaText}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#5B8DEF] transition-transform duration-200 group-hover/cta:translate-x-1 group-hover/cta:text-[#2B6BF3]" />
                </a>
              )}

              <AnimatePresence initial={false}>
                {isExpanded && expandedContent && (
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 pt-3.5 border-t border-[#E5E7EB] text-[13.5px] leading-relaxed text-[#475569]">
                      {expandedContent}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }
);
GradientCard.displayName = 'GradientCard';

export { GradientCard, cardVariants };
