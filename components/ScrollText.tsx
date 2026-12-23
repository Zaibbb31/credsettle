"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

/* Every animated element carries .scroll-text, which globals.css pins to its
   final state for reduced motion and when scripting is off. */

function TitleWord({ progress, range, children }: { progress: MotionValue<number>; range: [number, number]; children: string }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, ["0.35em", "0em"]);
  return (
    <motion.span style={{ opacity, y }} className="scroll-text inline-block">
      {children}
    </motion.span>
  );
}

/** A heading whose words light up one after another, following the scroll. */
export function ScrollTitle({ lines, className = "" }: { lines: string[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  // Complete once the heading reaches the middle of the screen.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.5"] });
  const words = lines.flatMap((line, l) => line.split(" ").map((word, w) => ({ word, breakBefore: l > 0 && w === 0 })));
  const step = 1 / (words.length + 1);

  return (
    <h2 ref={ref} className={`relative ${className}`}>
      {words.map(({ word, breakBefore }, i) => (
        <span key={i}>
          {breakBefore && <br />}
          <TitleWord progress={scrollYProgress} range={[i * step, (i + 2) * step]}>
            {word}
          </TitleWord>{" "}
        </span>
      ))}
    </h2>
  );
}
