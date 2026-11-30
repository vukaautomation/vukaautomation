import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { VUKA_EASE } from './MotionReveal';
import { InteractiveGlobe } from './ui/interactive-globe';

interface HeroProps {
  onSeeHowItWorks: () => void;
}

export function Hero({ onSeeHowItWorks }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const glowDriftTop = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const glowDriftBottom = useTransform(scrollYProgress, [0, 1], [0, -48]);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#F9F6F0] border-b border-[#E5E7EB]"
    >
      <div
        className="absolute inset-0 hero-dot-grid opacity-90 pointer-events-none"
        aria-hidden="true"
      />

      {/* Interactive Globe as absolute full-bleed background layer behind header */}
      <div
        aria-hidden="true"
        className="absolute right-[-10%] sm:right-[-4%] lg:right-[2%] top-1/2 -translate-y-1/2 w-[520px] sm:w-[620px] md:w-[720px] aspect-square opacity-30 lg:opacity-40 pointer-events-auto z-0"
      >
        <InteractiveGlobe size={720} />
      </div>

      <motion.div
        style={prefersReduced ? undefined : { y: glowDriftTop }}
        className="absolute -top-[220px] -right-[180px] w-[640px] h-[640px] rounded-full bg-[radial-gradient(closest-side,rgba(91,141,239,0.05),transparent)] pointer-events-none z-0"
        aria-hidden="true"
      />
      <motion.div
        style={prefersReduced ? undefined : { y: glowDriftBottom }}
        className="absolute -bottom-[240px] -left-[180px] w-[620px] h-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(245,158,11,0.05),transparent)] pointer-events-none z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-4 md:px-6 pt-12 md:pt-16 pb-14 md:pb-18 pointer-events-none">
        <div className="text-center max-w-[820px] mx-auto">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.04, ease: VUKA_EASE }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-[#E5E7EB] shadow-[0_6px_22px_rgba(26,37,48,0.04)]"
          >
            <span className="w-2 h-2 rounded-full bg-[#111827]" aria-hidden="true" />
            <span className="text-[11.5px] md:text-[12px] font-bold tracking-[0.14em] uppercase text-[#111827]">
              INTELLIGENT BUSINESS SYSTEMS
            </span>
          </motion.div>

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease: VUKA_EASE }}
            className="font-display mt-5 text-[36px] sm:text-[48px] md:text-[60px] leading-[1.06] tracking-[-0.03em] font-extrabold text-[#1A2530]"
          >
            Take a breath.
            <br className="hidden sm:block" />{' '}
            <span className="text-[#5B8DEF]">
              Let automation handle the busywork.
            </span>
          </motion.h1>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.22, ease: VUKA_EASE }}
            className="mt-6 max-w-[680px] mx-auto space-y-3"
          >
            <div>
              <span className="inline-block rounded-xl bg-[#FEF3C7] border border-[#FCD34D]/80 px-4 py-1.5 text-[15px] md:text-[16.5px] font-semibold text-[#1A2530] shadow-[0_6px_20px_rgba(245,158,11,0.14)]">
                save 15+ hours a week to manual Admin and Operations.
              </span>
            </div>
            <p className="text-[16px] md:text-[18px] leading-[1.65] text-[#4B5563]">
              We design intelligent systems that connect your business, eliminate repetitive work, and streamline operations — without the enterprise price tag — so your team can focus on growth.
            </p>
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.32, ease: VUKA_EASE }}
            className="mt-7 flex flex-col items-center justify-center pointer-events-auto"
          >
            <div className="relative group inline-flex flex-col items-center">
              <button
                type="button"
                onClick={onSeeHowItWorks}
                className="relative z-10 h-[50px] px-8 rounded-xl bg-[#2B6BF3] hover:bg-[#1E56D0] text-white font-semibold text-[15px] shadow-[0_10px_28px_rgba(43,107,243,0.24)] group-hover:-translate-y-[3px] group-hover:shadow-[0_16px_36px_rgba(43,107,243,0.32)] transition-all duration-500 vuka-ease inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B6BF3]"
              >
                <span>Book a Free Discovery Call</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-500 vuka-ease group-hover:translate-x-1.5" />
              </button>
              <div
                aria-hidden="true"
                className="mt-2 h-2 w-36 rounded-full bg-[#1A2530]/10 blur-[10px] transition-all duration-500 vuka-ease group-hover:scale-x-95 group-hover:opacity-65"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
