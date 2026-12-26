"use client";

import type { CSSProperties, PointerEvent } from "react";
import { animate, motion, MotionConfig, useMotionValue, useReducedMotion } from "motion/react";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import {
  BankIcon,
  Car01Icon,
  CreditCardIcon,
  Invoice01Icon,
  Money03Icon,
  SmartPhone01Icon,
  StarIcon,
  Store01Icon,
} from "@hugeicons/core-free-icons";
import { ButtonLink, Tile, type Tone } from "@/components/ui/kit";
import { NEW_TAB, SITE } from "@/lib/site";

/* Where each loan hangs: distance from the left, and string length on phones and on desktop. */
const HANGING: { icon: IconSvgElement; tone: Tone; left: string; short: string; long: string; phone?: boolean }[] = [
  { icon: CreditCardIcon, tone: "sun", left: "8%", short: "7.5rem", long: "min(25rem, 44svh)", phone: true },
  { icon: Store01Icon, tone: "white", left: "15.5%", short: "0", long: "min(35rem, 62svh)" },
  { icon: Car01Icon, tone: "navy", left: "25%", short: "10.5rem", long: "min(13rem, 23svh)", phone: true },
  { icon: Money03Icon, tone: "sun", left: "50%", short: "7rem", long: "min(8.5rem, 14svh)", phone: true },
  { icon: BankIcon, tone: "white", left: "74%", short: "10rem", long: "min(12rem, 21svh)", phone: true },
  { icon: SmartPhone01Icon, tone: "sun", left: "84.5%", short: "0", long: "min(34rem, 60svh)" },
  { icon: Invoice01Icon, tone: "navy", left: "92%", short: "7.5rem", long: "min(23rem, 41svh)", phone: true },
];

function Hanging({ index, ...item }: (typeof HANGING)[number] & { index: number }) {
  const rotate = useMotionValue(0);
  const still = useReducedMotion();

  /** Brushing past a loan sets it swinging. */
  const push = (event: PointerEvent) => {
    if (still) return;
    const way = event.movementX < 0 ? 1 : -1;
    animate(rotate, 0, { type: "spring", stiffness: 26, damping: 1.8, velocity: way * 70 });
  };

  return (
    <motion.div
      initial={{ y: "-110%" }}
      animate={{ y: 0 }}
      transition={{ type: "spring", duration: 1.5, bounce: 0.3, delay: 0.1 + index * 0.07 }}
      style={{ left: item.left, "--short": item.short, "--long": item.long, "--i": index } as CSSProperties}
      className={`absolute top-0 -ml-6 w-12 md:-ml-7 md:w-14 ${item.phone ? "" : "max-md:hidden"}`}
    >
      <motion.div style={{ rotate, transformOrigin: "top" }}>
        <div className="sway flex flex-col items-center">
          <span className="h-(--short) w-px bg-navy/25 md:h-(--long)" />
          <span onPointerEnter={push} className="pointer-events-auto">
            <Tile icon={item.icon} tone={item.tone} className="size-12 shadow-lift md:size-14" />
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-x-clip bg-white">
      <MotionConfig reducedMotion="user">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 mx-auto max-w-360">
          {HANGING.map((item, i) => (
            <Hanging key={item.left} index={i} {...item} />
          ))}
        </div>
      </MotionConfig>

      <div className="wrap relative flex flex-col items-center pt-62 pb-14 text-center md:pt-[max(14.5rem,31svh)] md:pb-20 pointer-events-none *:pointer-events-auto">
        <a
          href={SITE.googleReviews}
          {...NEW_TAB}
          className="group flex items-center gap-1.5 rounded-lg text-sm font-medium tracking-tight"
        >
          <span className="flex h-8 items-center gap-1.5 rounded-lg bg-navy px-3 text-white">
            <HugeiconsIcon icon={StarIcon} size={15} strokeWidth={2} aria-hidden="true" className="fill-sun text-sun" />
            {SITE.rating}
          </span>
          <span className="flex h-8 items-center rounded-lg bg-white px-3 ring-1 ring-navy/12 transition-colors ring-inset group-hover:bg-sun">
            {SITE.reviewCount} Google reviews
          </span>
        </a>

        <h1 className="display-title mt-6">
          Buried in <br className="sm:hidden" />
          loan notices?
          <br />
          Let’s <span className="marker">settle them.</span>
        </h1>
        <p className="lead mt-6 max-w-md md:text-lg">
          Our legal team talks to your bank and helps you settle your loan or card dues for a lower amount.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          <ButtonLink href={SITE.whatsapp}>Book a free call</ButtonLink>
          <ButtonLink href="#steps" variant="quiet" arrow>
            See how it works
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
