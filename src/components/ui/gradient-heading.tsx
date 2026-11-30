import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/src/lib/utils";

const headingVariants = cva(
  "font-display tracking-[-0.025em] pb-1 bg-clip-text text-transparent font-extrabold",
  {
    variants: {
      variant: {
        default: "bg-gradient-to-r from-[#1A2530] via-[#26384C] to-[#5B8DEF]",
        secondary: "bg-gradient-to-r from-[#4B5563] to-[#1A2530]",
        blue: "bg-gradient-to-r from-[#1A2530] to-[#2B6BF3]",
      },
      size: {
        default: "text-2xl sm:text-3xl lg:text-4xl",
        sm: "text-lg sm:text-xl lg:text-2xl",
        md: "text-xl sm:text-2xl lg:text-3xl",
        lg: "text-2xl sm:text-3xl lg:text-4xl",
        xl: "text-3xl sm:text-4xl lg:text-5xl",
        xxl: "text-4xl sm:text-5xl lg:text-6xl",
      },
      weight: {
        default: "font-bold",
        semi: "font-semibold",
        bold: "font-bold",
        black: "font-extrabold",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      weight: "bold",
    },
  }
);

export interface GradientHeadingProps
  extends React.HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof headingVariants> {
  as?: "h1" | "h2" | "h3" | "h4" | "p";
}

export function GradientHeading({
  children,
  variant,
  size,
  weight,
  className,
  as: Tag = "h2",
  ...props
}: GradientHeadingProps) {
  return (
    <Tag className={cn(headingVariants({ variant, size, weight, className }))} {...props}>
      {children}
    </Tag>
  );
}
