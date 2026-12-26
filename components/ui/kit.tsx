import type { ReactNode } from "react";
import Link from "next/link";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { NEW_TAB } from "@/lib/site";
import { cn } from "@/lib/utils";

export type Tone = "navy" | "sun" | "white";

const TILE: Record<Tone, string> = {
  navy: "bg-navy text-sun",
  sun: "bg-sun text-navy",
  white: "bg-white text-navy ring-1 ring-navy/10",
};

/** A rounded square holding an icon: used on the loan folders and in the statement. */
export function Tile({ icon, tone = "navy", className }: { icon: IconSvgElement; tone?: Tone; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-grid size-11 shrink-0 place-items-center rounded-[28%] shadow-soft", TILE[tone], className)}
    >
      <HugeiconsIcon icon={icon} strokeWidth={1.8} className="size-1/2" />
    </span>
  );
}

const BUTTON = {
  navy: "bg-navy text-white hover:bg-sun hover:text-navy",
  line: "text-navy ring-1 ring-navy/30 ring-inset hover:bg-navy hover:text-white",
};

export function ButtonLink({
  href,
  variant = "navy",
  arrow = false,
  prefetch,
  className,
  children,
}: {
  href: string;
  variant?: keyof typeof BUTTON;
  arrow?: boolean;
  prefetch?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      prefetch={prefetch}
      {...(href.startsWith("http") && NEW_TAB)}
      className={cn(
        "group inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 text-[0.9375rem] font-medium tracking-tight whitespace-nowrap transition-colors sm:px-6",
        BUTTON[variant],
        className,
      )}
    >
      {children}
      {arrow && (
        <HugeiconsIcon
          icon={ArrowRight02Icon}
          size={18}
          strokeWidth={2}
          aria-hidden="true"
          className="transition-transform group-hover:translate-x-1"
        />
      )}
    </Link>
  );
}

/** A tick made with a pen. */
export const PenTick = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 28 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cn("w-6 shrink-0", className)}>
    <path d="M3 13.5c2.6 1.6 4.4 4 5.8 7C12.600 12.500 18 6.500 25.500 2.500" />
  </svg>
);

export const Signature = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 160 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className={className}>
    <path d="M4 30C16 4 30 2 27 16s-18 22-7 10 20-16 21-3 12 3 20-6 9 13 21 3 16-9 28-1 20-2 42-6" />
  </svg>
);
