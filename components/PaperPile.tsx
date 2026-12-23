"use client";

import type { CSSProperties, ReactNode } from "react";
import { motion, useTransform, type MotionValue } from "motion/react";

/* All sizes are in cqmin (1% of the stage's shorter side). Papers are drawn in
   their final, stacked place; `x`, `y` and `r` are where each lies in the mess. */

type Paper = { x: number; y: number; r: number; className: string; body: ReactNode };

const Lines = ({ widths, className = "bg-navy/15" }: { widths: number[]; className?: string }) => (
  <span className="mt-[5cqmin] grid gap-[2.4cqmin]">
    {widths.map((w, i) => (
      <span key={i} className={`h-[1.1cqmin] ${className}`} style={{ width: `${w}%` }} />
    ))}
  </span>
);

const Title = ({ children }: { children: ReactNode }) => (
  <span className="block text-[6.4cqmin] leading-[0.95] font-semibold tracking-tight">{children}</span>
);

const PAPERS: Paper[] = [
  {
    x: -27, y: -17, r: -21, className: "bg-[#e9edf4] text-navy",
    body: <><Title>Card bill</Title><Lines widths={[90, 100, 70, 95, 60]} /></>,
  },
  {
    x: 28, y: 15, r: 19, className: "bg-navy text-white",
    body: <><Title>Legal notice</Title><Lines widths={[100, 92, 100, 64]} className="bg-white/30" /></>,
  },
  {
    x: -25, y: 19, r: 13, className: "bg-white text-navy",
    body: <><span className="mb-[4cqmin] block h-[3cqmin] bg-due" /><Title>EMI overdue</Title><Lines widths={[100, 84, 96, 50]} /></>,
  },
  {
    x: 25, y: -19, r: 11, className: "bg-due text-white",
    body: <><Title>Final notice</Title><Lines widths={[88, 100, 74]} className="bg-white/45" /></>,
  },
  {
    x: 2, y: 3, r: -7, className: "bg-white text-navy",
    body: (
      <>
        <Title>Missed calls</Title>
        <span className="mt-[4cqmin] grid text-[3.7cqmin] leading-none text-due">
          {["9:10 am", "9:42 am", "11:05 am", "1:30 pm", "4:20 pm"].map((time) => (
            <span key={time} className="border-t border-navy/15 py-[1.9cqmin]">{time}</span>
          ))}
        </span>
      </>
    ),
  },
];

function Sheet({ progress, paper, index }: { progress: MotionValue<number>; paper: Paper; index: number }) {
  const range = [0.08 + index * 0.05, 0.5 + index * 0.05];
  const x = useTransform(progress, range, [`${paper.x}cqmin`, "0cqmin"]);
  const y = useTransform(progress, range, [`${paper.y}cqmin`, "0cqmin"]);
  const rotate = useTransform(progress, range, [paper.r, 0]);
  return (
    // Each sheet rests a hair off the one below, so the stack reads as paper.
    <div className="paper-slot" style={{ "--i": index } as CSSProperties}>
      <motion.div style={{ x, y, rotate }} className={`scroll-text paper ${paper.className}`}>
        {paper.body}
      </motion.div>
    </div>
  );
}

export default function PaperPile({ progress }: { progress: MotionValue<number> }) {
  const letterY = useTransform(progress, [0.55, 0.8], ["210cqmin", "0cqmin"]);
  const letterR = useTransform(progress, [0.55, 0.8], [14, 0]);
  // The tidy stack takes far less room than the mess, so move in closer.
  const zoom = useTransform(progress, [0.35, 0.8], [1, 1.3]);
  const stamp = useTransform(progress, [0.84, 0.92], [2.4, 1]);
  const stampOpacity = useTransform(progress, [0.84, 0.88], [0, 1]);

  return (
    <div
      role="img"
      aria-label="A messy pile of loan notices is sorted into one neat stack, with a stamped settlement letter on top"
      className="paper-stage"
    >
      <motion.div style={{ scale: zoom }} className="absolute inset-0">
        {PAPERS.map((paper, i) => (
          <Sheet key={i} progress={progress} paper={paper} index={i} />
        ))}
        <div className="paper-slot" style={{ "--i": PAPERS.length } as CSSProperties}>
          <motion.div style={{ y: letterY, rotate: letterR }} className="scroll-text paper bg-white text-navy">
            <Title>
              Settlement <br />
              letter
            </Title>
            <Lines widths={[100, 92, 100, 78]} />
            <Lines widths={[96, 60]} />
            <motion.span style={{ scale: stamp, opacity: stampOpacity }} className="scroll-text paper-stamp">
              Settled
            </motion.span>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
