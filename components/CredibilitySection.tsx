'use client';

import { HugeiconsIcon } from '@hugeicons/react';
import {
  CheckmarkCircle02Icon,
  LockIcon,
  ShieldCheckIcon,
} from '@inkheart/core-solid-rounded';

const MEDIA_LOGOS = [
  { src: '/media/media1.svg', alt: 'Featured Media Publication 1' },
  { src: '/media/media2.svg', alt: 'Featured Media Publication 2' },
  { src: '/media/media3.svg', alt: 'Featured Media Publication 3' },
  { src: '/media/media4.svg', alt: 'Featured Media Publication 4' },
];

const CREDIBILITY_PILLARS = [
  {
    title: 'RBI-compliant process',
    description:
      'Every negotiation and settlement agreement strictly follows Reserve Bank of India guidelines and lawful borrower protection standards.',
    icon: ShieldCheckIcon,
    iconBg: 'bg-blue-50 text-[#1F5EFF]',
  },
  {
    title: 'Direct lender verification',
    description:
      'You pay your bank or NBFC directly only after receiving an official, verifiable written settlement letter—zero middleman risk.',
    icon: CheckmarkCircle02Icon,
    iconBg: 'bg-emerald-50 text-emerald-600',
  },
  {
    title: 'Complete client privacy',
    description:
      'Your financial hardship records, loan accounts, and identity stay strictly confidential with end-to-end encrypted data handling.',
    icon: LockIcon,
    iconBg: 'bg-indigo-50 text-[#1F5EFF]',
  },
];

/**
 * Credibility and media recognition section placed directly below the services carousel.
 */
export default function CredibilitySection() {
  return (
    <section className="py-16 lg:py-24 bg-[#FFFFFF]">
      <div className="w-full max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header + Media Logos Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-xl space-y-3">
            <span className="inline-block text-[11px] font-medium tracking-wider uppercase text-slate-400">
              TRUST &amp; CREDIBILITY
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-tight text-slate-900 leading-[1.14]">
              Built to the standard
              <br />
              your peace demands
            </h2>
            <p className="text-sm sm:text-base font-normal text-slate-500 leading-relaxed max-w-md">
              Legal transparency, verified lender settlements, and featured coverage across India&apos;s leading financial publications.
            </p>
          </div>

          {/* Right: Circular Media Logos */}
          <div className="flex flex-col items-start lg:items-end gap-3">
            <span className="text-xs font-normal text-slate-400">
              Featured in leading media
            </span>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {MEDIA_LOGOS.map((media) => (
                <div
                  key={media.src}
                  className="w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full bg-white shadow-[0_2px_12px_rgba(15,23,42,0.05)] flex items-center justify-center p-3"
                >
                  <img
                    src={media.src}
                    alt={media.alt}
                    className="w-full h-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom 3 Credibility Pillar Cards */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {CREDIBILITY_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl bg-[#F6F7F9] p-6 sm:p-7 shadow-[0_1px_6px_rgba(15,23,42,0.02)] space-y-3"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${pillar.iconBg}`}
                >
                  <HugeiconsIcon icon={pillar.icon} size={17} />
                </div>
                <h3 className="text-base font-medium tracking-tight text-slate-900">
                  {pillar.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm font-normal text-slate-500 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
