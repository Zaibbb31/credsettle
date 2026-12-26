import type { Metadata } from "next";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import { ButtonLink, PenTick, Tile } from "@/components/ui/kit";
import { Mark } from "@/components/ui/Mark";
import { SERVICES } from "@/lib/services";
import { whatsapp } from "@/lib/site";

export const metadata: Metadata = {
  title: "Loan settlement services | CredSettle",
  description: "Personal loans, credit cards, business loans, car loans, NBFC loans and loan apps. See what your notice really means and how our legal team helps.",
};

const SETTLE = ["You have missed payments for months", "Even a smaller EMI is too much", "You can arrange one lump sum", "The dues grow faster than you can pay"];
const WAIT = ["You missed only one or two EMIs", "A longer term would fix it", "You need a home loan soon", "Your income is coming back"];

export default function Services() {
  return (
    <>
      <SiteNav />
      <main>
        <header className="wrap grid items-end gap-8 pt-34 pb-12 md:pt-48 md:pb-20 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
          <h1 className="display-title text-balance">
            Which notice is on <Mark>your table?</Mark>
          </h1>
          <p className="lead max-w-md md:text-lg">Pick your loan. We’ll show you what the letter really means, what we do about it, and what settling will cost you.</p>
        </header>

        <ul className="wrap">
          {SERVICES.map(({ slug, name, icon, quote }, i) => (
            <li key={slug} className="border-t border-navy/25 first:border-t-[1.5px] first:border-navy last:border-b-[1.5px] last:border-b-navy">
              <Link
                href={`/services/${slug}`}
                className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-3 py-6 md:gap-x-7 md:py-8 lg:grid-cols-[auto_1fr_1.1fr_auto]"
              >
                <span aria-hidden="true" className="absolute inset-y-0 -inset-x-3 origin-left scale-x-0 bg-sun transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none md:-inset-x-6" />
                <Tile icon={icon} tone={i % 2 ? "sun" : "navy"} className="relative transition-transform duration-500 group-hover:-rotate-6 md:size-14" />
                <h2 className="relative text-[clamp(1.75rem,4.4vw,3.5rem)] leading-none font-semibold tracking-[-0.055em]">{name}</h2>
                <p className="relative leading-snug tracking-tight text-pretty max-lg:col-span-2 max-lg:col-start-2 max-lg:row-start-2 md:text-lg">
                  <span className="sr-only">The notice says: </span>“{quote}”
                </p>
                <HugeiconsIcon
                  icon={ArrowRight02Icon}
                  size={30}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="relative transition-transform duration-500 group-hover:translate-x-1.5 max-lg:col-start-3 max-lg:row-start-1"
                />
              </Link>
            </li>
          ))}
        </ul>

        <section className="section">
          <div className="wrap">
            <h2 className="section-title">
              Should you settle at all?
              <br />
              Sometimes, no.
            </h2>
            <div className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-2">
              <div className="rounded-lg bg-navy p-6 text-white md:p-9">
                <h3 className="text-2xl font-semibold tracking-[-0.045em] md:text-[1.875rem]">Settling can help if</h3>
                <ul className="mt-6 md:text-lg">
                  {SETTLE.map((point) => (
                    <li key={point} className="flex items-center gap-4 border-t border-white/25 py-4 leading-snug tracking-tight">
                      <PenTick className="text-sun" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col rounded-lg border-[1.5px] border-navy p-6 md:p-9">
                <h3 className="text-2xl font-semibold tracking-[-0.045em] md:text-[1.875rem]">Talk to your bank first if</h3>
                <ul className="mt-6 md:text-lg">
                  {WAIT.map((point) => (
                    <li key={point} className="flex items-center gap-4 border-t border-navy/25 py-4 leading-snug tracking-tight">
                      <span aria-hidden="true" className="h-[3px] w-6 shrink-0 -rotate-12 rounded-full bg-navy" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <ButtonLink href={whatsapp("Hi, I am not sure if I should settle my loan. Can you help me decide?")} arrow>
                Help me decide
              </ButtonLink>
              <p className="tracking-tight">The first call is free, even if the answer is no.</p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
