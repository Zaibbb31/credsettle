'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { HugeiconsIcon } from '@hugeicons/react';
import { Image01Icon } from '@inkheart/core-solid-rounded';

const WHY_US_SLIDES = [
  {
    tab: 'Zero Calls',
    text: 'Our legal team steps in between you and recovery agents—stopping relentless calls and redirecting lender communication through RBI-compliant channels.',
  },
  {
    tab: 'Save 60%',
    text: 'We negotiate directly with banks and NBFCs around your genuine hardship, cutting compounding interest so you can settle for a fraction of what you owe.',
  },
  {
    tab: 'Legal Cover',
    text: 'From handling demand notices to verifying official settlement letters, dedicated legal specialists protect your rights before you pay a single rupee.',
  },
  {
    tab: 'Full Dignity',
    text: 'No upfront retainers, no judgment, and no hidden fees—just transparent guidance, verified closure documents, and a clear fresh start.',
  },
];

function RollingText({ text }: { text: string }) {
  return (
    <span className="relative inline-block overflow-hidden align-middle">
      <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
        {text}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0"
      >
        {text}
      </span>
    </span>
  );
}

/**
 * Interactive 4-tab "Why Us" showcase section with sliding #1F5EFF pill indicator
 * and frosted glass quote card placed directly above the testimonial section.
 */
export default function WhyUsSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % WHY_US_SLIDES.length);
    }, 5500);

    return () => clearInterval(timer);
  }, [activeSlide]);

  const handleTabClick = (index: number) => {
    setActiveSlide(index);
  };

  return (
    <section className="w-full bg-[#FFFFFF] pb-20 sm:pb-28 pt-12 sm:pt-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-8xl mx-auto flex flex-col items-center">
        

        {/* Heading */}
        <h2 className="mt-5 text-center text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-slate-900 leading-tight">
          Built for your peace of mind.
        </h2>

        {/* 4 Tabs Segmented Bar with Sliding #1F5EFF Indicator */}
        <div className="mt-8 sm:mt-10 w-full max-w-6xl bg-slate-200/40 rounded-full p-1.5 relative flex items-center">
          {/* Animated #1F5EFF Pill Indicator */}
          <div
            className="absolute top-1.5 bottom-1.5 rounded-full bg-[#1F5EFF] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-[0_2px_8px_rgba(31,94,255,0.2)]"
            style={{
              width: 'calc(25% - 6px)',
              left: `calc(${activeSlide * 25}% + 3px)`,
            }}
          />

          {/* Tab Buttons */}
          {WHY_US_SLIDES.map((slide, index) => (
            <button
              key={slide.tab}
              type="button"
              onClick={() => handleTabClick(index)}
              className={`group relative z-10 w-1/4 text-center py-2.5 sm:py-3.5 px-1 text-[11px] sm:text-sm md:text-base font-medium transition-colors duration-300 rounded-full select-none cursor-pointer whitespace-nowrap ${
                activeSlide === index
                  ? 'text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <RollingText text={slide.tab} />
            </button>
          ))}
        </div>

        {/* Image Card Container with Inner Frosted Glass Card */}
        <div className="mt-6 sm:mt-8 w-full max-w-6xl h-[380px] sm:h-[460px] md:h-[520px] lg:h-[560px] rounded-3xl sm:rounded-[36px] overflow-hidden relative shadow-[0_4px_20px_rgba(15,23,42,0.05)] bg-[#142c47]">
          <Image
            src="/bg.jpg"
            alt="Built for your peace of mind"
            fill
            sizes="(max-width: 1280px) 100vw, 1152px"
            className="object-cover object-center"
            priority
          />

          {/* Inner Frosted Glass Card */}
          <div className="absolute inset-4 sm:inset-5 md:inset-6 rounded-2xl sm:rounded-[28px] bg-black/25 backdrop-blur-md overflow-hidden flex items-center justify-center">
            {WHY_US_SLIDES.map((slide, index) => (
              <div
                key={slide.tab}
                className={`absolute inset-0 flex items-center justify-center px-6 sm:px-14 md:px-20 text-center transition-all duration-700 ease-in-out ${
                  activeSlide === index
                    ? 'opacity-100 scale-100 translate-y-0'
                    : 'opacity-0 scale-95 translate-y-3 pointer-events-none'
                }`}
              >
                <p className="max-w-3xl text-xl sm:text-3xl md:text-4xl lg:text-[30px] font-normal tracking-tight text-white leading-[1.3]">
                  {slide.text}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom-left subtle solid image icon badge */}
          <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-black/35 backdrop-blur-sm flex items-center justify-center text-white/85 pointer-events-none">
            <HugeiconsIcon icon={Image01Icon} size={15} className="text-white/90" />
          </div>
        </div>
      </div>
    </section>
  );
}
