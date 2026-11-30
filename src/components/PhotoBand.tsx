import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { RevealBlock } from './MotionReveal';

interface PhotoBandProps {
  id: string;
  src: string;
  alt: string;
  contain?: boolean;
  objectPositionClass?: string;
}

export function PhotoBand({
  id,
  src,
  alt,
  contain = false,
  objectPositionClass = 'object-center',
}: PhotoBandProps) {
  const bandRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-2%', '2%']);

  return (
    <section
      ref={bandRef}
      id={id}
      className="bg-[#F9F6F0] py-7 md:py-10 border-b border-[#E5E7EB]/65 overflow-hidden"
    >
      <div className="mx-auto max-w-[1040px] px-4 md:px-6">
        <RevealBlock y={24}>
          <div className="relative group">
            <div className="rounded-2xl overflow-hidden border border-[#E5E7EB]/75 bg-white shadow-[0_10px_34px_rgba(26,37,48,0.04)]">
              <motion.img
                src={src}
                alt={alt}
                loading="lazy"
                style={prefersReduced ? undefined : { y: imageY }}
                className={`w-full block object-cover will-change-transform ${
                  prefersReduced ? '' : 'scale-[1.03]'
                } ${objectPositionClass} ${
                  contain
                    ? 'h-[240px] sm:h-[340px] md:h-[430px]'
                    : 'h-[220px] sm:h-[290px] md:h-[360px]'
                }`}
              />
            </div>
            {/* Soft architectural contact shadow */}
            <div
              aria-hidden="true"
              className="mx-auto mt-2.5 h-3 w-[78%] rounded-full bg-[#1A2530]/8 blur-[14px]"
            />
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
