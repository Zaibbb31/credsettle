"use client";

import { useId, useState, type CSSProperties } from "react";
import { Calculator01Icon } from "@hugeicons/core-free-icons";
import { ButtonLink, Tag } from "@/components/ui/kit";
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
      <div className="flex items-baseline justify-between gap-4 tracking-tight">
        <label htmlFor={id} className="text-[0.9375rem] text-navy/72">
          {label}
        </label>
        <span className="text-xl font-semibold tabular-nums">{shown}</span>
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
        <div className="on-navy grid gap-10 rounded-4xl bg-navy p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16 lg:p-14">
          <div>
            <Tag icon={Calculator01Icon}>Calculator</Tag>
            <h2 className="section-title">See what settling could look like.</h2>
            <p className="mt-5 max-w-sm text-[1.0625rem] leading-[1.55] tracking-tight text-pretty text-white/80">
              Move the sliders to try your own numbers. On the free call, our team tells you what is realistic for your loan.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-5 text-navy sm:p-8">
            <div className="grid gap-5">
              <Slider label="What you owe" value={owed} shown={rupees(owed)} onChange={setOwed} min={50000} max={2500000} step={10000} />
              <Slider label="Share your lender accepts" value={share} shown={`${share}%`} onChange={setShare} min={30} max={90} step={5} />
            </div>

            <dl className="mt-5 grid gap-2.5 tracking-tight sm:grid-cols-2">
              <div className="rounded-2xl bg-sun p-5">
                <dt className="text-sm">You would pay</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tighter tabular-nums sm:text-[1.75rem]">{rupees(pay)}</dd>
              </div>
              <div className="rounded-2xl bg-mist p-5">
                <dt className="text-sm text-navy/72">Taken off your dues</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tighter tabular-nums sm:text-[1.75rem]">{rupees(owed - pay)}</dd>
              </div>
            </dl>

            <ButtonLink
              href={whatsapp(`Hi, I owe about ${rupees(owed)} and want to book a free call about settling it.`)}
              arrow
              className="mt-5 w-full"
            >
              Talk about my {rupees(owed)}
            </ButtonLink>
            <p className="mt-4 text-center text-[0.8125rem] leading-snug text-pretty text-navy/72">
              An illustration, not an offer. A settlement is not guaranteed and your lender decides the amount.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
