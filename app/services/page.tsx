import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import { ButtonLink, PenTick } from "@/components/ui/kit";
import { Mark } from "@/components/ui/Mark";
import { SERVICES } from "@/lib/services";
import { SITE, whatsapp } from "@/lib/site";
import { cn } from "@/lib/utils";
import handshake from "@/public/services/handshake.webp";
import lawyer from "@/public/services/lawyer.webp";

export const metadata: Metadata = {
  title: "Loan settlement services | CredSettle",
  description: "Personal loans, credit cards, business loans, car loans, NBFC loans and loan apps. See what your notice really means and how our legal team helps.",
};

const SETTLE = ["You have missed payments for months", "Even a smaller EMI is too much", "You can arrange one lump sum"];
const WAIT = ["You missed only one or two EMIs", "A longer term would fix it", "You need a home loan soon"];

export default function Services() {
  return (
    <>
      <SiteNav />
      <main>
        <header className="mx-auto max-w-360 px-3 pt-22 md:px-5 md:pt-26">
          <div className="relative overflow-clip rounded-3xl bg-sun lg:min-h-[min(40rem,80svh)]">
            <div className="relative z-10 px-6 pt-12 sm:px-10 md:pt-16 lg:max-w-[48%] lg:py-20 lg:pr-0 lg:pl-12 xl:pl-16">
              <h1 className="text-[clamp(2.75rem,5.2vw,5rem)] leading-[1.02] font-semibold tracking-[-0.06em] text-balance">Someone on your side of the table.</h1>
              <p className="mt-6 max-w-md text-lg leading-snug tracking-tight text-pretty md:text-xl">Pick your loan. See what the bank’s letter really means, and how our legal team answers it.</p>
              <div className="mt-8 flex flex-wrap gap-2.5">
                <ButtonLink href="#loans" className="hover:bg-white">
                  Find my loan
                </ButtonLink>
                <ButtonLink href={SITE.whatsapp} variant="line">
                  Book a free call
                </ButtonLink>
              </div>
            </div>
            <Image
              src={handshake}
              alt="A CredSettle lawyer shaking hands with a couple outside a bank"
              unoptimized
              loading="eager"
              className="mt-10 w-full max-lg:mx-auto max-lg:max-w-xl lg:absolute lg:right-0 lg:bottom-0 lg:mt-0 lg:w-[52%] xl:right-4"
            />
          </div>
        </header>

        <section id="loans" className="section scroll-mt-16">
          <div className="wrap">
            <h2 className="section-title">
              Which notice is on <Mark>your table?</Mark>
            </h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 lg:gap-5">
              {SERVICES.map(({ slug, name, quote, art }, i) => (
                <li key={slug}>
                  <Link
                    href={`/services/${slug}`}
                    className={cn("group relative flex h-120 flex-col overflow-clip rounded-3xl lg:h-128", i % 2 ? "bg-navy/10" : "bg-sun")}
                  >
                    <span className="flex items-start justify-between gap-4 p-6 pb-0 md:p-7 md:pb-0">
                      <h3 className="text-[2.125rem] leading-none font-semibold tracking-[-0.055em] md:text-[2.5rem]">{name}</h3>
                      <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-navy text-white transition-transform duration-300 group-hover:-rotate-45">
                        <HugeiconsIcon icon={ArrowRight02Icon} size={22} strokeWidth={2} />
                      </span>
                    </span>
                    <p className="mt-3 max-w-64 px-6 leading-snug tracking-tight text-balance md:px-7">
                      <span className="sr-only">The notice says: </span>“{quote}”
                    </p>
                    <span className="relative mt-4 min-h-0 grow">
                      <Image
                        src={art}
                        alt=""
                        unoptimized
                        loading={i < 3 ? "eager" : "lazy"}
                        className={cn(
                          "absolute inset-0 size-full origin-bottom object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none",
                          ["business-loan-settlement", "car-loan-settlement"].includes(slug) && "p-5 pt-0",
                          slug === "credit-card-settlement" && "object-right-bottom",
                        )}
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="wrap pb-20 md:pb-28">
          <div className="on-navy relative grid overflow-clip rounded-3xl bg-navy text-white lg:grid-cols-[1fr_20rem_1fr] xl:grid-cols-[1fr_24rem_1fr]">
            <h2 className="section-title px-6 pt-10 md:px-10 md:pt-14 lg:col-span-3 lg:text-center">
              Should you settle at all?
              <br />
              Sometimes, no.
            </h2>
            <div className="px-6 pt-10 md:px-10 lg:pb-14">
              <h3 className="text-xl font-semibold tracking-[-0.035em] text-sun md:text-2xl">Settling can help if</h3>
              <ul className="mt-4">
                {SETTLE.map((point) => (
                  <li key={point} className="flex gap-4 border-t border-white/25 py-4 text-lg leading-snug tracking-tight">
                    <PenTick className="text-sun" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div aria-hidden="true" className="relative row-span-1 h-96 self-end max-lg:order-last lg:h-112">
              <span className="absolute inset-x-0 bottom-0 mx-auto h-[82%] w-72 rounded-t-full bg-sun xl:w-80" />
              <Image src={lawyer} alt="" unoptimized className="absolute inset-x-0 top-0 mx-auto h-[150%] w-auto max-w-none" />
            </div>
            <div className="px-6 pt-10 md:px-10 lg:pb-14">
              <h3 className="text-xl font-semibold tracking-[-0.035em] text-sun md:text-2xl">Ask your bank first if</h3>
              <ul className="mt-4">
                {WAIT.map((point) => (
                  <li key={point} className="flex gap-4 border-t border-white/25 py-4 text-lg leading-snug tracking-tight">
                    <span aria-hidden="true" className="mt-2.5 h-[3px] w-6 shrink-0 -rotate-12 rounded-full bg-sun" />
                    {point}
                  </li>
                ))}
              </ul>
              <ButtonLink
                href={whatsapp("Hi, I am not sure if I should settle my loan. Can you help me decide?")}
                arrow
                className="mt-6 mb-10 bg-sun text-navy hover:bg-white lg:mb-0"
              >
                Help me decide
              </ButtonLink>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
