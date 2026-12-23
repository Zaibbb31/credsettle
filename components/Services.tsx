"use client";

import { useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ScrollTitle } from "@/components/ScrollText";
import businessLoan from "@/public/art/business-loan.webp";
import carLoan from "@/public/art/car-loan.webp";
import creditCard from "@/public/art/credit-card.webp";
import loanApp from "@/public/art/loan-app.webp";
import nbfcLoan from "@/public/art/nbfc-loan.webp";
import personalLoan from "@/public/art/personal-loan.webp";

type Loan = { name: string; text: string; art: StaticImageData };

const LOANS: Loan[] = [
  { name: "Personal loan", text: "Settle unpaid dues through legal negotiation and close the loan with a bank NOC.", art: personalLoan },
  { name: "Credit card", text: "Clear your card with a one-time settlement that cuts the interest.", art: creditCard },
  { name: "Business loan", text: "Cash flow trouble? We negotiate your unsecured business loans legally.", art: businessLoan },
  { name: "Car loan", text: "We negotiate a lower payoff and help protect your car from illegal seizure.", art: carLoan },
  { name: "NBFC loan", text: "Our advocates negotiate your dues and a full legal closure.", art: nbfcLoan },
  { name: "Loan app", text: "Threats from loan apps? We defend you and get an official closure.", art: loanApp },
];

export default function Services() {
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  // The row crossing the middle of the screen is the active one.
  const { scrollYProgress } = useScroll({ target: list, offset: ["start center", "end center"] });
  useMotionValueEvent(scrollYProgress, "change", (p) =>
    setActive(Math.min(LOANS.length - 1, Math.floor(p * LOANS.length))),
  );

  return (
    <section id="services" className="page-section bg-white">
      <div className="mx-auto w-full max-w-8xl px-5 sm:px-8">
        <ScrollTitle className="section-title" lines={["Which loan is", "troubling you?"]} />

        <div className="mt-10 grid gap-x-16 sm:mt-14 lg:grid-cols-[1.25fr_1fr]">
          <ul ref={list} className="border-b border-navy/25">
            {LOANS.map(({ name, text, art }, i) => (
              <li
                key={name}
                id={name.toLowerCase().replace(" ", "-")}
                onMouseEnter={() => setActive(i)}
                data-active={i === active}
                className="loan-row flex items-center justify-between gap-5 border-t border-navy/25 py-4 lg:py-[min(1.75rem,3svh)]"
              >
                <div>
                  <h3 className="loan-name">{name}</h3>
                  <p className="mt-1.5 max-w-lg text-sm leading-snug text-pretty text-navy/80 sm:text-lg">{text}</p>
                </div>
                <div className="size-24 shrink-0 sm:size-36 lg:hidden">
                  <Image src={art} alt="" sizes="(width < 40rem) 6rem, 9rem" />
                </div>
              </li>
            ))}
          </ul>

          {/* One poster beside the list, following the active row. */}
          <div className="hidden lg:block">
            <div className="loan-poster">
              <AnimatePresence initial={false}>
                <motion.div
                  key={active}
                  initial={{ clipPath: "inset(100% 0 0 0)" }}
                  animate={{ clipPath: "inset(0% 0 0 0)" }}
                  exit={{ opacity: 0.999 }}
                  transition={{ duration: 0.55, ease: [0.65, 0, 0.2, 1] }}
                  className="absolute inset-0"
                >
                  <Image src={LOANS[active].art} alt="" fill sizes="40vw" className="object-cover" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
