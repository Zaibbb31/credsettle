"use client";

import { useRef } from "react";
import { useInView } from "motion/react";

/** Words gone over with a highlighter, once they are on screen. */
export function Mark({ children, className = "" }: { children: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.9, margin: "0px 0px -12% 0px" });
  return (
    <span ref={ref} data-on={seen} className={`mark ${className}`}>
      {children}
    </span>
  );
}
