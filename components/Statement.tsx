"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Mark } from "@/components/ui/Mark";

const WORDS = "CredSettle is a legal team that deals with your bank, takes on the calls and gets your settlement".split(" ");

function Word({ progress, at, children }: { progress: MotionValue<number>; at: number; children: string }) {
  const opacity = useTransform(progress, [at, at + 0.12], [0.18, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** What CredSettle is, in one sentence that inks in as it is scrolled past. */
export default function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.65"] });

  return (
    <section className="section">
      <div className="wrap">
        <p ref={ref} className="relative max-w-5xl text-[clamp(2rem,5.2vw,4.5rem)] leading-[1.12] font-semibold tracking-[-0.05em] text-pretty">
          {WORDS.map((word, i) => (
            <Word key={i} progress={scrollYProgress} at={(i / WORDS.length) * 0.88}>
              {word}
            </Word>
          ))}
          <Mark className="whitespace-nowrap">in writing.</Mark>
        </p>
      </div>
    </section>
  );
}
