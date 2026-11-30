import { useState } from 'react';
import {
  Briefcase,
  ChevronDown,
  HardHat,
  Landmark,
  Layers,
  Rocket,
  Store,
  Truck,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ALL_STACK_ITEMS, STACK_CATEGORIES } from '@/src/data/stackCatalog';
import { RevealBlock, RevealItem, VUKA_EASE } from './MotionReveal';
import { InteractiveIconCloud } from './ui/interactive-icon-cloud';

const INDUSTRY_CARDS = [
  {
    name: 'Logistics & Supply Chain',
    sub: 'Fleet dispatch, POD tracking & inventory movement',
    icon: Truck,
    accent: '#2B6BF3',
    bg: '#F4F7FC',
    border: '#DBEAFE',
  },
  {
    name: 'Retail & E-commerce',
    sub: 'Omnichannel POS sync, orders & price catalog flows',
    icon: Store,
    accent: '#059669',
    bg: '#ECFDF5',
    border: '#A7F3D0',
  },
  {
    name: 'Professional Services',
    sub: 'Automated client intake, contracts & time billing',
    icon: Briefcase,
    accent: '#7C3AED',
    bg: '#F5F3FF',
    border: '#DDD6FE',
  },
  {
    name: 'Construction & Field Ops',
    sub: 'Digital job cards, subcontractor compliance & claims',
    icon: HardHat,
    accent: '#EA580C',
    bg: '#FFF7ED',
    border: '#FED7AA',
  },
  {
    name: 'Finance & Accounting',
    sub: 'SARS VAT preparation, bank recs & audit reports',
    icon: Landmark,
    accent: '#0284C7',
    bg: '#F0F9FF',
    border: '#BAE6FD',
  },
  {
    name: 'Agencies & Studios',
    sub: 'Campaign pipelines, deliverables & client dashboards',
    icon: Rocket,
    accent: '#DB2777',
    bg: '#FDF2F8',
    border: '#FBCFE8',
  },
];

const CATEGORY_ACCENTS: Record<string, { fill: string; tooltip: string; borderHover: string }> = {
  'ai-vector': { fill: '#EAF1FE', tooltip: '#2B6BF3', borderHover: '#93C5FD' },
  'builder-dev': { fill: '#E0F2FE', tooltip: '#0284C7', borderHover: '#7DD3FC' },
  'data-home': { fill: '#ECFDF5', tooltip: '#059669', borderHover: '#6EE7B7' },
  'connector-queues': { fill: '#F3E8FF', tooltip: '#7C3AED', borderHover: '#C4B5FD' },
  'comms-marketing': { fill: '#FCE7F3', tooltip: '#DB2777', borderHover: '#F9A8D4' },
  'forms-capture': { fill: '#FEF3C7', tooltip: '#D97706', borderHover: '#FCD34D' },
  'shop-business': { fill: '#FFEDD5', tooltip: '#EA580C', borderHover: '#FDBA74' },
  'infra-cloud': { fill: '#EEF2FF', tooltip: '#4F46E5', borderHover: '#A5B4FC' },
};

export function IndustriesAndToolsSection() {
  const [directoryOpen, setDirectoryOpen] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [highlightedSlug, setHighlightedSlug] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const visibleCategories =
    selectedCategory === 'all'
      ? STACK_CATEGORIES
      : STACK_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  const handleCloudSelect = (slug: string) => {
    const matchedCategory = STACK_CATEGORIES.find((cat) =>
      cat.items.some((item) => item.slug === slug)
    );
    const delay = directoryOpen ? 80 : 380;
    setSelectedCategory(matchedCategory ? matchedCategory.id : 'all');
    setHighlightedSlug(slug);
    setDirectoryOpen(true);

    setTimeout(() => {
      document
        .getElementById(`stack-item-${slug}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, delay);
  };

  return (
    <>
      {/* Tools We Integrate (Connected Stack) */}
      <section
        id="tools"
        className="relative vuka-dot-canvas py-12 md:py-16 border-b border-[#E5E7EB]/65 overflow-hidden"
      >
        <div className="relative mx-auto max-w-[1240px] px-4 md:px-6">
          <RevealBlock y={24}>
            <div className="text-center max-w-[680px] mx-auto">
              <p className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#5B8DEF]">
                CONNECTED STACK
              </p>
              <h2 className="font-display mt-2 text-[32px] md:text-[42px] font-extrabold tracking-[-0.025em] text-[#1A2530]">
                Tools we integrate
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.65] text-[#4B5563]">
                No rip-and-replace. We connect what you already use—across AI, dev, data, queues,
                comms, South African POS, and cloud—with reliable engineering glue.
              </p>
            </div>
          </RevealBlock>

          {/* Interactive 3D Icon Sphere Cloud Showcase (all 78 official stack logos) */}
          <RevealBlock delay={0.1} y={28}>
            <div className="mt-7 max-w-[740px] mx-auto bg-white border border-[#E5E7EB]/75 rounded-2xl p-5 md:p-7 shadow-[0_10px_34px_rgba(26,37,48,0.04)] relative overflow-hidden">
              <InteractiveIconCloud items={ALL_STACK_ITEMS} onSelectStack={handleCloudSelect} />

              <div className="mt-3 pt-4 border-t border-[#E5E7EB] flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2.5 gap-y-1 text-[12.5px] text-[#4B5563]">
                  <span className="font-mono-tabular font-semibold text-[#2B6BF3]">
                    {ALL_STACK_ITEMS.length} verified platforms
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Drag the sphere or open the directory below</span>
                </div>

                <button
                  type="button"
                  aria-expanded={directoryOpen}
                  aria-controls="full-stack-directory"
                  onClick={() => setDirectoryOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-[#F9F6F0] hover:bg-white hover:border-[#5B8DEF] px-4 py-2 text-[13px] font-semibold text-[#1A2530] transition-colors cursor-pointer shrink-0"
                >
                  <Layers className="w-4 h-4 text-[#2B6BF3]" />
                  <span>Full Stack Directory</span>
                  <span className="font-mono-tabular text-[12px] font-bold text-[#2B6BF3]">
                    ({ALL_STACK_ITEMS.length})
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#4B5563] transition-transform duration-300 ${
                      directoryOpen ? 'rotate-180 text-[#2B6BF3]' : ''
                    }`}
                  />
                </button>
              </div>
            </div>
          </RevealBlock>

          {/* Collapsible Categorized Stack Directory (Dropdown) */}
          <AnimatePresence initial={false}>
            {directoryOpen && (
              <motion.div
                id="full-stack-directory"
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                animate={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }
                }
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={{ duration: 0.35, ease: VUKA_EASE }}
                className="overflow-hidden"
              >
                <div className="pt-4 max-w-[860px] mx-auto">
                  <div className="bg-white/95 border border-[#E5E7EB]/85 rounded-[20px] shadow-[0_10px_32px_rgba(26,37,48,0.045)]">
                    {/* Compact Header + Layer Select */}
                    <div className="px-4 py-3 border-b border-[#E5E7EB]/80 bg-[#F9F6F0]/75 rounded-t-[20px] flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#2B6BF3]">
                          Directory
                        </span>
                        <span className="text-[#D4CFC7]" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-display text-[13px] font-bold text-[#1A2530]">
                          {STACK_CATEGORIES.length} layers
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <div className="relative">
                          <label htmlFor="stack-layer-select" className="sr-only">
                            Filter stack directory by layer
                          </label>
                          <select
                            id="stack-layer-select"
                            value={selectedCategory}
                            onChange={(e) => {
                              setSelectedCategory(e.target.value);
                              setHighlightedSlug(null);
                            }}
                            className="appearance-none rounded-lg border border-[#E5E7EB] bg-white hover:border-[#8CA4D6] focus:border-[#2B6BF3] focus:outline-none pl-2.5 pr-7 py-1 text-[11.5px] font-semibold text-[#1A2530] cursor-pointer transition-colors"
                          >
                            <option value="all">
                              All layers ({ALL_STACK_ITEMS.length})
                            </option>
                            {STACK_CATEGORIES.map((cat) => (
                              <option key={cat.id} value={cat.id}>
                                {cat.num} · {cat.title} ({cat.items.length})
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            aria-hidden="true"
                            className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-[#4B5563]"
                          />
                        </div>

                        <button
                          type="button"
                          onClick={() => setDirectoryOpen(false)}
                          className="rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F9F6F0] px-2.5 py-1 text-[11.5px] font-semibold text-[#4B5563] hover:text-[#1A2530] transition-colors cursor-pointer"
                        >
                          Close
                        </button>
                      </div>
                    </div>

                    {/* Soft Circular SocialTooltip-Style Directory Grid */}
                    <div className="divide-y divide-[#E5E7EB]/75">
                      {visibleCategories.map((category) => {
                        const accent = CATEGORY_ACCENTS[category.id] ?? {
                          fill: '#EAF1FE',
                          tooltip: '#2B6BF3',
                          borderHover: '#93C5FD',
                        };
                        return (
                          <div key={category.id} className="px-4 py-3.5">
                            <div className="flex items-baseline justify-between gap-2 mb-3">
                              <div className="flex items-baseline gap-1.5">
                                <span
                                  className="font-mono-tabular text-[10.5px] font-bold"
                                  style={{ color: accent.tooltip }}
                                >
                                  {category.num}
                                </span>
                                <span className="text-[#D4CFC7]" aria-hidden="true">
                                  ·
                                </span>
                                <h4 className="font-display text-[12.5px] font-extrabold text-[#1A2530] tracking-[-0.01em]">
                                  {category.title}
                                </h4>
                              </div>
                              <span className="font-mono-tabular text-[10.5px] font-medium text-[#6B7280]">
                                {category.items.length}
                              </span>
                            </div>

                            <ul className="flex flex-wrap items-start gap-2.5 pt-1">
                              {category.items.map((item) => {
                                const isHighlighted = highlightedSlug === item.slug;
                                return (
                                  <li
                                    key={item.slug}
                                    id={`stack-item-${item.slug}`}
                                    className="relative group flex flex-col items-center w-[64px]"
                                  >
                                    <button
                                      type="button"
                                      onClick={() => setHighlightedSlug(item.slug)}
                                      aria-label={item.name}
                                      style={
                                        isHighlighted
                                          ? { borderColor: accent.tooltip }
                                          : undefined
                                      }
                                      className={`relative flex items-center justify-center w-12 h-12 rounded-full bg-white border overflow-hidden transition-all duration-300 ease-in-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B6BF3] ${
                                        isHighlighted
                                          ? 'ring-2 ring-[#5B8DEF]/35 shadow-[0_8px_22px_rgba(43,107,243,0.18)] -translate-y-0.5'
                                          : 'border-[#E5E7EB]/85 shadow-[0_5px_16px_rgba(26,37,48,0.045)] group-hover:-translate-y-0.5 group-hover:shadow-[0_10px_24px_rgba(26,37,48,0.10)]'
                                      }`}
                                    >
                                      <div
                                        aria-hidden="true"
                                        className="absolute bottom-0 left-0 w-full h-0 transition-all duration-300 ease-in-out group-hover:h-full"
                                        style={{ backgroundColor: accent.fill }}
                                      />
                                      <img
                                        src={item.logoSrc}
                                        alt={`${item.name} logo`}
                                        loading="lazy"
                                        className="relative z-10 max-h-6 max-w-[28px] w-auto h-auto object-contain transition-transform duration-300 ease-in-out group-hover:scale-110"
                                      />
                                    </button>

                                    <div
                                      role="tooltip"
                                      className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 z-30 px-2.5 py-1 text-[11px] font-semibold text-white whitespace-nowrap rounded-lg shadow-[0_6px_16px_rgba(26,37,48,0.16)] opacity-0 invisible transition-all duration-300 ease-in-out group-hover:opacity-100 group-hover:visible group-hover:-top-10"
                                      style={{ backgroundColor: accent.tooltip }}
                                    >
                                      {item.name}
                                    </div>

                                    <span className="mt-1.5 font-display text-[10px] font-medium text-[#4B5563] group-hover:text-[#1A2530] transition-colors leading-tight truncate w-full text-center">
                                      {item.name}
                                    </span>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="bg-[#F9F6F0] py-12 md:py-16 border-b border-[#E5E7EB]/65">
        <div className="mx-auto max-w-[1240px] px-4 md:px-6">
          <RevealBlock y={20}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
              <div className="max-w-[620px]">
                <p className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#5B8DEF]">
                  Industries
                </p>
                <h2 className="font-display mt-2 text-[28px] md:text-[36px] font-extrabold tracking-[-0.02em] text-[#1A2530]">
                  Built for SA operators
                </h2>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#4B5563]">
                  Logistics, retail, professional services, construction, and finance teams across South Africa use Vuka to cut manual administration and close the loop on operations.
                </p>
              </div>
            </div>
          </RevealBlock>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRY_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <RevealItem key={card.name} index={idx}>
                  <div className="group relative bg-white border border-[#E5E7EB] rounded-[20px] p-5 shadow-[0_8px_30px_rgba(26,37,48,0.045)] hover:-translate-y-1 hover:border-[#5B8DEF]/60 hover:shadow-[0_14px_34px_rgba(26,37,48,0.08)] transition-all duration-400 vuka-ease flex items-start gap-4 h-full">
                    <span
                      aria-hidden="true"
                      className="absolute -top-[5.5px] left-6 w-[9px] h-[9px] rounded-full bg-white border-[2px] border-[#8CA4D6] group-hover:border-[#2B6BF3] transition-colors duration-300"
                    />
                    <div
                      style={{ backgroundColor: card.bg, borderColor: card.border }}
                      className="w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-400 vuka-ease group-hover:scale-108"
                    >
                      <Icon style={{ color: card.accent }} className="w-6 h-6 stroke-[2]" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-extrabold text-[15.5px] text-[#1A2530] group-hover:text-[#2B6BF3] transition-colors">
                        {card.name}
                      </h3>
                      <p className="mt-1 text-[12.5px] leading-[1.48] text-[#4B5563]">
                        {card.sub}
                      </p>
                    </div>
                  </div>
                </RevealItem>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
