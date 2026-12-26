"use client";

import { useId, useState, type CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/kit";
import { whatsapp } from "@/lib/site";

const rupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

function Slider({
  label,
  value,
  shown,
  onChange,
  ...range
}: {
  label: string;
  value: number;
  shown: string;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
}) {
  const id = useId();
  const fill = `${((value - range.min) / (range.max - range.min)) * 100}%`;
  return (
    <div>
      <div className="mb-2 tracking-tight">
        <label htmlFor={id} className="block">
          {label}
        </label>
        <span className="block text-4xl font-semibold tracking-[-0.05em] tabular-nums">{shown}</span>
      </div>
      <input
        id={id}
        type="range"
        className="slider"
        value={value}
        aria-valuetext={shown}
        onChange={(event) => onChange(Number(event.target.value))}
        style={{ "--fill": fill } as CSSProperties}
        {...range}
      />
    </div>
  );
}

/** Lets people try numbers of their own. It promises nothing: both inputs are theirs. */
export default function Calculator() {
  const [owed, setOwed] = useState(500000);
  const [share, setShare] = useState(60);
  const pay = Math.round((owed * share) / 100);

  return (
    <section id="calculator" className="section">
      <div className="wrap">
        <div className="on-navy grid overflow-clip rounded-lg border-[1.5px] border-navy bg-navy text-white lg:grid-cols-[1.15fr_1fr]">
          <div className="flex flex-col justify-between gap-12 p-6 sm:p-10 lg:p-12">
            <div>
              <h2 className="section-title">See what settling could look like.</h2>
              <p className="mt-5 max-w-sm text-[1.0625rem] leading-snug tracking-tight text-pretty">
                Try your own numbers. On the free call, our team tells you what is realistic for your loan.
              </p>
            </div>
            <dl className="tracking-tight">
              <dt>You would pay</dt>
              <dd className="mt-1 text-[clamp(3rem,7.4vw,6.25rem)] leading-none font-semibold tracking-[-0.06em] text-sun tabular-nums">
                {rupees(pay)}
              </dd>
              <div className="mt-6 flex items-baseline justify-between gap-4 border-t border-white/40 pt-4">
                <dt>Taken off your dues</dt>
                <dd className="text-xl font-semibold tabular-nums">{rupees(owed - pay)}</dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col justify-between gap-10 bg-white p-6 text-navy sm:p-10 lg:p-12">
            <div className="grid gap-9">
              <Slider label="What you owe" value={owed} shown={rupees(owed)} onChange={setOwed} min={50000} max={2500000} step={10000} />
              <Slider label="Share your lender accepts" value={share} shown={`${share}%`} onChange={setShare} min={30} max={90} step={5} />
            </div>
            <div>
              <ButtonLink
                href={whatsapp(`Hi, I owe about ${rupees(owed)} and want to book a free call about settling it.`)}
                arrow
                className="w-full"
              >
                Talk about my {rupees(owed)}
              </ButtonLink>
              <p className="mt-4 text-sm leading-snug text-pretty">
                An illustration, not an offer. A settlement is not guaranteed and your lender decides the amount.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
