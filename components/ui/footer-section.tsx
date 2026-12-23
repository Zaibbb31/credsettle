"use client";

import type { ReactNode } from "react";
import { motion, type Variants } from "motion/react";
import { NEW_TAB } from "@/lib/site";
import { cn } from "@/lib/utils";

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

interface FooterProps {
  /** Contents of the coloured panel. */
  brand: ReactNode;
  columns: FooterColumn[];
  /** Sits at the bottom of the link panel. */
  children?: ReactNode;
  className?: string;
}

const PANELS: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const PANEL: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

/** Two panels: a grainy brand panel, and link columns with room for a closing note. */
export function Footer({ brand, columns, children, className }: FooterProps) {
  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={PANELS}
      className={cn("mx-auto grid w-full max-w-8xl gap-4 px-5 sm:px-8 lg:grid-cols-[1fr_2fr]", className)}
    >
      <motion.div
        variants={PANEL}
        className="scroll-text relative isolate flex min-h-80 flex-col justify-between gap-10 overflow-clip bg-primary p-6 text-white sm:p-10 lg:min-h-120"
      >
        <svg aria-hidden="true" className="absolute inset-0 -z-10 size-full opacity-40 mix-blend-multiply">
          <filter id="footer-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#footer-grain)" />
        </svg>
        {brand}
      </motion.div>

      <motion.div
        variants={PANEL}
        className="scroll-text flex flex-col justify-between gap-12 border border-navy/20 bg-white p-6 sm:p-10"
      >
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3">
          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
              <ul className="mt-3 text-navy/80">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(href.startsWith("http") && NEW_TAB)}
                      className="inline-block py-1.5 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        {children}
      </motion.div>
    </motion.footer>
  );
}
