"use client";

import type { ReactNode } from "react";
import { motion, type Variants } from "motion/react";

/* Each scene is drawn in its finished state; "off" is where its parts start.
   The parent card switches the scene to "on" when it scrolls into view. */

const NAVY = "var(--color-navy)";
const BLUE = "var(--color-primary)";
const DUE = "var(--color-due)";
const PALE = "#d5e8ff";

const from = (off: { x?: number; y?: number; scale?: number }, delay: number, bounce = 0.15): Variants => ({
  off: { opacity: 0, ...off },
  on: { opacity: 1, x: 0, y: 0, scale: 1, transition: { type: "spring", duration: 0.8, bounce, delay } },
});

/** Scenes stand on the bottom edge and hug the right side of the card. */
const Scene = ({ bg, children }: { bg: string; children: ReactNode }) => (
  <svg viewBox="0 0 1000 620" preserveAspectRatio="xMaxYMax meet" className="size-full" style={{ background: bg }}>
    {children}
  </svg>
);

/** The lawyer cuts a client's bill and the part in red drops away. */
export function BillScene() {
  return (
    <Scene bg={PALE}>
      <motion.g className="scroll-text" variants={from({ x: 80 }, 0.1)}>
        <image href="/art/girl.webp" y="22" width="280" transform="translate(1011 0) scale(-1 1)" />
      </motion.g>
      <motion.image className="scroll-text" variants={from({ x: -80 }, 0.1)} href="/art/lawyer.webp" x="40" y="26" width="310" />
      <motion.g
        className="scroll-text"
        variants={{ off: { y: -34, x: -8 }, on: { y: 0, x: 0, transition: { type: "spring", duration: 1, bounce: 0.3, delay: 1.1 } } }}
      >
        <g transform="rotate(9 590 530)" strokeLinejoin="round">
          <path d="M490 462h196v130H490z" fill={DUE} stroke={NAVY} strokeWidth="4" />
          <path d="M518 496h140M518 526h98M518 556h120" stroke="#fff" strokeWidth="12" opacity=".75" />
        </g>
      </motion.g>
      <motion.g className="scroll-text" variants={from({ y: -60 }, 0.3)}>
        <path d="M490 60h196v364H490z" fill="#fff" stroke={NAVY} strokeWidth="4" />
        <text x="516" y="124" fill={NAVY} fontSize="42" fontWeight="600" letterSpacing="-1">You pay</text>
        <path d="M518 168h140M518 206h98M518 244h120M518 282h140M518 320h84" stroke={PALE} strokeWidth="13" />
      </motion.g>
      <motion.g className="scroll-text" variants={from({ x: -90 }, 0.7, 0)}>
        <g strokeLinejoin="round" stroke={NAVY} strokeWidth="4">
          <path d="M432 432 700 408 706 416 436 462z" fill="#fff" />
          <path d="M432 446 696 470 702 462 436 418z" fill="#c9d4e3" />
        </g>
        <g fill={PALE} stroke={BLUE} strokeWidth="20">
          <path d="m440 436-60 40M440 444l-60-40" />
          <circle cx="352" cy="386" r="30" />
          <circle cx="352" cy="494" r="30" />
        </g>
        <circle cx="452" cy="440" r="8" fill={NAVY} />
      </motion.g>
    </Scene>
  );
}

const CALLS = ["9:10 am", "11:45 am", "4:20 pm"];

/** Recovery calls come in and the lawyer answers each one. */
export function CallsScene() {
  return (
    <Scene bg={DUE}>
      {CALLS.map((time, i) => (
        <motion.g key={time} className="scroll-text" variants={from({ x: -200 }, 0.1 + i * 0.14)}>
          <g transform={`translate(${36 + (i % 2) * 34} ${56 + i * 174})`}>
            <path d="M0 0h500v146H0z" fill="#fff" stroke={NAVY} strokeWidth="4" />
            <path
              transform="translate(32 40) scale(2.9)"
              d="M5 1c2 0 4 5 3 6L6 9c1 4 3 6 7 7l2-2c1-1 6 1 6 3 0 3-2 5-5 5C8 21 1 14 1 6c0-3 1-5 4-5z"
              fill={DUE}
            />
            <text x="120" y="66" fill={NAVY} fontSize="36" fontWeight="600" letterSpacing="-0.5">Recovery agent</text>
            <text x="120" y="110" fill={NAVY} fontSize="30">{time}</text>
            <motion.g className="scroll-text" variants={from({ scale: 0 }, 0.9 + i * 0.25, 0.35)}>
              <circle cx="438" cy="73" r="34" fill={BLUE} />
              <path d="m422 74 12 12 22-25" fill="none" stroke="#fff" strokeWidth="8" />
            </motion.g>
          </g>
        </motion.g>
      ))}
      <motion.g className="scroll-text" variants={from({ x: 90 }, 0.4)}>
        <image href="/art/lawyer.webp" width="324" y="20" transform="translate(984 0) scale(-1 1)" />
        <image href="/art/phone.webp" x="590" y="350" width="132" transform="rotate(-6 656 456)" />
      </motion.g>
    </Scene>
  );
}

/** The bank's letter is signed, then stamped, beside the clients. */
export function LetterScene() {
  return (
    <Scene bg="#a9d3ff">
      <motion.g className="scroll-text" variants={from({ x: -80 }, 0.1)}>
        <image href="/art/couple.webp" width="612" y="26" transform="translate(630 0) scale(-1 1)" />
        {/* The tick on their copy, turned the right way round again. */}
        <circle cx="226" cy="454" r="32" fill="#0062f0" />
        <path d="m211 455 11 11 20-24" fill="none" stroke="#fff" strokeWidth="8" />
      </motion.g>
      <motion.g className="scroll-text" variants={from({ y: 120 }, 0.3)}>
        <path d="M580 44h370v534H580z" fill="#fff" stroke={NAVY} strokeWidth="4" strokeLinejoin="round" />
        <text x="614" y="112" fill={NAVY} fontSize="40" fontWeight="600" letterSpacing="-0.5">Settlement letter</text>
        <path d="M616 158h296M616 194h260M616 230h296M616 266h190" stroke={PALE} strokeWidth="13" />
        <motion.path
          d="M622 512c16-40 38-46 35-16s-26 35-9 14 26-26 28-5 16 5 26-9 12 21 28 5 21-14 37-2"
          fill="none"
          stroke={NAVY}
          strokeWidth="6"
          variants={{ off: { pathLength: 0 }, on: { pathLength: 1, transition: { duration: 0.9, delay: 0.9 } } }}
        />
      </motion.g>
      <g transform="rotate(-9 790 372)">
        <motion.g className="scroll-text" variants={from({ scale: 2.2 }, 1.7, 0.2)}>
          <path d="M660 326h260v88H660z" fill="#fff" stroke={BLUE} strokeWidth="10" />
          <text x="790" y="391" fill={BLUE} fontSize="60" fontWeight="700" textAnchor="middle">Settled</text>
        </motion.g>
      </g>
    </Scene>
  );
}

/** The lawyer and the clients shake hands in front of the bank. */
export function LawyerScene() {
  return (
    <Scene bg={PALE}>
      <motion.image className="scroll-text" variants={from({ y: 60 }, 0.1)} href="/art/scene.webp" x="0" y="13" width="1000" />
    </Scene>
  );
}
