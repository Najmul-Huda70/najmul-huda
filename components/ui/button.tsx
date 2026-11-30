import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium font-sans transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] select-none",
  {
    variants: {
      variant: {
        brand:
          "bg-brand-surface text-black hover:brightness-95 hover:shadow-[0_0_16px_rgb(var(--brand-surface)/0.35)]",
        default:
          "bg-[var(--btn-bg)] text-[var(--btn-text)] hover:bg-[var(--btn-hover)] shadow-sm",
        dark:
          "bg-neutral-900 dark:bg-surface2 text-white border border-border hover:bg-neutral-800 dark:hover:border-brand/40",
        secondary:
          "bg-surface2 text-text hover:bg-surface2/80",
        outline:
          "border border-border bg-bg text-text hover:bg-surface hover:border-brand/50",
        "brand-outline":
          "border border-brand/40 bg-transparent text-brand hover:bg-brand-surface/10",
        ghost:
          "text-text2 hover:text-text hover:bg-surface2",
        link:
          "text-text underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        default: "h-10 px-5 py-2.5 rounded-lg",
        sm: "h-8 px-3.5 text-xs rounded-md",
        lg: "h-11 px-6 py-3 text-sm rounded-lg",
        icon: "h-9 w-9 rounded-lg",
      },
    },
    defaultVariants: {
      variant: "brand",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      loading = false,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    if (asChild) {
      return (
        <Slot
          className={cn(buttonVariants({ variant, size, className }))}
          ref={ref}
          {...props}
        >
          {children}
        </Slot>
      );
    }

    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin shrink-0" />
        )}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
