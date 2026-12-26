import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Faq from "@/components/Faq";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import Story from "@/components/Story";
import { ButtonLink, PenTick, Signature } from "@/components/ui/kit";
import { Mark } from "@/components/ui/Mark";
import { contact, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import team from "@/public/brand/team.webp";
import lawyer from "@/public/services/lawyer.webp";

export const metadata: Metadata = {
  title: "About us: the legal team behind your settlement | CredSettle",
  description: "CredSettle has helped people in India settle loans and card dues since 2021. Read our story and the promises we work by.",
};

/* Logos are drawn as masks so they take the page's navy. */
const MEDIA = [
  { name: "Mint", file: "mint", ratio: "100 / 58", height: "h-8 sm:h-12" },
  { name: "YourStory", file: "yourstory", ratio: "100 / 39", height: "h-6 sm:h-9" },
  { name: "Medium", file: "medium", ratio: "100 / 32", height: "h-6 sm:h-9" },
  { name: "Mid-day", file: "mid-day", ratio: "100 / 32", height: "h-6 sm:h-9" },
];

const FACTS = [
  { figure: "2021", text: "The year we started" },
  { figure: SITE.rating, text: `From ${SITE.reviewCount} Google reviews` },
  { figure: "Free", text: "Your first call with us" },
  { figure: "₹0", text: "In hidden fees" },
];

const PROMISES = [
  { title: "We follow the rules.", text: "Every settlement stays within RBI guidelines and banking rules." },
  { title: "We treat you with respect.", text: "And we stand up to anyone who harasses you." },
  { title: "We negotiate hard.", text: "Experienced advocates talk directly to your lender." },
  { title: "We hide nothing.", text: "Clear updates, no hidden fees and no confusing words." },
  { title: "We help you rebuild.", text: "Your credit score needs care after the loan is closed." },
  { title: "We finish on paper.", text: "We work to get your settlement letter and No Dues Certificate." },
];

const QUESTIONS = [
  {
    q: "Who is CredSettle?",
    a: `CredSettle is a debt settlement support service run by ${SITE.operator}, Gurugram. Our legal team negotiates with your bank or NBFC and helps you deal with recovery harassment.`,
  },
  {
    q: "How long have you been doing this?",
    a: "Since 2021. We have helped thousands of people and businesses across India with their debts.",
  },
  {
    q: "How do you work on a case?",
    a: "We read your papers, tell you where you stand, and then negotiate with your lender within RBI guidelines. You get the settlement in writing before you pay.",
  },
  {
    q: "Why choose CredSettle?",
    a: "You get a legal team that also cares how you are treated. We negotiate for you, answer harassment with legal notices, and help you rebuild your credit afterwards.",
  },
];

/* Scattered by fixed steps, so the server and the browser draw the same rain. */
const DROPS = Array.from({ length: 44 }, (_, i) => ({
  left: `${(i * 61.8) % 100}%`,
  "--wait": `${-((i * 0.37) % 2.4)}s`,
  "--fall": `${1.5 + ((i * 7) % 10) / 10}s`,
}));

/* The hero's tint as a solid colour, so the dry patch can hide the rain behind it. */
const SKY = "bg-[color-mix(in_srgb,var(--color-navy)_10%,white)]";

export default function AboutUs() {
  return (
    <>
      <SiteNav />
      <main>
        <header className="mx-auto flex h-svh min-h-152 max-w-360 px-3 pt-22 pb-3 md:px-5 md:pt-24 md:pb-5">
          <div className={cn("flex w-full flex-col overflow-clip rounded-3xl text-center short:flex-row short:text-left", SKY)}>
            <div className="px-6 pt-10 lg:pt-[5svh] short:w-[46%] short:self-center short:py-0 short:pr-0 short:pl-14">
              <h1 className="text-[clamp(2.875rem,min(7.6vw,11.5svh),7rem)] leading-[0.98] font-semibold tracking-[-0.065em]">
                We hold
                <br />
                the umbrella.
              </h1>
              <p className="mx-auto mt-5 max-w-md short:mx-0 text-lg leading-snug tracking-tight text-balance md:text-xl">
                Debt can pour. Our legal team stands between you and the bank.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2.5 short:justify-start">
                <ButtonLink href={contact()}>Book a free call</ButtonLink>
                <ButtonLink href="#story" variant="line">
                  Our story
                </ButtonLink>
              </div>
            </div>
            <div className="relative mt-4 min-h-0 grow pt-8 short:mt-0">
              <div aria-hidden="true" className="rain absolute inset-0">
                {DROPS.map((drop, i) => (
                  <span key={i} style={drop as CSSProperties} />
                ))}
              </div>
              {/* As large as the space left on the screen allows, and always standing on the ground. */}
              <div className="@container-size relative flex h-full items-end justify-center">
                <div className="relative w-[min(94cqw,135cqh)]">
                  <span aria-hidden="true" className={cn("absolute top-[31%] right-[6.5%] bottom-0 left-[1%]", SKY)} />
                  <Image
                    src={team}
                    alt="Five members of the CredSettle team standing together under a yellow umbrella"
                    unoptimized
                    loading="eager"
                    className="relative w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </header>

        <section className="screen gap-7 pt-24 pb-8 lg:gap-[6svh]">
          <div className="wrap grid gap-6 lg:grid-cols-[1.9fr_1fr] lg:items-end lg:gap-16">
            <h2 className="text-[clamp(2.5rem,min(5.6vw,8.5svh),5rem)] leading-[1.08] font-semibold tracking-[-0.055em] text-balance">
              The bank has a legal team. <Mark>Now you do too.</Mark>
            </h2>
            <p className="lead md:text-lg">
              CredSettle helps people and businesses across India settle their loans. Our advocates deal with the bank, answer the recovery calls and get the result in writing.
            </p>
          </div>
          <dl className="wrap grid grid-cols-2 lg:grid-cols-4">
            {FACTS.map(({ figure, text }) => (
              <div key={text} className="flex flex-col-reverse justify-end border-t-[1.5px] border-navy py-4 pr-4 lg:py-[min(2rem,3svh)]">
                <dt className="mt-3 max-w-40 leading-snug tracking-tight">{text}</dt>
                <dd className="text-[clamp(2.5rem,min(5.4vw,9svh),5rem)] leading-none font-semibold tracking-[-0.06em]">{figure}</dd>
              </div>
            ))}
          </dl>
          <div className="wrap flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <h3 className="font-semibold tracking-tight">In the media</h3>
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-5 sm:gap-x-14">
              {MEDIA.map(({ name, file, ratio, height }) => (
                <li key={name}>
                  <span
                    role="img"
                    aria-label={name}
                    className={cn("block bg-navy", height)}
                    style={{ aspectRatio: ratio, mask: `url("/media/${file}.svg") center / contain no-repeat` }}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Story />

        <section aria-labelledby="promise" className="mx-auto max-w-360 px-3 md:px-5">
          <div className="screen relative overflow-clip rounded-3xl bg-sun px-4 pt-22 pb-6 md:px-10 lg:grid-cols-[1fr_2.1fr]">
            <div aria-hidden="true" className="relative hidden lg:block">
              <Image src={lawyer} alt="" unoptimized className="absolute top-0 left-1/2 h-[140%] w-auto max-w-none -translate-x-1/2" />
            </div>
            <div className="paper relative mx-auto w-full max-w-4xl rotate-[-1.2deg] px-6 py-6 transition-transform duration-500 hover:rotate-0 motion-reduce:transition-none md:px-12 md:py-[min(2.75rem,4svh)]">
              <h2 id="promise" className="section-title">
                Our side, in writing.
              </h2>
              <ul className="mt-6 grid gap-x-10 md:mt-8 md:grid-cols-2">
                {PROMISES.map(({ title, text }) => (
                  <li key={title} className="flex gap-4 border-t border-navy/20 py-2.5 md:py-[min(1.25rem,2svh)]">
                    <PenTick className="mt-0.5 w-5 self-start" />
                    <div>
                      <h3 className="text-lg leading-snug font-semibold tracking-[-0.03em] md:text-xl">{title}</h3>
                      <p className="mt-1 text-[0.9375rem] leading-snug text-pretty">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Signature className="mt-5 w-28" />
              <p className="mt-1 text-sm">Team CredSettle</p>
              <span aria-hidden="true" className="stamp absolute right-6 bottom-8 rotate-[-8deg] text-3xl md:right-12 md:text-4xl">
                Promised
              </span>
            </div>
          </div>
        </section>

        <Faq questions={QUESTIONS} className="screen" />
      </main>
      <SiteFooter />
    </>
  );
}
