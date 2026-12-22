"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import {
  CallBlockedIcon,
  CheckmarkCircle02Icon,
  CustomerSupportIcon,
  LegalDocument01Icon,
  RupeeCircleIcon,
} from "@inkheart/core-solid-rounded";
import { useInView } from "@/components/useInView";
import advisor from "@/public/advisor.webp";

function AmountScreen() {
  return (
    <>
      <div>
        <p className="text-sm">What you owe</p>
        <div className="mt-2 h-14 rounded-xl bg-navy/20" />
      </div>
      <div>
        <p className="text-sm">What you settle for</p>
        <div className="benefit-bar mt-2 h-14 rounded-xl bg-primary" />
      </div>
      <p className="text-xs text-navy/70">Example only</p>
    </>
  );
}

function CallsScreen() {
  return ["9:10 am", "11:45 am", "4:20 pm"].map((time) => (
    <div key={time} className="rounded-xl bg-primary/12 p-3.5">
      <p className="flex items-center justify-between text-sm font-semibold">
        Recovery agent
        <HugeiconsIcon icon={CallBlockedIcon} size={20} className="text-primary" />
      </p>
      <p className="mt-1 text-xs text-navy/80">{time} · We’ll reply</p>
    </div>
  ));
}

function LetterScreen() {
  return (
    <>
      <div className="grid gap-3 rounded-xl border border-navy/15 p-4">
        {["w-1/2", "w-full", "w-full", "w-4/5", "w-full", "w-2/3"].map((width, i) => (
          <span key={i} className={`h-1.5 rounded-full bg-navy/15 ${width}`} />
        ))}
      </div>
      <p className="flex items-center gap-2.5 rounded-xl bg-primary/12 p-3.5 text-sm font-semibold">
        <HugeiconsIcon icon={CheckmarkCircle02Icon} size={28} className="shrink-0 text-primary" />
        Signed by your bank
      </p>
    </>
  );
}

function ChatScreen() {
  return (
    <>
      <p className="mr-5 rounded-2xl rounded-bl-sm bg-navy/10 p-3 text-sm leading-snug">
        I can’t pay my EMI this month.
      </p>
      <p className="ml-5 rounded-2xl rounded-br-sm bg-primary/20 p-3 text-sm leading-snug">
        Don’t worry. Let’s look at your options together.
      </p>
      <p className="mr-5 rounded-2xl rounded-bl-sm bg-navy/10 p-3 text-sm leading-snug">Thank you!</p>
    </>
  );
}

type Benefit = { icon: IconSvgElement; title: string; text: string; label: string; screen: ReactNode };

const BENEFITS: Benefit[] = [
  {
    icon: RupeeCircleIcon,
    title: "Pay less than you owe",
    text: "We ask your bank to accept a lower amount and close your loan. The bank decides the final amount.",
    label: "Your loan",
    screen: <AmountScreen />,
  },
  {
    icon: CallBlockedIcon,
    title: "Fewer stressful calls",
    text: "We speak to the bank and its recovery agents for you, so you don’t have to face them alone.",
    label: "Calls",
    screen: <CallsScreen />,
  },
  {
    icon: LegalDocument01Icon,
    title: "Everything in writing",
    text: "You pay only after your bank gives you an official settlement letter. And you pay the bank directly.",
    label: "Settlement letter",
    screen: <LetterScreen />,
  },
  {
    icon: CustomerSupportIcon,
    title: "Experts who listen",
    text: "No judgement and no difficult words. We explain every step until it is clear to you.",
    label: "Your expert",
    screen: <ChatScreen />,
  },
];

export default function Benefits() {
  const { ref, inView, seen } = useInView<HTMLElement>();
  const [active, setActive] = useState(0);
  // Moves on by itself until the visitor picks a benefit; hover and focus pause it.
  const [auto, setAuto] = useState(true);

  return (
    <section ref={ref} id="benefits" data-seen={seen} className="screen-section overflow-clip bg-white">
      <div className="mx-auto flex min-h-0 w-full max-w-8xl flex-1 flex-col gap-[min(2rem,2.5svh)] px-5 sm:px-8 lg:grid lg:grid-cols-[1.15fr_1fr] lg:grid-rows-[auto_auto] lg:content-center lg:gap-x-16 lg:gap-y-[min(3rem,4svh)]">
        <h2 className="section-title benefits-title">
          Sleep well again. <br />
          We’ll handle the bank.
        </h2>

        <ul className="benefits-list order-last grid content-start gap-2 sm:gap-3 lg:order-none">
          {BENEFITS.map(({ icon, title, text }, i) => {
            const open = i === active;
            return (
              <li
                key={title}
                className={`relative overflow-hidden rounded-2xl transition-colors duration-500 ${
                  open ? "bg-navy text-white" : "bg-primary/10 hover:bg-primary/20"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={`benefit-${i}`}
                    aria-expanded={open}
                    aria-controls={`benefit-panel-${i}`}
                    onClick={() => {
                      setActive(i);
                      setAuto(false);
                    }}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-2xl px-4 py-[min(1.25rem,1.6svh)] text-left text-lg font-semibold tracking-tight focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary sm:gap-4 sm:px-7 sm:text-2xl"
                  >
                    <HugeiconsIcon
                      icon={icon}
                      aria-hidden="true"
                      className={`size-6 shrink-0 sm:size-8 ${open ? "text-white" : "text-primary"}`}
                    />
                    {title}
                  </button>
                </h3>
                <div
                  id={`benefit-panel-${i}`}
                  role="region"
                  aria-labelledby={`benefit-${i}`}
                  inert={!open}
                  data-open={open}
                  className="benefit-panel"
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[56ch] px-4 pb-4 text-sm leading-relaxed text-white/90 sm:pr-7 sm:pb-6 sm:pl-19 sm:text-lg">
                      {text}
                    </p>
                  </div>
                </div>
                {open && auto && inView && (
                  <span
                    aria-hidden="true"
                    className="benefit-timer absolute inset-x-0 bottom-0 h-1 bg-primary"
                    onAnimationEnd={() => setActive((active + 1) % BENEFITS.length)}
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div
          aria-hidden="true"
          className="relative min-h-0 w-full flex-1 overflow-clip sm:max-h-[34rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-[min(40rem,80svh)] lg:max-h-none lg:self-center"
        >
          <div className="benefits-scene absolute isolate inset-x-0 top-0 mx-auto flex h-[34rem] max-w-[34rem] items-end justify-center lg:h-full">
            <div className="benefits-disc absolute top-[14%] left-1/2 -z-10 aspect-square w-[92%] rounded-full bg-primary" />
            {/* The phone stands in front of the advisor. */}
            <div className="benefits-phone relative z-10 -mr-2.5 h-full w-[15.5rem] shrink-0 overflow-hidden rounded-t-[2.75rem] border-8 border-b-0 border-navy bg-navy lg:w-[13.5rem] xl:w-[18rem]">
              <div className="absolute inset-x-0 top-19 bottom-0 bg-white" />
              <div className="relative pt-2.5">
                <div className="mx-auto h-1.5 w-14 rounded-full bg-white/40" />
              </div>
              {BENEFITS.map(({ title, label, screen }, i) => (
                <div key={title} data-active={i === active} className="benefit-screen absolute inset-x-0 top-0 px-5">
                  <p className="pt-7 pb-4 text-xl font-semibold text-white">{label}</p>
                  <div className="benefit-items mt-5 grid gap-4">{screen}</div>
                </div>
              ))}
              {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, nothing to optimize */}
              <img src="/logo.svg" alt="" width={117} height={36} className="absolute inset-x-0 bottom-8 mx-auto h-9 w-auto" />
            </div>
            <Image
              src={advisor}
              alt=""
              sizes="(max-width: 640px) 160px, 220px"
              className="benefits-advisor h-[80%] w-auto shrink-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
