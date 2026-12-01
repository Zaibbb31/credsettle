'use client';

import { useState } from 'react';

const MIN_AMOUNT = 100_000; // ₹1 Lakh
const MAX_AMOUNT = 1_000_000; // ₹10 Lakh
const STEP_AMOUNT = 25_000;

const formatINR = (value: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);

const getSliderBackground = (value: number) => {
  const pct = ((value - MIN_AMOUNT) / (MAX_AMOUNT - MIN_AMOUNT)) * 100;
  return `linear-gradient(to right, #08203E 0%, #08203E ${pct}%, rgba(8, 32, 62, 0.2) ${pct}%, rgba(8, 32, 62, 0.2) 100%)`;
};

/**
 * Interactive settlement estimator section with personal loan and credit card sliders (₹1L–₹10L).
 */
export default function SettlementCalculator() {
  const [personalLoan, setPersonalLoan] = useState(300_000);
  const [creditCardLoan, setCreditCardLoan] = useState(200_000);

  const totalDebt = personalLoan + creditCardLoan;
  const minSettlement = Math.round(totalDebt * 0.4);
  const maxSettlement = Math.round(totalDebt * 0.55);

  return (
    <section id="calculator" className="py-16 lg:py-24 bg-white">
      <div className="w-full max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Heading & Copy */}
          <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.875rem] font-medium tracking-tight text-slate-900 leading-[1.12]">
              One fair settlement.
              <br />
              Nothing hidden.
            </h2>

            <p className="text-base sm:text-lg font-normal text-slate-500 leading-relaxed max-w-md mx-auto lg:mx-0">
              Adjust your personal loan and credit card balances to preview what you could settle for—transparent negotiation, no hidden fees, and a clear path forward.
            </p>
          </div>

          {/* Right Column: Interactive Sky-Blue Estimate Card */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[490px] rounded-3xl bg-[#1F5EFF] p-7 sm:p-9 shadow-[0_4px_24px_rgba(31,94,255,0.08)] text-[#08203E]">
              <p className="text-xs font-medium text-[#FFFFFF]/75">Estimate</p>

              {/* Personal Loan Slider */}
              <div className="mt-5 space-y-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="personal-loan-slider"
                    className="text-xs font-normal text-[#FFFFFF]/80"
                  >
                    Personal loan
                  </label>
                  <span className="text-xs font-normal text-[#FFFFFF]/60">
                    ₹1L – ₹10L
                  </span>
                </div>
                <div className="text-2xl sm:text-3xl font-medium tracking-tight text-[#FFFFFF] tabular-nums">
                  {formatINR(personalLoan)}
                </div>
                <input
                  id="personal-loan-slider"
                  type="range"
                  min={MIN_AMOUNT}
                  max={MAX_AMOUNT}
                  step={STEP_AMOUNT}
                  value={personalLoan}
                  onChange={(e) => setPersonalLoan(Number(e.target.value))}
                  style={{ background: getSliderBackground(personalLoan) }}
                  className="settlement-slider w-full"
                />
              </div>

              {/* Credit Card Loan Slider */}
              <div className="mt-6 space-y-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="credit-card-slider"
                    className="text-xs font-normal text-[#FFFFFF]/80"
                  >
                    Credit card loan
                  </label>
                  <span className="text-xs font-normal text-[#FFFFFF]/60">
                    ₹1L – ₹10L
                  </span>
                </div>
                <div className="text-2xl sm:text-3xl font-medium tracking-tight text-[#FFFFFF] tabular-nums">
                  {formatINR(creditCardLoan)}
                </div>
                <input
                  id="credit-card-slider"
                  type="range"
                  min={MIN_AMOUNT}
                  max={MAX_AMOUNT}
                  step={STEP_AMOUNT}
                  value={creditCardLoan}
                  onChange={(e) => setCreditCardLoan(Number(e.target.value))}
                  style={{ background: getSliderBackground(creditCardLoan) }}
                  className="settlement-slider w-full"
                />
              </div>

              {/* Divider */}
              <div className="h-px w-full bg-[#FFFFFF]/10 my-6" />

              {/* Estimated Settlement Result */}
              <div className="space-y-1">
                <p className="text-xs font-normal text-[#FFFFFF]/80">
                  Estimated settlement amount
                </p>
                <p className="text-2xl sm:text-[1.75rem] font-medium tracking-tight text-[#FFFFFF] tabular-nums">
                  {formatINR(minSettlement)} – {formatINR(maxSettlement)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
