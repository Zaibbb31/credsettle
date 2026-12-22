"use client";

import type { CSSProperties } from "react";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import {
  BankIcon,
  Briefcase01Icon,
  Car01Icon,
  CreditCardIcon,
  RupeeCircleIcon,
  SmartPhone01Icon,
} from "@inkheart/core-solid-rounded";
import { useInView } from "@/components/useInView";

type Service = { icon: IconSvgElement; title: string; text: string };

const LEFT: Service[] = [
  { icon: RupeeCircleIcon, title: "Personal loan", text: "EMIs too high? We help you settle." },
  { icon: CreditCardIcon, title: "Credit card", text: "Late fees piling up? Let’s close it." },
  { icon: Briefcase01Icon, title: "Business loan", text: "Money tight at your shop? We help." },
];

const RIGHT: Service[] = [
  { icon: Car01Icon, title: "Car loan", text: "Missed payments? Talk to us." },
  { icon: BankIcon, title: "NBFC loan", text: "Legal notice? We help you reply." },
  { icon: SmartPhone01Icon, title: "Loan app", text: "Too many calls? We step in." },
];

function ServiceList({ items, side }: { items: Service[]; side: "left" | "right" }) {
  return (
    <ul className="grid grid-rows-3 gap-3 lg:gap-5">
      {items.map(({ icon, title, text }, i) => (
        <li
          key={title}
          style={{ "--i": i } as CSSProperties}
          className={`services-card services-card-${side} group flex flex-col justify-center gap-2 rounded-2xl bg-white p-3 sm:p-4 shadow-[0_8px_28px_rgb(12_39_86/0.1)] sm:flex-row sm:items-center sm:justify-start sm:gap-5 lg:px-6 ${
            side === "left" ? "lg:flex-row-reverse lg:text-right" : ""
          }`}
        >
          <span className="grid size-8 shrink-0 sm:size-12 place-items-center rounded-lg bg-primary text-white sm:rounded-xl transition duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-navy lg:size-15 lg:rounded-2xl">
            <HugeiconsIcon icon={icon} aria-hidden="true" className="size-5 sm:size-7 lg:size-8" />
          </span>
          <div className="sm:flex-1">
            <h3 className="font-semibold tracking-tight sm:text-xl xl:text-2xl">{title}</h3>
            <p className="mt-1 text-[0.8125rem] leading-snug text-pretty text-navy/80 sm:text-base">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Services() {
  const { ref, seen } = useInView<HTMLElement>();

  return (
    <section
      ref={ref}
      id="services"
      data-seen={seen}
      className="screen-section overflow-clip bg-linear-to-b from-primary/20 to-primary/5"
    >
      <div className="mx-auto flex w-full max-w-8xl flex-1 flex-col justify-center gap-[min(3.5rem,4svh)] px-5 sm:px-8">
        <h2 className="section-title services-title text-center">Which loan is troubling you?</h2>

        <div className="grid grid-cols-2 gap-3 lg:h-[min(33rem,64svh)] lg:grid-cols-[1fr_auto_1fr] lg:gap-8 xl:gap-12">
          {/* The CredSettle logo, drawn large: its two brackets around the name. */}
          <div
            role="img"
            aria-label="CredSettle"
            className="services-logo relative col-span-2 mx-auto grid place-items-center bg-primary lg:order-2 lg:col-span-1"
          >
            <span className="services-bracket services-bracket-start" />
            <span className="services-bracket services-bracket-end" />
            <span className="services-wordmark" />
          </div>
          <div className="grid lg:order-1">
            <ServiceList items={LEFT} side="left" />
          </div>
          <div className="grid lg:order-3">
            <ServiceList items={RIGHT} side="right" />
          </div>
        </div>
      </div>
    </section>
  );
}
