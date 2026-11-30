import { BarChart3, CheckCircle2, FileSpreadsheet, Users } from 'lucide-react';
import { useState, type ComponentType } from 'react';
import feedbackAnalyserImg from '@/src/assets/images/feature_feedback_analyser_1795794120872.jpg';
import userManagementImg from '@/src/assets/images/feature_user_management_1795794122814.jpg';
import betterInvoicingImg from '@/src/assets/images/feature_better_invoicing_1795794122927.jpg';
import { cn } from '@/src/lib/utils';
import { RevealBlock, RevealItem } from '../MotionReveal';

export interface FeatureShowcaseItem {
  id: string;
  title: string;
  description: string;
  metric: string;
  imageSrc: string;
  imageAlt: string;
  icon: ComponentType<{ className?: string }>;
}

const DEFAULT_FEATURES: FeatureShowcaseItem[] = [
  {
    id: 'feedback-analyser',
    title: 'Feedback analyser',
    description:
      'Get instant visibility into lead quality, customer sentiment, and team response speed with live operational dashboards.',
    metric: 'Live sentiment & conversion tracking',
    imageSrc: feedbackAnalyserImg,
    imageAlt: 'Live dashboard showing revenue growth, sentiment breakdown, and lead qualification metrics',
    icon: BarChart3,
  },
  {
    id: 'user-management',
    title: 'User management',
    description:
      'Control staff roles, branch permissions, and full audit trails across every connected tool from one clean access ledger.',
    metric: 'Role-based access & audit trails',
    imageSrc: userManagementImg,
    imageAlt: 'Enterprise team permissions and role access control panel with audit logs',
    icon: Users,
  },
  {
    id: 'better-invoicing',
    title: 'Better invoicing',
    description:
      'Automate South African Rand invoicing, FNB/Yoco payment matching, and SARS-ready ledger reconciliation without manual capturing.',
    metric: 'ZAR matching & reconciliation',
    imageSrc: betterInvoicingImg,
    imageAlt: 'Automated ZAR invoicing and bank reconciliation timeline interface',
    icon: FileSpreadsheet,
  },
];

export interface FeatureSectionsProps {
  features?: FeatureShowcaseItem[];
  eyebrow?: string;
  title?: string;
  description?: string;
  className?: string;
}

export function FeatureSections({
  features = DEFAULT_FEATURES,
  eyebrow = 'Built-In Capabilities',
  title = 'Powerful Features',
  description = 'Everything you need to manage workflows, teams, and finances securely and efficiently inside your own accounts.',
  className,
}: FeatureSectionsProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="powerful-features"
      aria-label="Powerful Features"
      className={cn(
        'w-full bg-[#F9F6F0] py-16 md:py-22 border-b border-[#E5E7EB]',
        className
      )}
    >
      <div className="mx-auto max-w-[1160px] px-4 md:px-6">
        <RevealBlock y={22}>
          <div className="text-center max-w-[620px] mx-auto mb-12">
            <p className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#5B8DEF]">
              {eyebrow}
            </p>
            <h2 className="font-display mt-2 text-[30px] md:text-[38px] font-extrabold tracking-[-0.025em] text-[#1A2530]">
              {title}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#4B5563]">
              {description}
            </p>
          </div>
        </RevealBlock>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            const hasFailed = Boolean(failedImages[feature.id]);

            return (
              <RevealItem key={feature.id} index={idx} className="flex">
                <article className="group w-full rounded-[20px] bg-white border border-[#E5E7EB] shadow-[0_8px_30px_rgba(26,37,48,0.045)] p-4 flex flex-col transition-all duration-400 vuka-ease hover:-translate-y-1 hover:border-[#5B8DEF]/50 hover:shadow-[0_16px_38px_rgba(26,37,48,0.08)]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] border border-[#E5E7EB] bg-[#F9F6F0]">
                    {hasFailed ? (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-2.5 bg-[#F9F6F0] p-6 text-center">
                        <div className="w-11 h-11 rounded-xl bg-white border border-[#E5E7EB] text-[#2B6BF3] grid place-items-center">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-display text-[14px] font-bold text-[#1A2530]">
                          {feature.title}
                        </span>
                      </div>
                    ) : (
                      <img
                        src={feature.imageSrc}
                        alt={feature.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [feature.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-500 vuka-ease group-hover:scale-[1.03]"
                      />
                    )}
                  </div>

                  <div className="px-1 pt-4 pb-1 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-[#2B6BF3] shrink-0" />
                        <h3 className="font-display text-[17px] font-extrabold text-[#1A2530] tracking-[-0.015em]">
                          {feature.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-[13.5px] leading-[1.6] text-[#4B5563]">
                        {feature.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#E5E7EB] flex items-center gap-1.5 text-[12px] font-medium text-[#2B6BF3]">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{feature.metric}</span>
                    </div>
                  </div>
                </article>
              </RevealItem>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FeatureSections;
