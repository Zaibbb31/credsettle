"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { CallBlockedIcon, FileVerifiedIcon, JusticeScale01Icon } from "@hugeicons/core-free-icons";
import { Tile } from "@/components/ui/kit";

const icon = "mx-[0.08em] size-[1.15em]";

const PARTS: ReactNode[] = [
  ..."CredSettle is a legal team".split(" "),
  <Tile key="law" icon={JusticeScale01Icon} className={icon} />,
  ..."that deals with your bank, takes on the calls".split(" "),
  <Tile key="calls" icon={CallBlockedIcon} tone="sun" className={icon} />,
  ..."and gets your settlement in writing.".split(" "),
  <Tile key="letter" icon={FileVerifiedIcon} className={icon} />,
];

function Part({ progress, at, children }: { progress: MotionValue<number>; at: number; children: ReactNode }) {
  const opacity = useTransform(progress, [at, at + 0.12], [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="reveal inline-flex align-middle">
      {children}
    </motion.span>
  );
}

/** What CredSettle is, in one sentence that inks in as it is scrolled past. */
export default function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.55"] });

  return (
    <section className="section">
      <p ref={ref} className="wrap relative text-center text-[clamp(1.75rem,4vw,3.375rem)] leading-[1.28] font-medium tracking-[-0.045em]">
        <span className="mx-auto block max-w-4xl text-balance">
          {PARTS.map((part, i) => (
            <span key={i}>
              <Part progress={scrollYProgress} at={(i / PARTS.length) * 0.88}>
                {part}
              </Part>{" "}
            </span>
          ))}
        </span>
      </p>
    </section>
  );
}
