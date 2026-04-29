import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", type = "button", ...props }, ref) => {
    const variants = {
      primary: "bg-slate-950 text-white hover:bg-slate-800 focus-visible:ring-slate-300",
      secondary: "border border-slate-200 bg-white text-slate-900 hover:bg-slate-50 focus-visible:ring-slate-200",
      ghost: "text-slate-700 hover:bg-slate-100 focus-visible:ring-slate-200",
      danger: "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-200"
    };

    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-4",
          variants[variant],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
