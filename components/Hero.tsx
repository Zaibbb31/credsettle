"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { NEW_TAB, SITE } from "@/lib/site";
import BankBackdrop from "@/components/BankBackdrop";
import PaperPile from "@/components/PaperPile";

const FACTS = [
  { lead: `${SITE.rating} on Google`, detail: `${SITE.reviewCount} reviews`, href: SITE.googleReviews },
  { lead: "Run by a legal team", detail: `${SITE.operator}, Gurugram` },
  { lead: "RBI-compliant", detail: "Safe, lawful and clear steps" },
  { lead: "Free first call", detail: "No hidden fees" },
];

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

/** Pinned for one extra screen: scrolling turns the pile into one settled letter. */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const strike = useTransform(scrollYProgress, [0.1, 0.65], ["0% 0.07em", "100% 0.07em"]);
  const struck = useTransform(scrollYProgress, [0.1, 0.65], ["rgb(255 255 255 / 1)", "rgb(255 255 255 / 0.6)"]);

  return (
    <section ref={ref} id="home" className="hero bg-white">
      <div className="hero-screen">
        <BankBackdrop progress={scrollYProgress} />

        <div className="mx-auto grid min-h-0 w-full max-w-8xl flex-1 grid-rows-[auto_minmax(0,1fr)] px-5 sm:px-8 lg:grid-cols-[1.12fr_1fr] lg:grid-rows-1 lg:items-center lg:gap-8">
          <div className="relative z-10 pt-[min(1rem,1.5svh)] text-white lg:pt-0">
            <h1 className="hero-title">
              <motion.span className="hero-strike" style={{ backgroundSize: strike, color: struck }}>
                Buried in <br />
                loan notices?
              </motion.span>
              <br />
              <span className="whitespace-nowrap">Let’s settle them.</span>
            </h1>
            <p className="mt-[min(1.5rem,2svh)] max-w-sm text-base leading-snug text-pretty sm:text-lg">
              Our legal team talks to your bank and helps you settle your loan or card dues for a lower amount.
            </p>
            <a
              href={SITE.whatsapp}
              {...NEW_TAB}
              className={`group mt-[min(2.25rem,2.6svh)] inline-flex items-center gap-5 bg-white px-6 py-[min(1.125rem,1.7svh)] text-base font-medium text-navy transition-colors hover:bg-navy hover:text-white ${FOCUS}`}
            >
              Book a free call
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                strokeWidth={2}
                aria-hidden="true"
                className="size-5 transition-transform group-hover:translate-x-1.5"
              />
            </a>
          </div>
          <PaperPile progress={scrollYProgress} />
        </div>

        <ul className="relative z-10 mx-auto grid w-full max-w-8xl grid-cols-2 gap-x-6 px-5 pb-3 text-sm sm:px-8 sm:pb-6 lg:grid-cols-4">
          {FACTS.map(({ lead, detail, href }) => (
            <li key={lead} className="border-t border-navy/25 py-2 leading-snug sm:py-3.5">
              <span className="block font-semibold sm:text-base">
                {href ? (
                  <a href={href} {...NEW_TAB} className="underline decoration-primary decoration-2 underline-offset-4 hover:text-primary">
                    {lead}
                  </a>
                ) : (
                  lead
                )}
              </span>
              <span className="text-navy/80 max-sm:text-xs">{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
