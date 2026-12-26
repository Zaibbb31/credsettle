"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon, Menu01Icon } from "@hugeicons/core-free-icons";
import { ButtonLink } from "@/components/ui/kit";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Loans", href: "#loans" },
  { label: "How we help", href: "#help" },
  { label: "Steps", href: "#steps" },
  { label: "Calculator", href: "#calculator" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

/** Floating bar. Scrolling down folds the links away, scrolling up brings them back. */
export default function SiteNav() {
  const { scrollY } = useScroll();
  const [folded, setFolded] = useState(false);
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const moved = y - (scrollY.getPrevious() ?? 0);
    if (y < 200) setFolded(false);
    else if (Math.abs(moved) > 2) setFolded(moved > 0);
  });

  useEffect(() => {
    if (!open) return;
    const onOutside = (event: Event) => {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <nav
      ref={nav}
      aria-label="Main"
      onPointerEnter={() => setFolded(false)}
      onFocus={() => setFolded(false)}
      className="fixed inset-x-0 top-3 z-50 mx-auto flex w-fit items-center rounded-xl bg-white p-1.5 pl-4 shadow-bar ring-1 ring-navy/20 max-lg:w-[calc(100%-1.5rem)] max-lg:justify-between md:top-4"
    >
      <a href="#home" aria-label="CredSettle home" className="rounded-sm">
        <span className="logo h-6" />
      </a>

      <div
        className={cn(
          "hidden transition-[grid-template-columns,opacity] duration-500 ease-out motion-reduce:transition-none lg:grid",
          folded ? "grid-cols-[0fr] opacity-0" : "grid-cols-[1fr]",
        )}
      >
        <ul className="flex min-w-0 overflow-clip pl-5">
          {LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="flex h-11 items-center rounded-lg px-3.5 text-sm font-medium tracking-tight whitespace-nowrap decoration-sun decoration-4 underline-offset-6 -outline-offset-2 hover:underline"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center gap-1 lg:ml-6">
        <ButtonLink href={SITE.whatsapp} arrow className="h-11 text-sm sm:px-5">
          Book a call
        </ButtonLink>
        <button
          ref={toggle}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(!open)}
          className="grid size-11 place-items-center rounded-lg transition-colors hover:bg-navy/6 lg:hidden"
        >
          <HugeiconsIcon icon={open ? Cancel01Icon : Menu01Icon} size={22} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      <ul
        id="site-menu"
        hidden={!open}
        onClick={() => setOpen(false)}
        className="absolute inset-x-0 top-full mt-2 rounded-xl bg-white p-2 shadow-bar ring-1 ring-navy/20 lg:hidden"
      >
        {LINKS.map(({ label, href }) => (
          <li key={href}>
            <a href={href} className="flex h-12 items-center rounded-lg px-4 font-medium tracking-tight hover:bg-navy/6">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
