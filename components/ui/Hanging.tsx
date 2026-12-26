"use client";

import type { CSSProperties, PointerEvent, ReactNode } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";

/** A sheet clipped to a string. Brushing past it sets it swinging. */
export function Hanging({ index = 0, className = "", string, children }: { index?: number; className?: string; string: string; children: ReactNode }) {
  const rotate = useMotionValue(0);
  const still = useReducedMotion();

  const push = (event: PointerEvent) => {
    if (still) return;
    animate(rotate, 0, { type: "spring", stiffness: 24, damping: 1.8, velocity: event.movementX < 0 ? 55 : -55 });
  };

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute top-0 ${className}`}>
      <motion.div style={{ rotate, transformOrigin: "top" }}>
        <div className="sway flex flex-col items-center" style={{ "--i": index } as CSSProperties}>
          <span className={`w-px bg-navy/45 ${string}`} />
          <svg viewBox="0 0 34 24" className="relative z-10 -mb-2 w-7" fill="none">
            <path d="M12 9a5 5 0 1 1 10 0" stroke="#000c6f" strokeWidth="1.8" />
            <path d="M8 9h18l4 13H4z" fill="#000c6f" />
          </svg>
          <div onPointerEnter={push} className="pointer-events-auto w-full">
            {children}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
