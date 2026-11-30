import {
  Clock,
  Crosshair,
  Database,
  Gauge,
  Headphones,
  TrendingUp,
} from 'lucide-react';
import { useState } from 'react';
import { PROBLEMS } from '../data/vukaData';
import { RevealBlock, RevealItem } from './MotionReveal';
import { GradientCard } from './ui/gradient-card';

const ICON_MAP: Record<string, typeof Clock> = {
  'repetitive-work': Clock,
  'lost-leads': Crosshair,
  'disorganised-data': Database,
  'inefficient-ops': Gauge,
  'poor-financial': TrendingUp,
  'slow-support': Headphones,
};

export function ProblemsSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      id="problems"
      className="relative vuka-dot-canvas py-12 md:py-16 border-b border-[#E5E7EB]/65 overflow-hidden"
    >
      <div className="relative mx-auto max-w-[1240px] px-4 md:px-6">
        <RevealBlock y={24}>
          <div className="max-w-[660px] mx-auto text-center">
            <p className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#5B8DEF]">
              The Bottlenecks
            </p>
            <h2 className="font-display mt-2 text-[30px] md:text-[40px] font-bold tracking-[-0.025em] text-[#1A2530] leading-[1.15]">
              Problems We Eliminate
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#475569]">
              Manual processes. Repetitive tasks. Operational bottlenecks. Missed opportunities. We
              eliminate the busywork that slows your business down, drains resources and eats into
              your margins — so your team can focus on growth, innovation and what matters most.
            </p>
          </div>
        </RevealBlock>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {PROBLEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            const TagIcon = ICON_MAP[item.id] ?? Clock;

            return (
              <RevealItem key={item.id} index={idx} className="flex">
                <GradientCard
                  badgeText={item.badge}
                  badgeIcon={<TagIcon className="w-3.5 h-3.5 stroke-[2]" />}
                  title={item.title}
                  description={item.desc}
                  subtitleText={item.fix}
                  ctaText={isOpen ? 'Hide fix' : 'Read how we fix it'}
                  onCtaClick={() => setOpenId(isOpen ? null : item.id)}
                  isExpanded={isOpen}
                  expandedContent={item.detail}
                />
              </RevealItem>
            );
          })}
        </div>
      </div>
    </section>
  );
}
