import type { ReactNode } from "react";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { CallBlockedIcon, Shield01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { Reveal } from "@/components/ui/Reveal";
import { Tag, Tile } from "@/components/ui/kit";
import { cn } from "@/lib/utils";
import team from "@/public/brand/team.webp";

function Card({ title, text, className, children }: { title: string; text: string; className?: string; children: ReactNode }) {
  return (
    <div className={cn("flex h-full flex-col overflow-clip rounded-4xl bg-mist", className)}>
      <div className="p-6 pb-0 md:p-8 md:pb-0">
        <h3 className="card-title">{title}</h3>
        <p className="mt-2 max-w-md text-[0.9375rem] leading-relaxed tracking-tight text-pretty opacity-75">{text}</p>
      </div>
      <div aria-hidden="true" className="relative mt-8 flex grow flex-col justify-end">
        {children}
      </div>
    </div>
  );
}

const Bill = () => (
  <div className="mx-6 rounded-t-3xl bg-white p-5 pb-6 shadow-lift md:mx-auto md:w-104 md:p-7">
    <p className="text-sm text-navy/72">Your loan bill</p>
    <ul className="mt-3 text-[0.9375rem] font-medium tracking-tight">
      {["Interest", "Late fees"].map((row) => (
        <li key={row} className="flex items-center justify-between border-b border-navy/8 py-3.5">
          <span className="text-navy/65 line-through decoration-navy decoration-2">{row}</span>
          <span className="text-sm text-navy/72">Negotiated</span>
        </li>
      ))}
    </ul>
    <p className="mt-4 flex items-center justify-between rounded-2xl bg-sun p-4 font-semibold tracking-tight">
      One lower payment
      <span className="grid size-7 place-items-center rounded-full bg-navy text-sun">
        <HugeiconsIcon icon={Tick02Icon} size={16} strokeWidth={3} />
      </span>
    </p>
  </div>
);

const Calls = () => (
  <ul className="grid gap-2 px-6 pb-6 md:px-8 md:pb-8">
    {["9:10 am", "11:45 am", "4:20 pm"].map((time) => (
      <li key={time} className="flex items-center gap-3 rounded-2xl bg-white p-3 pr-4 tracking-tight shadow-soft">
        <Tile icon={CallBlockedIcon} className="size-10 shadow-none" />
        <span className="grow leading-snug">
          <span className="block text-[0.9375rem] font-medium">Recovery agent</span>
          <span className="text-sm text-navy/72">{time}</span>
        </span>
        <span className="rounded-full bg-sun px-3 py-1 text-xs font-medium">Forwarded</span>
      </li>
    ))}
  </ul>
);

const Letter = () => (
  <div className="relative mx-auto -mb-10 w-[80%] max-w-92 rotate-[-3deg] rounded-2xl bg-white p-6 pb-24 shadow-lift md:p-8 md:pb-28">
    <p className="font-semibold tracking-tight">Settlement letter</p>
    <div className="mt-5 grid gap-2.5">
      {["w-full", "w-11/12", "w-full", "w-10/12", "w-full", "w-2/3"].map((w, i) => (
        <span key={i} className={`h-1.5 rounded-full bg-navy/12 ${w}`} />
      ))}
    </div>
    <svg viewBox="0 0 160 40" className="mt-6 w-28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M4 30C16 4 30 2 27 16s-18 22-7 10 20-16 21-3 12 3 20-6 9 13 21 3 16-9 28-1 20-2 42-6" />
    </svg>
    <span className="absolute right-[-8%] bottom-16 rotate-[-7deg] rounded-xl bg-sun px-4 py-2.5 text-2xl font-semibold tracking-tighter ring-4 ring-white">
      Settled
    </span>
  </div>
);

export default function Help() {
  return (
    <section id="help" className="section">
      <div className="wrap">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Tag icon={Shield01Icon}>How we help</Tag>
            <h2 className="section-title">
              Sleep well again.
              <br />
              We’ll handle the bank.
            </h2>
          </div>
          <p className="lead max-w-sm">Forward the calls, share the notices and let qualified advocates run the case for you.</p>
        </div>

        <div className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Card
              title="Pay less than you owe"
              text="Our legal team negotiates a lower one-time payment with your bank or NBFC. Each lender decides its own terms."
            >
              <Bill />
            </Card>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <Card
              title="Fewer stressful calls"
              text="Forward recovery calls to our legal helpline. Our advocates send notices to stop threats and home visits."
            >
              <Calls />
            </Card>
          </Reveal>
          <Reveal className="lg:col-span-5">
            <Card
              title="Everything in writing"
              text="Your bank gives you a formal settlement letter that protects you from future claims. You pay the bank directly."
            >
              <Letter />
            </Card>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <Card
              title="Lawyers on your side"
              text="Qualified advocates and debt experts run your case, with clear terms and no hidden fees."
              className="bg-navy text-white"
            >
              <Image src={team} alt="" sizes="(width < 64rem) 90vw, 36rem" className="mx-auto w-[92%] max-w-xl" />
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
