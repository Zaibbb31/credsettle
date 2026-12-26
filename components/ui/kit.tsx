import type { ReactNode } from "react";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { NEW_TAB } from "@/lib/site";
import { cn } from "@/lib/utils";

export type Tone = "navy" | "sun" | "white";

const TILE: Record<Tone, string> = {
  navy: "bg-navy text-sun",
  sun: "bg-sun text-navy",
  white: "bg-white text-navy ring-1 ring-navy/10",
};

/** A rounded square holding an icon: the site's main motif. */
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

/** Names a section, above its title. */
export function Tag({ icon, children }: { icon: IconSvgElement; children: ReactNode }) {
  return (
    <p className="mb-5 flex w-fit items-center gap-1.5 text-sm font-medium tracking-tight">
      <span aria-hidden="true" className="grid h-8 w-10 place-items-center rounded-lg bg-sun text-navy">
        <HugeiconsIcon icon={icon} size={17} strokeWidth={2} />
      </span>
      <span className="flex h-8 items-center rounded-lg bg-white px-3 text-navy ring-1 ring-navy/12 ring-inset">{children}</span>
    </p>
  );
}

const BUTTON = {
  navy: "bg-navy text-white hover:bg-sun hover:text-navy",
  quiet: "bg-navy/7 text-navy hover:bg-navy/12",
};

export function ButtonLink({
  href,
  variant = "navy",
  arrow = false,
  className,
  children,
}: {
  href: string;
  variant?: keyof typeof BUTTON;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      {...(href.startsWith("http") && NEW_TAB)}
      className={cn(
        "group inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-[0.9375rem] font-medium tracking-tight whitespace-nowrap transition-colors sm:px-6",
        BUTTON[variant],
        className,
      )}
    >
      {children}
      {arrow && (
        <HugeiconsIcon
          icon={ArrowRight01Icon}
          size={17}
          strokeWidth={2.2}
          aria-hidden="true"
          className="transition-transform group-hover:translate-x-0.5"
        />
      )}
    </a>
  );
}
