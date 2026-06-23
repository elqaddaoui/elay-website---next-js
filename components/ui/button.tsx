import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-elay-cyan disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-white text-ink hover:bg-elay-yellow",
        gradient: "bg-elay-gradient text-ink shadow-[0_10px_40px_-10px_rgba(255,61,139,.5)] hover:shadow-[0_20px_60px_-10px_rgba(91,108,255,.6)]",
        ghost: "bg-white/5 text-white hover:bg-white/10 border border-white/10",
        outline: "border border-white/20 text-white hover:bg-white/5",
      },
      size: { sm: "h-9 px-4 text-sm", default: "h-12 px-7 text-sm", lg: "h-14 px-9 text-base" },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> { asChild?: boolean; }
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
});
Button.displayName = "Button";
export { buttonVariants };
