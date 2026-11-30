import * as React from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/src/lib/utils";
import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react";
import { Button } from "@/src/components/ui/button";

// --- Carousel Context ---
export type CarouselApi = UseEmblaCarouselType[1];
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
type CarouselOptions = UseCarouselParameters[0];
type CarouselPlugin = UseCarouselParameters[1];
type CarouselProps = {
  opts?: CarouselOptions;
  plugins?: CarouselPlugin;
  orientation?: "horizontal" | "vertical";
  setApi?: (api: CarouselApi) => void;
};
type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0];
  api: ReturnType<typeof useEmblaCarousel>[1];
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
} & CarouselProps;

const CarouselContext = React.createContext<CarouselContextProps | null>(null);

function useCarousel() {
  const context = React.useContext(CarouselContext);
  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />");
  }
  return context;
}

// --- Main Carousel Component ---
const Carousel = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & CarouselProps
>(
  (
    {
      orientation = "horizontal",
      opts,
      setApi,
      plugins,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const [carouselRef, api] = useEmblaCarousel(
      {
        ...opts,
        axis: orientation === "horizontal" ? "x" : "y",
      },
      plugins
    );
    const [canScrollPrev, setCanScrollPrev] = React.useState(false);
    const [canScrollNext, setCanScrollNext] = React.useState(false);

    const onSelect = React.useCallback((emblaApi: CarouselApi) => {
      if (!emblaApi) return;
      setCanScrollPrev(emblaApi.canScrollPrev());
      setCanScrollNext(emblaApi.canScrollNext());
    }, []);

    const scrollPrev = React.useCallback(() => {
      api?.scrollPrev();
    }, [api]);

    const scrollNext = React.useCallback(() => {
      api?.scrollNext();
    }, [api]);

    const handleKeyDown = React.useCallback(
      (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          scrollPrev();
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          scrollNext();
        }
      },
      [scrollPrev, scrollNext]
    );

    React.useEffect(() => {
      if (!api || !setApi) return;
      setApi(api);
    }, [api, setApi]);

    React.useEffect(() => {
      if (!api) return;
      onSelect(api);
      api.on("reInit", onSelect);
      api.on("select", onSelect);
      return () => {
        api.off("reInit", onSelect);
        api.off("select", onSelect);
      };
    }, [api, onSelect]);

    return (
      <CarouselContext.Provider
        value={{
          carouselRef,
          api,
          opts,
          orientation,
          scrollPrev,
          scrollNext,
          canScrollPrev,
          canScrollNext,
        }}
      >
        <div
          ref={ref}
          onKeyDownCapture={handleKeyDown}
          className={cn("relative", className)}
          role="region"
          aria-roledescription="carousel"
          {...props}
        >
          {children}
        </div>
      </CarouselContext.Provider>
    );
  }
);
Carousel.displayName = "Carousel";

// --- Carousel Content ---
const CarouselContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { carouselRef, orientation } = useCarousel();
  return (
    <div ref={carouselRef} className="overflow-hidden">
      <div
        ref={ref}
        className={cn(
          "flex",
          orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col",
          className
        )}
        {...props}
      />
    </div>
  );
});
CarouselContent.displayName = "CarouselContent";

// --- Carousel Item ---
const CarouselItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { orientation } = useCarousel();
  return (
    <div
      ref={ref}
      role="group"
      aria-roledescription="slide"
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full",
        orientation === "horizontal" ? "pl-4" : "pt-4",
        className
      )}
      {...props}
    />
  );
});
CarouselItem.displayName = "CarouselItem";

// --- Carousel Controls ---
const CarouselPrevious = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button>
>(({ className, variant = "outline", size = "icon", ...props }, ref) => {
  const { scrollPrev, canScrollPrev } = useCarousel();
  return (
    <Button
      ref={ref}
      variant={variant}
      size={size}
      className={cn(
        "absolute h-9 w-9 rounded-full",
        "left-2 top-1/2 -translate-y-1/2",
        className
      )}
      onClick={scrollPrev}
      disabled={!canScrollPrev}
      {...props}
    >
      <ArrowLeft className="h-4 w-4" />
      <span className="sr-only">Previous slide</span>
    </Button>
  );
});
CarouselPrevious.displayName = "CarouselPrevious";

const CarouselNext = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button>
>(({ className, variant = "outline", size = "icon", ...props }, ref) => {
  const { scrollNext, canScrollNext } = useCarousel();
  return (
    <Button
      ref={ref}
      variant={variant}
      size={size}
      className={cn(
        "absolute h-9 w-9 rounded-full",
        "right-2 top-1/2 -translate-y-1/2",
        className
      )}
      onClick={scrollNext}
      disabled={!canScrollNext}
      {...props}
    >
      <ArrowRight className="h-4 w-4" />
      <span className="sr-only">Next slide</span>
    </Button>
  );
});
CarouselNext.displayName = "CarouselNext";

// --- Service Card & Carousel Section ---
export interface Service {
  id?: string;
  number: string;
  title: string;
  subtitle?: string;
  description: string;
  builtLabel?: string;
  built?: string;
  resultLabel?: string;
  result?: string;
  badge?: string;
  isPlanned?: boolean;
  icon?: React.ElementType;
  logo?: React.ReactNode;
  gradient: string;
}

const ServiceCard = ({
  service,
  index,
  isActive,
  onSelect,
}: {
  service: Service;
  index: number;
  isActive?: boolean;
  onSelect?: () => void;
}) => {
  const prefersReduced = useReducedMotion();
  const Icon = service.icon;

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      onClick={onSelect}
      className={cn(
        "relative flex min-h-[325px] w-full flex-col justify-between overflow-hidden rounded-3xl p-6 bg-gradient-to-br border transition-all duration-300 cursor-pointer select-none",
        service.gradient,
        isActive
          ? "border-[#93C5FD] shadow-[0_14px_34px_rgba(26,37,48,0.08)]"
          : "border-[#E5E7EB]/80 shadow-[0_8px_24px_rgba(26,37,48,0.04)] hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(26,37,48,0.07)]"
      )}
    >
      {/* Top Row: Number + Optional Badge */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="text-[12px] font-mono-tabular font-semibold text-[#1A2530]/45">
          ( {service.number} )
        </span>
        {service.badge ? (
          <span
            className={cn(
              "rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em]",
              service.isPlanned
                ? "bg-amber-100/90 border-amber-300/80 text-[#92400E]"
                : "bg-white/80 border-[#E5E7EB]/80 text-[#475569]"
            )}
          >
            {service.badge}
          </span>
        ) : null}
      </div>

      {/* Clean Brand Mark + Title */}
      <div className="relative z-10 mt-4 flex flex-col items-start text-left">
        {service.logo ? (
          <div className="mb-3">{service.logo}</div>
        ) : Icon ? (
          <Icon className="mb-3 h-9 w-9 text-[#1A2530]" strokeWidth={1.6} />
        ) : null}

        <h3 className="font-display text-[18px] font-extrabold text-[#1A2530] tracking-[-0.015em] leading-snug">
          {service.title}
        </h3>
        {service.subtitle && (
          <p className="mt-0.5 text-[12px] font-medium text-[#4E6B99] tracking-[0.01em]">
            {service.subtitle}
          </p>
        )}
      </div>

      {/* Crisp Editorial Body Copy */}
      <div className="relative z-10 mt-3.5 space-y-2.5 text-left flex-1">
        <div>
          {service.built && (
            <span className="mb-0.5 block text-[10px] font-bold uppercase tracking-[0.1em] text-[#5F7392]">
              The Problem
            </span>
          )}
          <p className="text-[13.5px] leading-[1.58] text-[#263240]">{service.description}</p>
        </div>

        {service.built && (
          <div>
            <span className="mb-0.5 block text-[10px] font-bold uppercase tracking-[0.1em] text-[#5F7392]">
              {service.builtLabel ?? "What Vuka Built"}
            </span>
            <p className="text-[13.5px] leading-[1.58] text-[#263240]">{service.built}</p>
          </div>
        )}
      </div>

      {/* Highlighted Result / Target Outcome Box at Bottom */}
      {service.result && (
        <div className="relative z-10 mt-4 rounded-2xl bg-white/88 backdrop-blur-sm border border-white px-3.5 py-2.5 shadow-[0_4px_14px_rgba(26,37,48,0.04)]">
          <span
            className={cn(
              "block text-[10px] font-bold uppercase tracking-[0.1em]",
              service.isPlanned ? "text-[#B45309]" : "text-[#047857]"
            )}
          >
            {service.resultLabel ?? "The Result"}
          </span>
          <p className="mt-0.5 text-[13px] font-semibold leading-[1.45] text-[#1A2530]">
            {service.result}
          </p>
        </div>
      )}

      {/* Subtle bottom scrim matching services-card feel */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/30 to-transparent" />
    </motion.div>
  );
};

// Main exportable component
export const ServiceCarousel = ({
  services,
  activeId,
  onSelectService,
  setApi,
}: {
  services: Service[];
  activeId?: string;
  onSelectService?: (service: Service, index: number) => void;
  setApi?: (api: CarouselApi) => void;
}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <div ref={ref} className="w-full max-w-[1160px] mx-auto">
      <Carousel
        setApi={setApi}
        opts={{
          align: "start",
          loop: true,
        }}
        className="relative"
      >
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <CarouselContent>
            {services.map((service, index) => (
              <CarouselItem
                key={service.id ?? index}
                className="sm:basis-1/2 lg:basis-1/3"
              >
                <div className="p-1 h-full">
                  <ServiceCard
                    service={service}
                    index={index}
                    isActive={activeId ? activeId === service.id : false}
                    onSelect={() => onSelectService?.(service, index)}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </motion.div>

        <CarouselPrevious className="hidden sm:inline-flex -left-3 lg:-left-4 bg-white/90 border border-[#E5E7EB] hover:bg-white text-[#1A2530] shadow-[0_6px_18px_rgba(26,37,48,0.08)]" />
        <CarouselNext className="-right-1 sm:-right-3 lg:-right-4 bg-white/90 border border-[#E5E7EB] hover:bg-white text-[#1A2530] shadow-[0_6px_18px_rgba(26,37,48,0.08)]" />
      </Carousel>
    </div>
  );
};

export {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
};
