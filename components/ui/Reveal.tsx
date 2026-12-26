"use client";

import type { ReactNode } from "react";
import { motion, MotionConfig } from "motion/react";

/** Rises into place the first time it scrolls into view. */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] }}
        className={`reveal ${className}`}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
