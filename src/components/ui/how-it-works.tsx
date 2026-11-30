import React from 'react';
import { LazyMotion, domAnimation, m, useReducedMotion } from 'motion/react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface CardProps {
  number: string;
  title: string;
  description: string;
  icon?: LucideIcon;
  colorTheme?: 'orange' | 'blue' | 'purple';
  className?: string;
  rotate?: string;
  colors?: {
    bg: string;
    text: string;
    border: string;
  };
}

const Pin = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M16 3a1 1 0 0 1 .117 1.993l-.117 .007v4.764l1.894 3.789a1 1 0 0 1 .1 .331l.006 .116v2a1 1 0 0 1 -.883 .993l-.117 .007h-4v4a1 1 0 0 1 -1.993 .117l-.007 -.117v-4h-4a1 1 0 0 1 -.993 -.883l-.007 -.117v-2a1 1 0 0 1 .06 -.34l.046 -.107l1.894 -3.791v-4.762a1 1 0 0 1 -.117 -1.993l.117 -.007h8z" />
  </svg>
);

const Card = ({
  number,
  title,
  description,
  icon: Icon,
  colorTheme = 'blue',
  className,
  rotate,
  colors: customColors,
}: CardProps) => {
  const defaultBgColors = {
    orange: 'bg-[#FFF8EC]',
    blue: 'bg-[#EEF5FD]',
    purple: 'bg-[#F3F1FE]',
  };
  const defaultTextColors = {
    orange: 'text-[#D97706]',
    blue: 'text-[#2B6BF3]',
    purple: 'text-[#5B4BE7]',
  };
  const defaultBorderColors = {
    orange: 'border-[#FDE6BD]',
    blue: 'border-[#D4E2F7]',
    purple: 'border-[#DDD8FC]',
  };

  const bgColor = customColors?.bg || defaultBgColors[colorTheme];
  const textColor = customColors?.text || defaultTextColors[colorTheme];
  const borderColor = customColors?.border || defaultBorderColors[colorTheme];

  return (
    <div
      className={cn(
        'group relative w-full max-w-[360px] md:max-w-none h-full mx-auto transition-all duration-350 vuka-ease hover:z-30 md:hover:scale-[1.03] hover:-translate-y-1.5 hover:rotate-0',
        rotate,
        className
      )}
    >
      <div className="bg-white p-2.5 rounded-[24px] h-full flex flex-col shadow-[0_12px_34px_rgba(26,37,48,0.055)] group-hover:shadow-[0_20px_44px_rgba(26,37,48,0.09)] border border-[#E5E7EB] transition-shadow duration-350">
        <div className="relative flex items-center justify-center pt-1 pb-2.5 shrink-0">
          <Pin className={cn('w-6 h-6 drop-shadow-xs transition-transform duration-350 group-hover:scale-110', textColor)} />
        </div>
        <div
          className={cn(
            bgColor,
            'border',
            borderColor,
            'rounded-[16px] p-5 md:p-6 flex-1 flex flex-col relative overflow-hidden'
          )}
        >
          <div className="flex items-center justify-between gap-3 mb-4">
            <span
              className={cn(
                textColor,
                'font-mono-tabular text-[34px] leading-none font-semibold tracking-[-0.03em]'
              )}
            >
              {number}
            </span>
            {Icon && (
              <span
                className={cn(
                  'w-10 h-10 rounded-xl bg-white/95 border grid place-items-center shrink-0 shadow-[0_2px_8px_rgba(0,0,0,0.04)]',
                  borderColor,
                  textColor
                )}
              >
                <Icon className="w-5 h-5" />
              </span>
            )}
          </div>
          <h3 className="font-display text-[18.5px] md:text-[19px] font-extrabold text-[#1A2530] leading-[1.26] tracking-[-0.015em] mb-2.5">
            {title}
          </h3>
          <p className="text-[#4B5563] text-[13.5px] md:text-[14px] leading-[1.62]">{description}</p>
        </div>
      </div>
    </div>
  );
};

export interface Step {
  title: string;
  description: string;
  icon?: LucideIcon;
  colorTheme?: 'orange' | 'blue' | 'purple';
  colors?: {
    bg: string;
    text: string;
    border: string;
  };
}

export interface StepPosition {
  className?: string;
  rotate?: string;
}

export interface HowItWorksProps {
  features?: Step[];
  className?: string;
  stepPositions?: StepPosition[];
}

const DEFAULT_STEP_POSITIONS: StepPosition[] = [
  { rotate: 'md:-rotate-[2deg]', className: 'z-10' },
  { rotate: 'md:rotate-[0.75deg]', className: 'md:-translate-y-1.5 z-20' },
  { rotate: 'md:rotate-[2deg]', className: 'z-10' },
];

export default function HowItWorks({
  features,
  className,
  stepPositions = DEFAULT_STEP_POSITIONS,
}: HowItWorksProps) {
  const prefersReduced = useReducedMotion();

  const defaultFeatures: Step[] = [
    {
      title: 'Create Account',
      description:
        'Sign up in minutes. Enter your details and verify your email to get started.',
      colorTheme: 'orange',
    },
    {
      title: 'Verify Identity',
      description:
        'Complete your profile verification to ensure secure transactions and compliance.',
      colorTheme: 'blue',
    },
    {
      title: 'Select Plan',
      description:
        'Choose from a variety of automation modules tailored to your operational goals.',
      colorTheme: 'purple',
    },
  ];

  const data = features && features.length > 0 ? features : defaultFeatures;

  return (
    <LazyMotion features={domAnimation}>
      <div
        className={cn(
          'relative grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch pt-3 pb-2',
          className
        )}
      >
        {data.map((step, index) => {
          const pos = stepPositions[index % stepPositions.length] || {};
          return (
            <m.div
              key={step.title}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={cn('flex h-full', pos.className)}
            >
              <Card
                number={String(index + 1).padStart(2, '0')}
                title={step.title}
                description={step.description}
                icon={step.icon}
                colorTheme={step.colorTheme || 'blue'}
                colors={step.colors}
                rotate={pos.rotate}
              />
            </m.div>
          );
        })}
      </div>
    </LazyMotion>
  );
}
