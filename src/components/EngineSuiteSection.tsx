import { useEffect, useState } from 'react';
import { ENTERPRISE_CORE_PILLARS } from '../data/vukaData';
import { RevealBlock, RevealItem } from './MotionReveal';
import {
  type CarouselApi,
  type Service,
  ServiceCarousel,
} from './ui/services-card';
import { cn } from '@/src/lib/utils';

const CASE_STUDY_SERVICES: Service[] = [
  {
    id: 'easy-greens',
    number: '001',
    title: 'Easy Greens',
    subtitle: 'Agriculture · OpsBoard & FinanceFlow',
    logo: (
      <div className="h-11 w-36 rounded-xl bg-white/95 border border-white px-2.5 flex items-center justify-center overflow-hidden shadow-xs">
        <img
          src="/assets/aistudio/WhatsApp_Image_2026-11-24_at_17.27.02__1__49839181.jpeg"
          alt="Easy Greens"
          className="h-full w-full object-contain scale-[1.5]"
        />
      </div>
    ),
    description:
      'Manual payroll, shift logs, and disconnected spreadsheets took up hours of admin every week.',
    built:
      'Deployed OpsBoard for live stock visibility alongside FinanceFlow to streamline 4-batch wage runs.',
    result: '15+ hours saved every week with zero payroll errors.',
    gradient: 'from-emerald-50 to-emerald-100/80',
  },
  {
    id: 'technofresh',
    number: '002',
    title: 'TechnoFresh',
    subtitle: 'Data Automation · Legacy ERP',
    logo: (
      <div className="h-11 w-36 rounded-xl bg-black px-2.5 flex items-center justify-center overflow-hidden shadow-xs">
        <img
          src="/assets/aistudio/WhatsApp_Image_2026-11-24_at_17.27.03_f77f645f.jpeg"
          alt="TechnoFresh"
          className="h-full w-full object-contain scale-[1.08]"
        />
      </div>
    ),
    description:
      'Without an API on their legacy ERP, manual CSV exports frequently led to inaccurate stock counts.',
    built:
      'Built an automated pipeline that extracts daily CSV reports and normalises messy records overnight.',
    result: 'Accurate, reliable inventory data — without replacing the ERP.',
    gradient: 'from-blue-50 to-blue-100/80',
  },
  {
    id: 'ubelong',
    number: '003',
    title: 'UBELONG',
    subtitle: 'Fibre Telecoms · Lead & Client Hub',
    logo: (
      <div className="h-11 w-11 rounded-xl bg-[#111318] flex items-center justify-center overflow-hidden shadow-xs">
        <img
          src="/assets/aistudio/WhatsApp_Image_2026-11-24_at_17.27.03__1__371a82f3.jpeg"
          alt="UBELONG"
          className="h-full w-full object-contain scale-[2.35]"
        />
      </div>
    ),
    description:
      'Enquiries slipped between WhatsApp, phone calls, and spreadsheets, making payment tracking difficult.',
    built:
      'Created one unified workspace that captures every lead, client profile, and payment milestone.',
    result: 'Complete visibility in one place — no more chasing updates.',
    gradient: 'from-purple-50 to-purple-100/80',
  },
  {
    id: 'rosebank-college',
    number: '004',
    title: 'IIE Rosebank College',
    subtitle: 'Higher Education · LeadFlow & SupportAI',
    badge: 'Planned · 2027',
    isPlanned: true,
    logo: (
      <div className="h-11 w-36 rounded-xl bg-white/95 border border-white px-2 flex items-center justify-center overflow-hidden shadow-xs">
        <img
          src="/assets/aistudio/WhatsApp_Image_2026-11-24_at_17.27.02_9439a54a.jpeg"
          alt="IIE Rosebank College"
          className="h-full w-full object-contain scale-[1.12]"
        />
      </div>
    ),
    description:
      'High volumes of student enquiries across channels make timely manual follow-ups difficult.',
    builtLabel: 'Planned Scope',
    built:
      'Integrating LeadFlow for admissions intake alongside SupportAI for tracked student assistance.',
    resultLabel: 'Target Outcome',
    result: 'Faster response times so every student enquiry gets a timely follow-up.',
    gradient: 'from-amber-50 to-amber-100/80',
  },
];

export function EnterpriseCoreSection() {
  const [activeId, setActiveId] = useState<string>('easy-greens');
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();

  useEffect(() => {
    if (!carouselApi) return;
    const onSelect = () => {
      const idx = carouselApi.selectedScrollSnap();
      const matched = CASE_STUDY_SERVICES[idx];
      if (matched?.id) {
        setActiveId(matched.id);
      }
    };
    carouselApi.on('select', onSelect);
    return () => {
      carouselApi.off('select', onSelect);
    };
  }, [carouselApi]);

  const handleSelectPartner = (id: string, index: number) => {
    setActiveId(id);
    carouselApi?.scrollTo(index);
  };

  return (
    <>
      {/* Case Studies - Compact Soft Gradient Carousel */}
      <section
        id="case-studies"
        aria-label="Case Studies"
        className="bg-[#F9F6F0] py-12 md:py-16 border-b border-[#E5E7EB]/65"
      >
        <div className="mx-auto max-w-[1160px] px-4 md:px-6">
          <RevealBlock y={18}>
            <div className="text-center max-w-[620px] mx-auto">
              <p className="text-[11.5px] font-bold tracking-[0.14em] uppercase text-[#5B8DEF]">
                Case Studies
              </p>
              <h2 className="font-display mt-1.5 text-[28px] md:text-[36px] font-extrabold text-[#1A2530] tracking-[-0.025em]">
                Companies we work with
              </h2>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#4B5563]">
                Quiet, dependable systems built for real South African teams. Swipe or select a
                partner to inspect the outcome.
              </p>
            </div>
          </RevealBlock>

          {/* Soft Pill Tab Selector Strip */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {CASE_STUDY_SERVICES.map((partner, index) => {
              const id = partner.id ?? String(index);
              const isSelected = activeId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelectPartner(id, index)}
                  aria-pressed={isSelected}
                  className={cn(
                    'px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-all duration-250 border whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B8DEF]',
                    isSelected
                      ? 'bg-[#EAF1FE] text-[#1E4DB7] border-[#BFDBFE] shadow-[0_4px_12px_rgba(91,141,239,0.14)]'
                      : 'bg-white text-[#4B5563] border-[#E5E7EB] hover:border-[#BFDBFE] hover:text-[#1A2530]'
                  )}
                >
                  {partner.title}
                </button>
              );
            })}
          </div>

          {/* Compact Service-Card Style Carousel */}
          <div className="mt-7 px-1 sm:px-3">
            <ServiceCarousel
              services={CASE_STUDY_SERVICES}
              activeId={activeId}
              setApi={setCarouselApi}
              onSelectService={(service, idx) => {
                if (service.id) {
                  handleSelectPartner(service.id, idx);
                }
              }}
            />
          </div>
        </div>
      </section>

      {/* Vuka Enterprise Core */}
      <section
        id="vuka-enterprise-core"
        className="relative bg-[#F9F6F0] vuka-dot-canvas py-12 md:py-16 border-b border-[#E5E7EB]/65 overflow-hidden"
      >
        <div className="relative mx-auto max-w-[1160px] px-4 md:px-6">
          <RevealBlock y={24}>
            <div className="text-center max-w-[700px] mx-auto">
              <p className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#5B8DEF]">
                Vuka Enterprise Core
              </p>
              <h2 className="font-display mt-2 text-[28px] md:text-[36px] font-extrabold text-[#1A2530] tracking-[-0.025em] leading-[1.15]">
                Enterprise automation.
                <br />
                Intelligent operations. Measurable results.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#4B5563]">
                Six specialised engines on one shared platform — security, APIs, analytics and AI
                included. Sell outcomes: more leads, less admin, better reporting, faster support.
              </p>
            </div>
          </RevealBlock>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {ENTERPRISE_CORE_PILLARS.map((pillar, idx) => (
              <RevealItem key={pillar.title} index={idx} className="flex">
                <div className="group relative w-full bg-white border border-[#E5E7EB]/75 rounded-2xl p-5 text-center shadow-[0_8px_30px_rgba(26,37,48,0.04)] hover:-translate-y-1 hover:border-[#BFDBFE] hover:shadow-[0_14px_34px_rgba(91,141,239,0.09)] transition-all duration-450 vuka-ease">
                  <div className="w-9 h-9 rounded-xl bg-[#F9F6F0] border border-[#E5E7EB] font-mono-tabular text-[11px] font-bold text-[#2B6BF3] grid place-items-center mx-auto mb-3 transition-transform duration-500 vuka-ease group-hover:scale-105">
                    0{idx + 1}
                  </div>
                  <strong className="block font-display text-[14px] font-extrabold text-[#1A2530]">
                    {pillar.title}
                  </strong>
                  <span className="mt-1.5 block text-[12px] leading-[1.45] text-[#4B5563]">
                    {pillar.desc}
                  </span>
                </div>
              </RevealItem>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
