"use client";

import type { CSSProperties } from "react";
import { motion, useTransform, type MotionValue } from "motion/react";

const PILLARS = [150, 392, 634, 876, 1118, 1360];

/** Hero backdrop: a bank in soft blue tones. Its rupee seal turns into a tick once settled. */
export default function BankBackdrop({ progress }: { progress: MotionValue<number> }) {
  const rupee = useTransform(progress, [0.82, 0.88], [1, 0]);
  const tick = useTransform(progress, [0.86, 0.92], [0, 1]);

  return (
    <div aria-hidden="true" className="hero-sky">
      <svg viewBox="0 0 1600 1100" className="bank" fill="#fff">
        <defs>
          <linearGradient id="pillar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".13" />
            <stop offset=".55" stopColor="#fff" stopOpacity=".07" />
            <stop offset=".85" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g className="bank-roof">
          <path d="M800 10 1540 196H60z" opacity=".13" />
          <path d="M800 46 1390 184H210z" opacity=".07" />
          <path d="M84 206h1432v34H84z" opacity=".2" />
          <path d="M116 240h1368v14H116z" opacity=".1" />
        </g>

        {PILLARS.map((x, i) => (
          <g key={x} className="bank-pillar" style={{ "--i": i } as CSSProperties}>
            <path d={`M${x - 16} 264h122v18H${x - 16}z`} opacity=".2" />
            <path d={`M${x} 288h26v812h-26zM${x + 32} 288h26v812h-26zM${x + 64} 288h26v812h-26z`} fill="url(#pillar)" />
          </g>
        ))}

        <g transform="translate(800 122)" fill="none" stroke="#fff" strokeWidth="6">
          <circle r="47" fill="#0d62d3" strokeWidth="4" />
          <motion.path style={{ opacity: rupee }} d="M-17-23h36M-17-9h36M-13-23c30 0 30 28 0 28h-4l27 25" />
          <motion.path style={{ opacity: tick }} strokeWidth="8" d="m-20 1 14 14 27-29" />
        </g>
      </svg>
    </div>
  );
}
