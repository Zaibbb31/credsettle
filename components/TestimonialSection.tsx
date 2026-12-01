'use client';

import { useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowLeft02Icon, ArrowRight02Icon } from '@inkheart/core-solid-rounded';

const TESTIMONIALS = [
  {
    name: 'Priya Raman',
    detail: 'Settled ₹6.4L across 2 credit cards',
    quote:
      '“I used to dread every unknown phone call. CredSettle stepped in, negotiated directly with the banks, and closed everything for less than half — I finally sleep peacefully.”',
    image: '/testimonials/human-1.jpg',
    position: 'object-[50%_22%]',
  },
  {
    name: 'Rohan Kulkarni',
    detail: 'Settled ₹8.2L personal loan',
    quote:
      '“After losing my job, the compounding interest felt impossible. Their team handled every bank conversation calmly and secured a written settlement I could actually afford.”',
    image: '/testimonials/human-2.jpg',
    position: 'object-[50%_20%]',
  },
  {
    name: 'Arjun Verma',
    detail: 'Settled ₹5.5L personal & card dues',
    quote:
      '“Zero pressure, complete transparency, and real results. Knowing an experienced team was negotiating on my behalf lifted a huge weight off my shoulders.”',
    image: '/testimonials/human-3.jpg',
    position: 'object-[50%_22%]',
  },
  {
    name: 'Ananya Nair',
    detail: 'Settled ₹4.8L credit card & loan dues',
    quote:
      '“No judgment, no false promises — just honest guidance from day one. Having someone in my corner gave me my confidence and my mornings back.”',
    image: '/testimonials/human-4.jpg',
    position: 'object-[50%_18%]',
  },
];

/**
 * Full-bleed atmospheric testimonial carousel with interactive prev/next controls
 * that transition both the portrait image and client quote.
 */
export default function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section
      id="about"
      aria-label="Client Testimonials"
      className="relative w-full h-[540px] sm:h-[620px] lg:h-[700px] overflow-hidden bg-[#1a3b5c]"
    >
      {/* Crossfading Portrait Backgrounds */}
      {TESTIMONIALS.map((item, index) => (
        <img
          key={item.image}
          src={item.image}
          alt={item.name}
          className={`absolute inset-0 w-full h-full object-cover ${item.position} transition-opacity duration-500 ${
            index === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        />
      ))}

      {/* Atmospheric Slate & Ocean-Blue Bottom Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0D568C] via-[#0D568C]/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0B2239]/55 via-[#0B2239]/20 to-transparent"
      />

      {/* Foreground Quote & Carousel Controls */}
      <div className="relative z-10 h-full w-full max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-12 sm:pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs sm:text-sm font-normal text-white/70 tracking-wide">
              {current.name} · {current.detail}
            </p>
            <blockquote className="text-lg sm:text-2xl lg:text-[1.65rem] font-normal text-white/95 leading-[1.38] tracking-tight">
              {current.quote}
            </blockquote>
          </div>

          {/* Left / Right Arrow Buttons */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-slate-900 hover:bg-blue-50 shadow-[0_2px_10px_rgba(15,23,42,0.12)] flex items-center justify-center transition-transform duration-150 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <HugeiconsIcon icon={ArrowLeft02Icon} size={18} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-slate-900 hover:bg-blue-50 shadow-[0_2px_10px_rgba(15,23,42,0.12)] flex items-center justify-center transition-transform duration-150 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <HugeiconsIcon icon={ArrowRight02Icon} size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
