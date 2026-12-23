"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import { Cancel01Icon, Menu01Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";

export interface NavItem {
  name: string;
  /** The id of the section this item scrolls to. */
  section: string;
  icon: IconSvgElement;
}

/** The last section whose top has passed 40% of the screen height. */
function useActiveSection(items: NavItem[]) {
  const [active, setActive] = useState(items[0].section);

  useEffect(() => {
    const update = () => {
      const passed = items.filter(({ section }) => {
        const element = document.getElementById(section);
        return element && element.getBoundingClientRect().top <= window.innerHeight * 0.4;
      });
      setActive((passed.at(-1) ?? items[0]).section);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return active;
}

interface NavBarProps {
  items: NavItem[];
  /** Shown at the start of the bar. */
  logo?: ReactNode;
  /** A link shown at the end of the bar, or at the end of the menu on phones. */
  action?: ReactNode;
  className?: string;
}

/** Floating bar at the top of the page. On phones the items move into a dropdown menu. */
export function NavBar({ items, logo, action, className }: NavBarProps) {
  const active = useActiveSection(items);
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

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
      className={cn(
        "fixed top-3 left-1/2 z-50 flex w-[calc(100%-1.5rem)] max-w-4xl -translate-x-1/2 items-center justify-between gap-2 md:top-4",
        "rounded-full border border-navy/15 bg-white/95 py-1.5 pr-1.5 pl-4 shadow-[0_6px_24px_rgb(12_39_86/0.12)] backdrop-blur-lg sm:pl-6",
        className,
      )}
    >
      {logo}
      <ul className="hidden items-center gap-1 md:flex">
        {items.map(({ name, section }) => {
          const isActive = section === active;
          return (
            <li key={section}>
              <a
                href={`#${section}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative flex h-10 items-center rounded-full px-5 text-sm font-medium whitespace-nowrap transition-colors hover:text-primary",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                  isActive ? "text-primary" : "text-navy/80",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="lamp"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-primary/10"
                    initial={false}
                    transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 30 }}
                  >
                    <span className="absolute -top-1.75 left-1/2 h-1 w-8 -translate-x-1/2 rounded-t-full bg-primary">
                      <span className="absolute -top-2 -left-2 h-6 w-12 rounded-full bg-primary/25 blur-md" />
                      <span className="absolute -top-1 h-6 w-8 rounded-full bg-primary/25 blur-md" />
                    </span>
                  </motion.span>
                )}
                <span className="relative">{name}</span>
              </a>
            </li>
          );
        })}
      </ul>
      <div className="max-md:hidden">{action}</div>

      <button
        ref={toggle}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen(!open)}
        className="grid size-11 place-items-center rounded-full text-navy transition-colors hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-primary md:hidden"
      >
        <HugeiconsIcon icon={open ? Cancel01Icon : Menu01Icon} size={24} strokeWidth={2} aria-hidden="true" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
            onClick={(event) => {
              if ((event.target as Element).closest("a")) setOpen(false);
            }}
            className="absolute inset-x-0 top-full mt-2 rounded-3xl border border-navy/15 bg-white p-3 shadow-[0_16px_40px_rgb(12_39_86/0.2)] md:hidden"
          >
            <ul>
              {items.map(({ name, section, icon }) => (
                <li key={section}>
                  <a
                    href={`#${section}`}
                    aria-current={section === active ? "location" : undefined}
                    className={cn(
                      "flex h-13 items-center gap-3.5 rounded-2xl px-4 font-medium transition-colors hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-primary",
                      section === active ? "bg-primary/10 text-primary" : "text-navy",
                    )}
                  >
                    <HugeiconsIcon icon={icon} size={22} strokeWidth={2} aria-hidden="true" />
                    {name}
                  </a>
                </li>
              ))}
            </ul>
            {action && <div className="mt-3 [&>a]:h-12 [&>a]:justify-center [&>a]:text-base">{action}</div>}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
