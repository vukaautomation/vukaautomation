import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { FAQ_ITEMS } from '../data/vukaData';
import { RevealBlock, RevealItem, VUKA_EASE } from './MotionReveal';
import { About3 } from './ui/about-3';

export function FaqAndFounderSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  return (
    <>
      {/* FAQ */}
      <section id="faq-section" className="bg-[#F9F6F0] py-12 md:py-16 border-b border-[#E5E7EB]/65">
        <div className="mx-auto max-w-[860px] px-4 md:px-6">
          <RevealBlock y={22}>
            <div className="text-center max-w-[560px] mx-auto">
              <p className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#5B8DEF]">FAQ</p>
              <h2 className="font-display mt-2 text-[30px] md:text-[38px] font-extrabold text-[#1A2530] tracking-[-0.025em]">
                Frequently asked questions
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#4B5563]">
                Straight answers on timelines, data, pricing, and who we work with.
              </p>
            </div>
          </RevealBlock>

          <div className="mt-7 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <RevealItem key={item.q} index={idx}>
                  <div
                    className={`relative rounded-2xl transition-all duration-350 vuka-ease ${
                      isOpen
                        ? 'bg-white border border-[#BFDBFE] ring-2 ring-[#5B8DEF]/20 shadow-[0_14px_36px_rgba(26,37,48,0.06)]'
                        : 'bg-white border border-[#E5E7EB]/75 shadow-[0_8px_28px_rgba(26,37,48,0.035)] hover:border-[#BFDBFE]/80'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B8DEF] rounded-2xl"
                    >
                      <span className="flex items-baseline gap-3 min-w-0">
                        <span className="font-mono-tabular text-[11px] font-bold text-[#6B85B3] shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display font-bold text-[15px] text-[#1A2530]">
                          {item.q}
                        </span>
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full border grid place-items-center shrink-0 transition-all duration-300 vuka-ease ${
                          isOpen
                            ? 'bg-[#EAF1FE] text-[#1E4DB7] border-[#BFDBFE] rotate-180'
                            : 'bg-[#F9F6F0] text-[#5B8DEF] border-[#E5E7EB]/80'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.34, ease: VUKA_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-5 pl-[52px] text-[14.5px] leading-[1.7] text-[#4B5563]">
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </RevealItem>
              );
            })}
          </div>
        </div>
      </section>

      {/* Meet Rockie Showcase */}
      <About3
        id="founder"
        title="Meet Rockie"
        mainImage={{
          src: '/images/founder-rockie.jpg',
          alt: 'Rockie — Founder of Vuka Automation',
          caption: 'SMART IT & SYSTEM ARCHITECT',
          className: 'object-[58%_16%]',
        }}
        breakout={{
          title: 'Direct Architect Access',
          description:
            "Pretoria-based Smart IT Architect. I engineer intelligent, AI-powered operational ecosystems that replace manual work for South African businesses — from custom databases to automated workflows.\n\nWhen you message us on WhatsApp, you're talking directly to Rockie — the architect who designs, builds, and ships your systems.",
          buttonText: 'Talk to Rockie on WhatsApp',
          buttonUrl:
            "https://wa.me/27714443601?text=Hi%20Rockie%2C%20I'd%20like%20to%20automate%20my%20business.",
        }}
        companies={[]}
        achievementsTitle="Built for Calm, Measurable Operations"
        achievementsDescription="Every system is built inside your own accounts with clear documentation, rapid pilot delivery, and zero vendor lock-in."
        achievements={[
          { label: 'Hours Saved Weekly', value: '15+' },
          { label: 'Working Pilot Delivery', value: '7 Days' },
          { label: 'Code & IP Ownership', value: '100%' },
          { label: 'Automated Monitoring', value: '24/7' },
        ]}
      />
    </>
  );
}
