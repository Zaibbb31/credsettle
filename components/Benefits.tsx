"use client";

import type { ComponentType, CSSProperties } from "react";
import { motion } from "motion/react";
import { BillScene, CallsScene, LawyerScene, LetterScene } from "@/components/BenefitScenes";
import { ScrollTitle } from "@/components/ScrollText";
import { useInView } from "@/components/useInView";

type Benefit = { title: string; text: string; scene: ComponentType };

const BENEFITS: Benefit[] = [
  {
    title: "Pay less than you owe",
    text: "Our legal team negotiates a lower one-time payment with your bank or NBFC. Each lender decides its own terms.",
    scene: BillScene,
  },
  {
    title: "Fewer stressful calls",
    text: "Forward recovery calls to our legal helpline. Our advocates send notices to stop threats and home visits.",
    scene: CallsScene,
  },
  {
    title: "Everything in writing",
    text: "Your bank gives you a formal settlement letter that protects you from future claims. You pay the bank directly.",
    scene: LetterScene,
  },
  {
    title: "Lawyers on your side",
    text: "Qualified advocates and debt experts run your case, with clear terms and no hidden fees.",
    scene: LawyerScene,
  },
];

function Card({ title, text, scene: Scene, index }: Benefit & { index: number }) {
  const { ref, seen } = useInView<HTMLLIElement>(0.5);

  return (
    <li ref={ref} style={{ "--i": index } as CSSProperties} className="benefit-card">
      <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-12">
        <h3 className="text-lg leading-none font-semibold tracking-tight text-balance sm:text-2xl lg:text-[1.75rem]">
          {title}
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-snug text-pretty text-navy/80 sm:mt-4 sm:text-base">
          {text}
        </p>
      </div>
      <motion.div
        aria-hidden="true"
        initial="off"
        animate={seen ? "on" : "off"}
        className="relative min-h-0 overflow-clip"
      >
        <Scene />
      </motion.div>
    </li>
  );
}

export default function Benefits() {
  return (
    <section id="benefits" className="benefits page-section bg-white">
      <div className="mx-auto w-full max-w-8xl px-5 sm:px-8">
        <div className="benefits-title">
          <ScrollTitle className="section-title" lines={["Sleep well again.", "We’ll handle the bank."]} />
        </div>
        <ul className="grid gap-8">
          {BENEFITS.map((benefit, i) => (
            <Card key={benefit.title} {...benefit} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
