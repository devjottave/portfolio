import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline";

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(
    "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-medium transition duration-200 active:scale-[.97]",
    variant === "primary" ? "bg-accent text-white hover:bg-accent-strong" : "border border-foreground/25 hover:border-foreground/60 hover:bg-foreground/5",
    className,
  );
}

export function ButtonLink({ variant, className, ...props }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}
