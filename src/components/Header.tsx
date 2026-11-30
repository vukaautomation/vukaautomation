import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { VUKA_EASE } from './MotionReveal';

interface HeaderProps {
  onNavigate: (id: string) => void;
}

const NAV_LINKS = [
  { id: 'solutions', label: 'Solutions', num: '01' },
  { id: 'tools', label: 'Integrations', num: '02' },
  { id: 'how-we-work', label: 'Process', num: '03' },
  { id: 'start-here', label: 'Pricing', num: '04' },
  { id: 'faq-section', label: 'FAQ', num: '05' },
  { id: 'contact', label: 'Contact', num: '06' },
];

export function Header({ onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNav = (id: string) => {
    const wasMobileOpen = mobileOpen;
    setMobileOpen(false);
    if (wasMobileOpen) {
      window.setTimeout(() => onNavigate(id), 180);
    } else {
      onNavigate(id);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-400 vuka-ease border-b ${
        scrolled
          ? 'bg-[#F9F6F0]/95 backdrop-blur-xl border-[#E5E7EB] shadow-[0_6px_24px_rgba(26,37,48,0.045)]'
          : 'bg-[#F9F6F0]/90 backdrop-blur-lg border-[#E5E7EB]'
      }`}
    >
      <div className="mx-auto max-w-[1240px] px-4 md:px-6 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center justify-center h-[50px] md:h-[54px] px-3.5 rounded-2xl bg-white/95 border border-[#E5E7EB]/85 shadow-[0_4px_16px_rgba(26,37,48,0.045)] hover:border-[#BFDBFE] hover:shadow-[0_8px_22px_rgba(43,107,243,0.11)] shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2B6BF3] transition-all duration-300 hover:-translate-y-0.5"
          aria-label="Vuka Automation home"
        >
          <img
            src="/images/vuka-logo.png"
            alt="Vuka Automation"
            className="h-10 md:h-11 w-auto object-contain -translate-y-[3px]"
          />
        </a>

        {/* Zone 2: Primary navigation links */}
        <nav
          className="hidden lg:flex items-center gap-6 xl:gap-8 text-[14px] font-medium text-[#4B5563]"
          aria-label="Primary"
        >
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="cursor-pointer whitespace-nowrap shrink-0 hover:text-[#1A2530] transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#5B8DEF] hover:after:w-full after:transition-all after:duration-300 vuka-ease focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2B6BF3] rounded"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Animated Burger Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="hidden md:inline-flex items-center justify-center gap-2 h-10 px-4.5 rounded-xl bg-[#2B6BF3] hover:bg-[#1E56D0] text-white text-[13.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer shadow-[0_8px_22px_rgba(43,107,243,0.20)] transition-all duration-300 vuka-ease hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(43,107,243,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B6BF3]"
          >
            <span>Book a Free Discovery Call</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden relative w-11 h-11 rounded-full border grid place-items-center overflow-hidden transition-colors duration-300 ${
              mobileOpen
                ? 'border-[#1A2530] bg-[#1A2530] text-white'
                : 'border-[#E5E7EB] bg-white text-[#1A2530] hover:bg-[#F9F6F0]'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            <span className="relative w-5 h-4 flex flex-col justify-between items-center" aria-hidden="true">
              <span
                className="block h-[2px] w-full rounded-full bg-current transition-transform duration-500"
                style={{
                  transitionTimingFunction: 'cubic-bezier(.77,0,.18,1)',
                  transform: mobileOpen ? 'translateY(7px) rotate(45deg) scaleX(0.85)' : 'none',
                }}
              />
              <span
                className="block h-[2px] w-full rounded-full bg-current transition-opacity duration-300"
                style={{
                  opacity: mobileOpen ? 0 : 1,
                }}
              />
              <span
                className="block h-[2px] w-full rounded-full bg-current transition-transform duration-500"
                style={{
                  transitionTimingFunction: 'cubic-bezier(.77,0,.18,1)',
                  transform: mobileOpen ? 'translateY(-7px) rotate(-45deg) scaleX(0.85)' : 'none',
                }}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Smooth Curtain Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: VUKA_EASE }}
            className="lg:hidden overflow-hidden border-t border-[#E5E7EB] bg-[#F9F6F0]/98 backdrop-blur-xl"
          >
            <div className="px-4 py-5 flex flex-col gap-1.5">
              {NAV_LINKS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={prefersReduced ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.045,
                    ease: VUKA_EASE,
                  }}
                  onClick={() => handleNav(item.id)}
                  className="cursor-pointer group flex items-baseline gap-3 text-left px-3 py-2.5 rounded-xl text-[16px] font-medium text-[#1A2530] hover:bg-white transition-all duration-200"
                >
                  <span className="font-mono-tabular text-[11px] font-semibold text-[#5B8DEF] group-hover:text-[#2B6BF3] transition-colors">
                    {item.num}.
                  </span>
                  <span className="transition-transform duration-300 vuka-ease group-hover:translate-x-1.5">
                    {item.label}
                  </span>
                </motion.button>
              ))}
              <button
                type="button"
                onClick={() => handleNav('contact')}
                className="mt-3 h-11 px-4 rounded-xl bg-[#2B6BF3] hover:bg-[#1E56D0] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shadow-[0_8px_22px_rgba(43,107,243,0.22)]"
              >
                <span>Book a Free Discovery Call</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
