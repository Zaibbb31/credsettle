'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  ArrowLeft02Icon,
  ArrowRight02Icon,
  BankIcon,
  Briefcase01Icon,
  Car01Icon,
  CheckmarkCircle02Icon,
  Coins01Icon,
  CreditCardIcon,
  SmartPhone01Icon,
} from '@inkheart/core-solid-rounded';

const SERVICES = [
  {
    id: 'personal-loan',
    title: 'Personal Loan',
    badge: 'Most Popular',
    description:
      'Built for individuals struggling with high personal loan EMIs and mounting bank pressure.',
    highlight: 'Up to 60% Off',
    icon: Coins01Icon,
    accentBg: 'bg-[#EEF4FF] text-[#1F5EFF]',
    features: [
      'Direct bank negotiation',
      'Stop recovery harassment',
      'Legal notice handling',
      'Structured payout options',
      'Official settlement NOC',
    ],
  },
  {
    id: 'credit-card-loan',
    title: 'Credit Card Loan',
    badge: 'Most Requested',
    description:
      'Escape compounding 40%+ annual card interest and penalties with a single agreed settlement.',
    highlight: 'Up to 65% Off',
    icon: CreditCardIcon,
    accentBg: 'bg-[#E6F7FF] text-[#0284C7]',
    features: [
      'Combine multiple cards',
      'Interest & fee waivers',
      'RBI-compliant call shield',
      'Written closure letter',
      'Credit rebuild roadmap',
    ],
  },
  {
    id: 'business-loan',
    title: 'Business Loan',
    badge: 'MSME Support',
    description:
      'Structured resolution for unsecured business loans, overdrafts, and cash-flow crunches.',
    highlight: 'Up to 55% Off',
    icon: Briefcase01Icon,
    accentBg: 'bg-[#EEF2FF] text-[#1F5EFF]',
    features: [
      'Cash-flow hardship review',
      'Bank & NBFC liaison',
      'Demand notice defense',
      'Zero upfront retainers',
      'Clean closure records',
    ],
  },
  {
    id: 'car-loan',
    title: 'Car Loan',
    badge: 'Auto Relief',
    description:
      'Settle overdue auto finance dues or post-auction shortfall balances on fair terms.',
    highlight: 'Up to 50% Off',
    icon: Car01Icon,
    accentBg: 'bg-[#E0F2FE] text-[#0369A1]',
    features: [
      'Shortfall balance relief',
      'Repossession notice help',
      'Direct lender mediation',
      'Late-penalty waivers',
      'Verified closure letter',
    ],
  },
  {
    id: 'nbfc-loan',
    title: 'NBFC Loan',
    badge: 'NBFC Shield',
    description:
      'Dedicated legal backing against aggressive NBFC recovery agents and arbitration notices.',
    highlight: 'Up to 60% Off',
    icon: BankIcon,
    accentBg: 'bg-[#EFF6FF] text-[#1F5EFF]',
    features: [
      'Arbitration representation',
      'Halt third-party agents',
      'Direct NBFC desk talks',
      'Transparent fee structure',
      'Official settlement letter',
    ],
  },
  {
    id: 'app-loan',
    title: 'App Loan',
    badge: 'Fast Relief',
    description:
      'Immediate protection against digital lending apps, unfair charges, and call harassment.',
    highlight: 'Stop Harassment',
    icon: SmartPhone01Icon,
    accentBg: 'bg-[#E6F7FF] text-[#0284C7]',
    features: [
      'RBI digital lending rules',
      'Stop contact harassment',
      'Hidden penalty challenges',
      'Legal escalation desk',
      'Verified closure proof',
    ],
  },
];

/**
 * Interactive 3-card service carousel placed above the testimonial section.
 * Left and right cards sit shorter beside the taller featured middle card,
 * and clicking prev/next shifts cards smoothly into and out of the center slot.
 */
export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(1);

  const total = SERVICES.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const activeService = SERVICES[activeIndex];

  return (
    <section
      id="services"
      className="py-16 lg:py-24 bg-[#FFFFFF] overflow-x-clip"
    >
      <div className="w-full max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-tight text-slate-900 leading-[1.15]">
            Choose relief. Built around your loan.
          </h2>
          <p className="text-sm sm:text-base font-normal text-slate-500 leading-relaxed">
            Transparent settlement support across personal loans, credit cards, NBFCs, and digital lenders—with zero hidden retainers.
          </p>
        </div>

        {/* Mobile Single Card View (< lg) */}
        <div className="mt-10 lg:hidden flex justify-center">
          <div className="w-full max-w-[370px] rounded-3xl overflow-hidden bg-white shadow-[0_6px_28px_rgba(15,23,42,0.08)]">
            <div className="bg-[#62CCFF] py-2 text-center text-xs font-medium text-[#08203E]">
              {activeService.badge}
            </div>
            <div className="bg-[#08203E] p-6 text-white space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center text-[#62CCFF]">
                  <HugeiconsIcon icon={activeService.icon} size={18} />
                </div>
                <h3 className="text-lg font-medium">{activeService.title}</h3>
              </div>
              <p className="text-xs font-normal text-slate-300 leading-relaxed">
                {activeService.description}
              </p>
            </div>
            <div className="bg-white p-6 space-y-5">
              <div className="text-2xl font-medium tracking-tight text-slate-900">
                {activeService.highlight}
              </div>
              <ul className="space-y-2.5">
                {activeService.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2.5 text-xs font-normal text-slate-600"
                  >
                    <HugeiconsIcon
                      icon={CheckmarkCircle02Icon}
                      size={15}
                      className="text-slate-400 shrink-0"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="#book-call"
                className="w-full inline-flex items-center justify-center py-3 rounded-xl text-sm font-medium text-white bg-[#1F5EFF] hover:bg-[#154ed8] shadow-[0_2px_10px_rgba(31,94,255,0.18)] transition-all"
              >
                Get started
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop 3-Card Interactive Stage (lg+) */}
        <div className="hidden lg:block relative mt-12 h-[590px] w-full">
          {SERVICES.map((service, index) => {
            let diff = (index - activeIndex + total) % total;
            if (diff > total / 2) diff -= total;

            const isCenter = diff === 0;
            const isLeft = diff === -1;
            const isRight = diff === 1;
            const isVisible = isCenter || isLeft || isRight;

            let transformClass = 'translate-x-0 scale-85 opacity-0 pointer-events-none z-0';
            if (isCenter) {
              transformClass = 'translate-x-0 scale-100 opacity-100 z-30';
            } else if (isLeft) {
              transformClass =
                '-translate-x-[345px] xl:-translate-x-[395px] scale-[0.94] opacity-100 z-20 cursor-pointer';
            } else if (isRight) {
              transformClass =
                'translate-x-[345px] xl:translate-x-[395px] scale-[0.94] opacity-100 z-20 cursor-pointer';
            } else if (diff === -2) {
              transformClass =
                '-translate-x-[540px] xl:-translate-x-[600px] scale-85 opacity-0 pointer-events-none z-10';
            } else if (diff === 2) {
              transformClass =
                'translate-x-[540px] xl:translate-x-[600px] scale-85 opacity-0 pointer-events-none z-10';
            }

            return (
              <div
                key={service.id}
                onClick={() => {
                  if (isLeft) handlePrev();
                  if (isRight) handleNext();
                }}
                style={{ left: '50%', top: '50%' }}
                className={`absolute -ml-[160px] xl:-ml-[180px] w-[320px] xl:w-[360px] -translate-y-1/2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${transformClass}`}
              >
                <div
                  className={`rounded-3xl overflow-hidden bg-white transition-all duration-500 ${
                    isCenter
                      ? 'shadow-[0_10px_35px_rgba(15,23,42,0.09)]'
                      : 'shadow-[0_4px_20px_rgba(15,23,42,0.05)]'
                  }`}
                >
                  {/* Top Popular Ribbon (visible only when card is in center) */}
                  <div
                    className={`overflow-hidden transition-all duration-500 bg-[#62CCFF] text-center text-xs font-medium text-[#08203E] ${
                      isCenter ? 'h-9 flex items-center justify-center opacity-100' : 'h-0 opacity-0'
                    }`}
                  >
                    {service.badge}
                  </div>

                  {/* Upper Header Block: Dark Navy for Center, Clean White for Side Cards */}
                  <div
                    className={`transition-colors duration-500 ${
                      isCenter
                        ? 'bg-[#08203E] text-white p-6 xl:p-7 space-y-4'
                        : 'bg-white text-slate-900 p-6 pb-5 space-y-3'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors duration-500 ${
                          isCenter ? 'bg-white/15 text-[#62CCFF]' : service.accentBg
                        }`}
                      >
                        <HugeiconsIcon icon={service.icon} size={18} />
                      </div>
                      <h3 className="text-lg font-medium tracking-tight">
                        {service.title}
                      </h3>
                    </div>

                    <p
                      className={`text-xs font-normal leading-relaxed transition-colors duration-500 ${
                        isCenter ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {service.description}
                    </p>
                  </div>

                  {/* Subtle separator on side white cards */}
                  {!isCenter && (
                    <div className="h-px w-full bg-slate-100" />
                  )}

                  {/* Lower Details Block */}
                  <div
                    className={`bg-white transition-all duration-500 ${
                      isCenter ? 'p-6 xl:p-7 space-y-5' : 'p-6 space-y-4'
                    }`}
                  >
                    <div
                      className={`font-medium tracking-tight text-slate-900 transition-all duration-500 ${
                        isCenter ? 'text-2xl xl:text-[1.75rem]' : 'text-2xl'
                      }`}
                    >
                      {service.highlight}
                    </div>

                    <ul className="space-y-2.5">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2.5 text-xs font-normal text-slate-600"
                        >
                          <HugeiconsIcon
                            icon={CheckmarkCircle02Icon}
                            size={15}
                            className="text-slate-400 shrink-0"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-1">
                      <Link
                        href="#book-call"
                        tabIndex={isVisible ? 0 : -1}
                        onClick={(e) => {
                          if (!isCenter) e.preventDefault();
                        }}
                        className={`w-full inline-flex items-center justify-center py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                          isCenter
                            ? 'bg-[#1F5EFF] hover:bg-[#154ed8] text-white shadow-[0_2px_10px_rgba(31,94,255,0.2)]'
                            : 'bg-slate-50 hover:bg-slate-100 text-slate-800 shadow-[0_1px_4px_rgba(15,23,42,0.04)]'
                        }`}
                      >
                        Get started
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Left & Right Arrow Controls Below the Cards */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous service"
            className="w-11 h-11 rounded-full bg-white text-slate-900 hover:bg-blue-50 hover:text-[#1F5EFF] shadow-[0_2px_10px_rgba(15,23,42,0.06)] flex items-center justify-center transition-all duration-150 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <HugeiconsIcon icon={ArrowLeft02Icon} size={18} />
          </button>

          <div className="flex items-center gap-1.5 px-2">
            {SERVICES.map((service, index) => (
              <button
                key={service.id}
                type="button"
                aria-label={`Select ${service.title}`}
                onClick={() => setActiveIndex(index)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  index === activeIndex
                    ? 'w-6 bg-[#1F5EFF]'
                    : 'w-1.5 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next service"
            className="w-11 h-11 rounded-full bg-white text-slate-900 hover:bg-blue-50 hover:text-[#1F5EFF] shadow-[0_2px_10px_rgba(15,23,42,0.06)] flex items-center justify-center transition-all duration-150 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <HugeiconsIcon icon={ArrowRight02Icon} size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
