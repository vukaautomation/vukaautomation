import { Clock, KeyRound, MessageCircle } from 'lucide-react';
import { RevealBlock } from './MotionReveal';
import HowItWorks, { Step } from './ui/how-it-works';

const WHY_VUKA_STEPS: Step[] = [
  {
    title: 'Zero Vendor Lock-In (You Own the Code)',
    description:
      'Every Python script, n8n workflow, and database is built inside your own accounts. If we ever part ways, you retain 100% of the code, workflows, and IP.',
    icon: KeyRound,
    colorTheme: 'orange',
  },
  {
    title: '7-Day Working Pilot',
    description:
      'Skip months of slide decks. After your Free 10-Minute Discovery Call, we ship a live, working automation pilot in your environment within 7 days.',
    icon: Clock,
    colorTheme: 'blue',
  },
  {
    title: 'Direct Pretoria-Based Senior Builder Access',
    description:
      'No junior hand-offs or ticket queues. Work directly with Pretoria-based systems architect Rockie on WhatsApp or email from first call to launch.',
    icon: MessageCircle,
    colorTheme: 'purple',
  },
];

const ENTERPRISE_STACK_BADGES = ['Python', 'FastAPI', 'OpenAI', 'n8n', 'Playwright'];

export function WhyVukaStrip() {
  return (
    <section
      id="why-vuka"
      aria-label="Why Vuka Automation"
      className="bg-[#F9F6F0] py-10 md:py-14 border-b border-[#E5E7EB]/65 overflow-hidden"
    >
      <div className="mx-auto max-w-[1240px] px-4 md:px-6">
        <RevealBlock y={18}>
          <div className="bg-white border border-[#E5E7EB]/75 rounded-2xl p-6 md:p-7 shadow-[0_8px_30px_rgba(26,37,48,0.04)] mb-6">
            <div className="max-w-[820px]">
              <p className="text-[11.5px] font-bold tracking-[0.14em] uppercase text-[#5B8DEF]">
                WHY VUKA
              </p>
              <h2 className="font-display mt-1.5 text-[23px] md:text-[32px] font-extrabold tracking-[-0.02em] text-[#1A2530] leading-[1.18]">
                Custom Smart IT and AI Automation without hiring an in-house dev team.
              </h2>
              <p className="mt-3.5 text-[14.5px] md:text-[15.5px] leading-[1.65] text-[#4B5563]">
                Powered by an enterprise-grade stack: Python, FastAPI, OpenAI, n8n, and Playwright.
                We architect systems built for massive scale, high-volume workflows, and zero
                downtime.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                {ENTERPRISE_STACK_BADGES.map((tool) => (
                  <span
                    key={tool}
                    className="inline-flex items-center rounded-full bg-[#F3F4F6] border border-[#E5E7EB] px-3.5 py-1 text-[12px] font-semibold text-[#1A2530] tracking-[-0.01em]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </RevealBlock>

        <HowItWorks features={WHY_VUKA_STEPS} />
      </div>
    </section>
  );
}

