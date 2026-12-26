import type { ReactNode } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon } from "@hugeicons/core-free-icons";
import { Hanging } from "@/components/ui/Hanging";
import { ButtonLink } from "@/components/ui/kit";
import { Mark } from "@/components/ui/Mark";
import { NEW_TAB, SITE } from "@/lib/site";

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <p className="flex justify-between gap-2 border-t border-navy/20 py-[0.35em]">
    {label}
    <span className="font-semibold tabular-nums">{children}</span>
  </p>
);

const Notice = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="paper p-[1.1em] pt-[1.5em] text-[0.5rem] md:text-[0.6875rem]">
    <p className="mb-[0.6em] text-[1.35em] leading-tight font-semibold tracking-tight">{title}</p>
    {children}
  </div>
);

/** The headline, with the paperwork hanging over it. */
export default function Hero() {
  return (
    <section id="home" className="relative overflow-x-clip bg-white">
      <div className="absolute inset-0 mx-auto max-w-360">
        <Hanging index={0} className="left-[3%] w-26 md:w-36 lg:w-44" string="h-20 md:h-[min(17rem,32svh)]">
          <Notice title="Card statement">
            <Row label="Total due">₹1,84,200</Row>
            <Row label="Minimum due">₹9,210</Row>
            <Row label="Late fee">₹1,300</Row>
            <p className="border-t border-navy/20 pt-[0.6em]">Payment overdue by 92 days.</p>
          </Notice>
        </Hanging>
        <Hanging index={1} className="left-[17%] w-34 max-lg:hidden" string="h-24">
          <Notice title="EMI bounced">
            <Row label="EMI">₹18,450</Row>
            <Row label="Charge">₹590</Row>
          </Notice>
        </Hanging>
        <Hanging index={2} className="left-[36%] w-27 md:hidden" string="h-26">
          <Notice title="EMI bounced">
            <Row label="EMI">₹18,450</Row>
            <Row label="Charge">₹590</Row>
          </Notice>
        </Hanging>
        <Hanging index={3} className="right-[16.5%] w-36 max-lg:hidden" string="h-21">
          <Notice title="14 missed calls">
            <Row label="Recovery">9:10 am</Row>
            <Row label="Recovery">11:45 am</Row>
          </Notice>
        </Hanging>
        <Hanging index={4} className="right-[3%] w-25 md:w-36 lg:w-44" string="h-18 md:h-[min(15rem,28svh)]">
          <Notice title="Demand notice">
            <p>Dear borrower, your loan account is in default. Pay the full outstanding within 7 days, failing which legal action may follow.</p>
            <p className="mt-[1em] border-t border-navy/20 pt-[0.6em] font-semibold">Final reminder</p>
          </Notice>
        </Hanging>
      </div>

      <div className="wrap pointer-events-none relative flex flex-col items-center pt-68 pb-16 text-center *:pointer-events-auto md:pt-[max(12rem,25svh)] md:pb-24 lg:pt-[max(16.5rem,31svh)]">
        <h1 className="display-title">
          Buried in <br className="sm:hidden" />
          loan notices?
          <br />
          Let’s <Mark className="whitespace-nowrap">settle them.</Mark>
        </h1>
        <p className="lead mt-6 max-w-md md:max-lg:max-w-72 lg:text-lg">
          Our legal team talks to your bank and helps you settle your loan or card dues for a lower amount.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          <ButtonLink href={SITE.whatsapp}>Book a free call</ButtonLink>
          <ButtonLink href="#steps" variant="line">
            See how it works
          </ButtonLink>
        </div>
        <a href={SITE.googleReviews} {...NEW_TAB} className="mt-7 flex items-center gap-2 rounded-sm text-sm tracking-tight">
          <HugeiconsIcon icon={StarIcon} size={18} strokeWidth={1.6} aria-hidden="true" className="fill-sun" />
          <span className="underline decoration-navy/30 underline-offset-4 hover:decoration-navy">
            <b className="font-semibold">{SITE.rating}</b> from {SITE.reviewCount} Google reviews
          </span>
        </a>
      </div>
    </section>
  );
}
