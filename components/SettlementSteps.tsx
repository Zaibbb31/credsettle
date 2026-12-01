'use client';

import Link from 'next/link';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight01Icon } from '@inkheart/core-solid-rounded';

const CONCERN_TAGS = [
  { label: 'Personal loan', tone: 'bg-[#0B1733] text-white' },
  { label: 'Credit card dues', tone: 'bg-[#62CCFF] text-[#08203E]' },
  { label: 'Recovery calls', tone: 'bg-[#EEF4FF] text-[#0B1733]' },
  { label: 'Legal notices', tone: 'bg-[#0B1733] text-white' },
  { label: 'EMI relief', tone: 'bg-[#62CCFF] text-[#08203E]' },
];

/**
 * Three-step settlement timeline section placed directly below the settlement calculator.
 */
export default function SettlementSteps() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="w-full max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-tight text-[#0B1733] leading-[1.14]">
              Your journey from financial stress to settlement, simplified.
            </h2>
            <p className="text-base sm:text-lg font-normal text-slate-500 leading-relaxed max-w-2xl">
              Three clear steps. Dedicated support at every stage of your loan settlement journey.
            </p>
          </div>

          <Link
            href="#book-call"
            className="w-fit inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-xs sm:text-sm font-medium text-[#0B1733] hover:text-[#1F5EFF] shadow-[0_2px_10px_rgba(15,23,42,0.06)] transition-all duration-150 shrink-0"
          >
            <span>Learn more</span>
            <HugeiconsIcon icon={ArrowRight01Icon} size={15} />
          </Link>
        </div>

        {/* 3 Step Cards Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card 01: Sky-to-Blue Frame with Crisp White Inner Card */}
          <div className="rounded-3xl bg-gradient-to-b from-[#98C5FF] via-[#4C8DFF] to-[#1F5EFF] p-5 sm:p-6 shadow-[0_4px_20px_rgba(31,94,255,0.08)] flex flex-col">
            <div className="flex-1 rounded-2xl bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.05)] flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="inline-block text-[11px] font-medium tracking-wider uppercase text-[#1F5EFF]">
                  STEP 01 · GET STARTED
                </span>
                <h3 className="text-xl font-medium tracking-tight text-[#0B1733]">
                  We Understand Your Situation
                </h3>

                {/* Visual Concern Pills */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {CONCERN_TAGS.map((tag) => (
                    <span
                      key={tag.label}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-medium ${tag.tone}`}
                    >
                      {tag.label}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-xs sm:text-sm font-normal text-slate-500 leading-relaxed">
                Share your outstanding loans, financial difficulties and recovery concerns. Our team reviews your case and creates a settlement plan based on your situation.
              </p>
            </div>
          </div>

          {/* Card 02: Moody Cool-Blue Editorial Photographic Card */}
          <div className="relative min-h-[380px] sm:min-h-[420px] rounded-3xl overflow-hidden bg-[#18334E] shadow-[0_4px_20px_rgba(15,23,42,0.06)] flex flex-col justify-between p-6 sm:p-7">
            <img
              src="/steps/step-2.jpg"
              alt="Legal team negotiating loan settlement"
              className="absolute inset-0 w-full h-full object-cover object-[50%_22%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#0B1733]/75 via-[#0B1733]/20 to-[#08152C]/90"
            />

            <div className="relative z-10 space-y-1.5">
              <span className="inline-block text-[11px] font-medium tracking-wider uppercase text-blue-200/90">
                STEP 02 · NEGOTIATION
              </span>
              <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-white">
                We Handle &amp; Negotiate
              </h3>
            </div>

            <p className="relative z-10 text-xs sm:text-sm font-normal text-white/85 leading-relaxed">
              Our legal team communicates with lenders, handles legal notices and negotiates settlement offers on your behalf to help reduce your repayment burden.
            </p>
          </div>

          {/* Card 03: Soft Periwinkle Card with Bottom Closure Status Card */}
          <div className="rounded-3xl bg-[#E1ECFF] p-6 sm:p-7 shadow-[0_2px_14px_rgba(31,94,255,0.05)] flex flex-col justify-between space-y-6">
            <div className="space-y-2.5">
              <span className="inline-block text-[11px] font-medium tracking-wider uppercase text-[#1F5EFF]">
                STEP 03 · CLOSURE
              </span>
              <h3 className="text-xl sm:text-2xl font-medium tracking-tight leading-snug">
                <span className="text-[#0B1733]">Get Your </span>
                <span className="text-[#6F82A6]">Settlement Letter</span>
              </h3>
              <p className="text-xs sm:text-sm font-normal text-slate-600 leading-relaxed">
                Once you approve the offer, pay the lender directly and receive your official settlement documentation for your records.
              </p>
            </div>

            {/* Inner White Status Card */}
            <div className="rounded-2xl bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.04)] space-y-3">
              <p className="text-[11px] font-normal text-slate-400">
                Direct Lender Closure
              </p>
              <div className="text-2xl sm:text-[1.75rem] font-medium tracking-tight text-[#0B1733]">
                Official NOC Ready
              </div>
              <p className="text-xs font-normal text-slate-400">
                Verified settlement letter issued
              </p>
              <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full w-full rounded-full bg-[#1F5EFF]" />
              </div>
              <div className="flex items-center gap-4 pt-1 text-[11px] font-normal text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#0B1733]" />
                  Offer Approved
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#1F5EFF]" />
                  Loan Closed
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
