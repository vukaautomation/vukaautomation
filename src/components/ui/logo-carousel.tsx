import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type SVGProps,
} from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { cn } from '@/src/lib/utils';

export interface CarouselLogo {
  id: number | string;
  name: string;
  slug?: string;
  logoSrc?: string;
  img?: React.ComponentType<SVGProps<SVGSVGElement>>;
}

interface LogoColumnProps {
  logos: CarouselLogo[];
  index: number;
  currentTime: number;
  onSelectLogo?: (logo: CarouselLogo) => void;
}

const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const distributeLogos = (allLogos: CarouselLogo[], columnCount: number): CarouselLogo[][] => {
  if (allLogos.length === 0 || columnCount <= 0) return [];
  const shuffled = shuffleArray(allLogos);
  const columns: CarouselLogo[][] = Array.from({ length: columnCount }, () => []);

  shuffled.forEach((logo, index) => {
    columns[index % columnCount].push(logo);
  });

  const maxLength = Math.max(...columns.map((col) => col.length), 1);
  columns.forEach((col, colIdx) => {
    let cursor = colIdx;
    while (col.length < maxLength) {
      col.push(shuffled[cursor % shuffled.length]);
      cursor += columnCount;
    }
  });

  return columns;
};

const LogoColumn: React.FC<LogoColumnProps> = React.memo(
  ({ logos, index, currentTime, onSelectLogo }) => {
    const prefersReduced = useReducedMotion();
    const cycleInterval = 2000;
    const columnDelay = index * 200;
    const adjustedTime = (currentTime + columnDelay) % (cycleInterval * logos.length);
    const currentIndex = Math.floor(adjustedTime / cycleInterval);
    const currentLogo = logos[currentIndex];

    const CurrentSvg = useMemo(() => currentLogo?.img, [currentLogo]);

    if (!currentLogo) return null;

    return (
      <motion.div
        className="relative h-16 w-24 sm:w-28 md:h-20 md:w-32 overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-[0_6px_20px_rgba(26,37,48,0.04)]"
        initial={prefersReduced ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: index * 0.08,
          duration: 0.45,
          ease: 'easeOut',
        }}
      >
        <AnimatePresence mode="wait">
          <motion.button
            type="button"
            key={`${currentLogo.id}-${currentIndex}`}
            onClick={() => onSelectLogo?.(currentLogo)}
            title={currentLogo.name}
            className="group absolute inset-0 flex flex-col items-center justify-center px-2 py-1.5 text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2B6BF3]"
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { y: '14%', opacity: 0, filter: 'blur(6px)' }
            }
            animate={{
              y: '0%',
              opacity: 1,
              filter: 'blur(0px)',
              transition: {
                type: 'spring',
                stiffness: 300,
                damping: 22,
                mass: 0.9,
              },
            }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : {
                    y: '-20%',
                    opacity: 0,
                    filter: 'blur(5px)',
                    transition: {
                      type: 'tween',
                      ease: 'easeIn',
                      duration: 0.25,
                    },
                  }
            }
          >
            {currentLogo.logoSrc ? (
              <img
                src={currentLogo.logoSrc}
                alt={`${currentLogo.name} logo`}
                className="h-7 w-auto max-w-[78px] md:h-8 md:max-w-[92px] object-contain transition-transform duration-200 group-hover:scale-105"
              />
            ) : CurrentSvg ? (
              <CurrentSvg className="h-8 w-8 max-h-[60%] max-w-[75%] object-contain" />
            ) : null}
            <span className="mt-1.5 font-display text-[10px] font-semibold text-[#1A2530] truncate max-w-full leading-none">
              {currentLogo.name}
            </span>
          </motion.button>
        </AnimatePresence>
      </motion.div>
    );
  }
);

LogoColumn.displayName = 'LogoColumn';

export interface LogoCarouselProps {
  columnCount?: number;
  logos: CarouselLogo[];
  className?: string;
  onSelectLogo?: (logo: CarouselLogo) => void;
}

export function LogoCarousel({
  columnCount = 4,
  logos,
  className,
  onSelectLogo,
}: LogoCarouselProps) {
  const prefersReduced = useReducedMotion();
  const [logoSets, setLogoSets] = useState<CarouselLogo[][]>([]);
  const [currentTime, setCurrentTime] = useState(0);

  const effectiveColumns = Math.max(1, Math.min(columnCount, logos.length || 1));

  const updateTime = useCallback(() => {
    setCurrentTime((prevTime) => prevTime + 100);
  }, []);

  useEffect(() => {
    if (prefersReduced || logos.length <= effectiveColumns) return;
    const intervalId = setInterval(updateTime, 100);
    return () => clearInterval(intervalId);
  }, [updateTime, prefersReduced, logos.length, effectiveColumns]);

  useEffect(() => {
    setCurrentTime(0);
    setLogoSets(distributeLogos(logos, effectiveColumns));
  }, [logos, effectiveColumns]);

  if (logos.length === 0) return null;

  return (
    <div className={cn('flex flex-wrap items-center justify-center gap-2.5 md:gap-3.5', className)}>
      {logoSets.map((columnLogos, index) => (
        <LogoColumn
          key={`${effectiveColumns}-${index}`}
          logos={columnLogos}
          index={index}
          currentTime={currentTime}
          onSelectLogo={onSelectLogo}
        />
      ))}
    </div>
  );
}

export { LogoColumn };
export default LogoCarousel;
