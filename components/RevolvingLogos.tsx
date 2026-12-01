'use client';

import { useEffect, useState } from 'react';

const BANK_LOGOS = [
  { file: 'Clip path group 1.svg', name: 'American Express' },
  { file: 'Vector 3.svg', name: 'Axis Bank' },
  { file: 'Clip path group-8 1.svg', name: 'AU Small Finance Bank' },
  { file: 'Clip path group-7 1.svg', name: 'Punjab National Bank' },
  { file: 'Clip path group-6 1.svg', name: 'Partner Bank 5' },
  { file: 'Clip path group-5 1.svg', name: 'Partner Bank 6' },
  { file: 'Clip path group-4 1.svg', name: 'Partner Bank 7' },
  { file: 'Clip path group-3 1.svg', name: 'Partner Bank 8' },
  { file: 'Clip path group-2 1.svg', name: 'Partner Bank 9' },
  { file: 'Clip path group-1 1.svg', name: 'Partner Bank 10' },
  { file: 'Group 28 1.svg', name: 'Partner Bank 11' },
  { file: 'Mask group 1.svg', name: 'Partner Bank 12' },
];

const ORBIT_RADIUS_PCT = 38;
const STEP_DEGREES = 360 / BANK_LOGOS.length;
const TRANSITION_MS = 550;
const DWELL_MS = 1000;

/**
 * Step-revolving circle of bank logos around the centered CredSettle badge.
 * Each bank logo aligns with CredSettle at the top position, pauses for 1s,
 * and smoothly advances to the next logo.
 */
export default function RevolvingLogos() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => prev + 1);
    }, TRANSITION_MS + DWELL_MS);

    return () => clearInterval(timer);
  }, []);

  const wheelAngle = -(step * STEP_DEGREES);
  const counterAngle = step * STEP_DEGREES;
  const activeIndex = step % BANK_LOGOS.length;

  return (
    <div className="relative w-[340px] h-[212px] overflow-hidden sm:overflow-visible sm:w-[450px] sm:h-[450px] lg:w-[500px] lg:h-[500px] mx-auto select-none">
      <div className="relative w-[340px] h-[340px] sm:w-full sm:h-full">
        {/* Subtle Orbit Guide Track */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[76%] h-[76%] rounded-full bg-slate-50/45 shadow-[inset_0_0_0_1px_rgba(15,23,42,0.04)]"
        />

        {/* Vertical Capsule Connecting Top Aligned Bank Logo & Center CredSettle Logo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 z-10 rounded-full bg-white/95 backdrop-blur-sm shadow-[0_4px_20px_rgba(31,94,255,0.06)]
            w-[72px] top-[calc(12%-36px)] h-[calc(38%+72px)]
            sm:w-[92px] sm:top-[calc(12%-46px)] sm:h-[calc(38%+92px)]
            lg:w-[100px] lg:top-[calc(12%-50px)] lg:h-[calc(38%+100px)]"
        />

        {/* Revolving Wheel of Bank Logos */}
        <div
          style={{
            transform: `rotate(${wheelAngle}deg)`,
            transition: `transform ${TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
          }}
          className="absolute inset-0 z-20 will-change-transform"
        >
          {BANK_LOGOS.map((logo, index) => {
            const angleDeg = (index / BANK_LOGOS.length) * 360 - 90;
            const angleRad = (angleDeg * Math.PI) / 180;
            const x = 50 + ORBIT_RADIUS_PCT * Math.cos(angleRad);
            const y = 50 + ORBIT_RADIUS_PCT * Math.sin(angleRad);
            const isActive = index === activeIndex;

            return (
              <div
                key={logo.file}
                style={{
                  left: `${x.toFixed(4)}%`,
                  top: `${y.toFixed(4)}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <div
                  style={{
                    transform: `rotate(${counterAngle}deg)`,
                    transition: `transform ${TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                  }}
                  className="will-change-transform"
                >
                  <div
                    className={`w-[52px] h-[52px] sm:w-[68px] sm:h-[68px] lg:w-[74px] lg:h-[74px] rounded-full bg-white flex items-center justify-center p-2.5 sm:p-3 transition-all duration-300 ${
                      isActive
                        ? 'scale-105 shadow-[0_4px_18px_rgba(31,94,255,0.12)]'
                        : 'shadow-[0_2px_10px_rgba(15,23,42,0.04)]'
                    }`}
                  >
                    <img
                      src={encodeURI(`/Credsettle (2)/${logo.file}`)}
                      alt={logo.name}
                      className="w-full h-full object-contain"
                      loading="eager"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Bottom Fade to Cleanly Hide Lower Half While Keeping CredSettle Visible */}
        <div
          aria-hidden="true"
          className="sm:hidden pointer-events-none absolute inset-x-0 top-[184px] h-7 bg-gradient-to-t from-white via-white/85 to-transparent z-20"
        />

        {/* Center Hub: CredSettle Logo */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 rounded-full bg-white shadow-[0_4px_20px_rgba(31,94,255,0.1)] flex items-center justify-center p-2.5 sm:p-3.5
            w-[60px] h-[60px] sm:w-[76px] sm:h-[76px] lg:w-[82px] lg:h-[82px]"
        >
          <img
            src="/logo.svg"
            alt="CredSettle"
            className="w-full h-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
}
