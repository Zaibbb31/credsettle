import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon } from "@hugeicons/core-free-icons";
import { CallsCard, InterestCard, ReasonsCard, SalaryCard } from "@/components/HeroCards";
import { Hanging } from "@/components/ui/Hanging";
import { ButtonLink } from "@/components/ui/kit";
import { Mark } from "@/components/ui/Mark";
import { contact, NEW_TAB, SITE } from "@/lib/site";

/** The headline, with the problems that bring people here hanging over it. */
export default function Hero() {
  return (
    <section id="home" className="relative overflow-x-clip bg-white">
      <div className="absolute inset-0 mx-auto max-w-360">
        <Hanging index={0} className="left-[4%] w-[44%] max-w-44 md:max-w-none md:left-[2%] md:w-38 lg:w-46 xl:w-54" string="h-18 md:h-[min(17rem,31svh)]">
          <CallsCard />
        </Hanging>
        <Hanging index={1} className="right-[4%] w-[42%] max-w-42 md:right-auto md:max-w-none md:left-[21%] md:w-36 md:max-lg:hidden xl:w-40" string="h-22 md:h-19">
          <SalaryCard />
        </Hanging>
        <Hanging index={2} className="right-[21%] w-36 max-lg:hidden xl:w-42" string="h-22">
          <InterestCard />
        </Hanging>
        <Hanging index={3} className="right-[2%] w-38 max-md:hidden lg:w-46 xl:w-54" string="h-[min(15rem,27svh)]">
          <ReasonsCard />
        </Hanging>
      </div>

      <div className="wrap pointer-events-none relative flex flex-col items-center pt-84 pb-16 text-center *:pointer-events-auto md:pt-[max(12rem,25svh)] md:pb-24 lg:pt-[max(19.5rem,35svh)]">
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
          <ButtonLink href={contact()}>Book a free call</ButtonLink>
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
