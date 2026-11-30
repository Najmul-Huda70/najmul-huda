import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* ---------------------------------------------------------------------------
 * WatermarkHeading
 *
 * A composable section heading with a large faded watermark behind
 * a visible title — following shadcn / Radix UI conventions.
 *
 * Usage:
 *   <WatermarkHeading watermark="ABOUT" heading="About me" />
 *   <WatermarkHeading watermark="SERVICES" heading="What I do" size="lg" align="center" />
 * --------------------------------------------------------------------------- */

const watermarkHeadingVariants = cva("relative inline-flex items-center justify-center select-none", {
  variants: {
    size: {
      sm: "",
      default: "",
      lg: "",
    },
    align: {
      left: "",
      center: "mx-auto",
    },
  },
  defaultVariants: {
    size: "default",
    align: "center",
  },
});

const watermarkTextVariants = cva(
  "block font-sans font-black uppercase leading-none pointer-events-none select-none",
  {
    variants: {
      size: {
        sm: "text-[48px] sm:text-[64px] lg:text-[76px]",
        default: "text-[60px] sm:text-[82px] lg:text-[98px]",
        lg: "text-[80px] sm:text-[108px] lg:text-[130px]",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

const headingTextVariants = cva(
  "absolute inset-0 flex items-center font-sans font-bold tracking-tight text-text",
  {
    variants: {
      size: {
        sm: "text-2xl sm:text-3xl",
        default: "text-3xl sm:text-4xl",
        lg: "text-4xl sm:text-5xl lg:text-6xl",
      },
      align: {
        left: "justify-start",
        center: "justify-center",
      },
    },
    defaultVariants: {
      size: "default",
      align: "center",
    },
  }
);

export interface WatermarkHeadingProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof watermarkHeadingVariants> {
  /** Large faded text behind the heading (e.g. "ABOUT", "SERVICES") */
  watermark: string;
  /** Visible heading text (e.g. "About me", "What I do") */
  heading: string;
  /** Render heading as a specific HTML element. Defaults to "h2". */
  as?: "h1" | "h2" | "h3" | "h4";
}

const WatermarkHeading = React.forwardRef<HTMLDivElement, WatermarkHeadingProps>(
  (
    {
      className,
      watermark,
      heading,
      size,
      align,
      as: HeadingTag = "h2",
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(watermarkHeadingVariants({ size, align, className }))}
        {...props}
      >
        {/* Faded watermark */}
        <span
          className={cn(
            watermarkTextVariants({ size }),
            "text-black/[0.04] dark:text-white/[0.06]"
          )}
          aria-hidden="true"
        >
          {watermark}
        </span>

        {/* Visible heading — centered over watermark */}
        <HeadingTag className={cn(headingTextVariants({ size, align }))}>
          {heading}
        </HeadingTag>
      </div>
    );
  }
);
WatermarkHeading.displayName = "WatermarkHeading";

export { WatermarkHeading, watermarkHeadingVariants };
