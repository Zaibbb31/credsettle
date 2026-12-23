"use client";

import { motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { ScrollTitle } from "@/components/ScrollText";
import { NEW_TAB, SITE } from "@/lib/site";

/* Client reviews as published on credsettle.com. */
const REVIEWS = [
  {
    quote:
      "CredSettle stopped the constant harassment immediately. They negotiated a Personal Loan settlement for far less than I owed, restoring my peace of mind and dignity.",
    name: "Ram Badhoriya",
    loan: "Personal loan",
    tilt: -5,
  },
  {
    quote:
      "After months of stress from credit card debt, CredSettle helped me settle my outstanding balance at 40% of the original amount. The process was smooth and professional.",
    name: "Prabhdeep Singh",
    loan: "Credit card",
    tilt: 4,
  },
  {
    quote:
      "I was struggling with my car loan payments. CredSettle negotiated a settlement that saved me thousands and helped me get back on track financially. Highly recommended!",
    name: "Venugopal K.",
    loan: "Car loan",
    tilt: -3,
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="page-section overflow-x-clip bg-white">
      <div className="mx-auto w-full max-w-8xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <ScrollTitle className="section-title" lines={["They were", "buried too."]} />
          <a
            href={SITE.googleReviews}
            {...NEW_TAB}
            className="group inline-flex items-center gap-2 self-start border-b-2 border-primary pb-1 font-medium transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:self-auto"
          >
            {SITE.rating} from {SITE.reviewCount} Google reviews
            <HugeiconsIcon icon={ArrowUpRight01Icon} size={20} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>

        <ul className="mt-10 grid gap-5 sm:mt-14 lg:grid-cols-3">
          {REVIEWS.map(({ quote, name, loan, tilt }, i) => (
            <motion.li
              key={name}
              initial={{ opacity: 0, y: 60, rotate: tilt }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: "spring", duration: 1, bounce: 0.2, delay: i * 0.12 }}
              className="scroll-text review-sheet"
            >
              <blockquote className="text-lg leading-snug text-pretty">“{quote}”</blockquote>
              <div className="mt-10 flex items-end justify-between gap-4">
                <p className="leading-snug">
                  <span className="block font-semibold">{name}</span>
                  <span className="text-sm text-navy/75">{loan}</span>
                </p>
                <span aria-hidden="true" className="review-stamp">Settled</span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
