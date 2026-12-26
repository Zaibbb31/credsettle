import type { ReactNode } from "react";
import Image from "next/image";
import { Signature } from "@/components/ui/kit";
import { Mark } from "@/components/ui/Mark";
import { cn } from "@/lib/utils";
import team from "@/public/brand/team.webp";

function Card({ title, text, className, children }: { title: string; text: string; className: string; children: ReactNode }) {
  return (
    <li className={cn("flex flex-col overflow-clip rounded-lg", className)}>
      <div className="p-6 pb-0 md:p-9 md:pb-0">
        <h3 className="text-2xl leading-tight font-semibold tracking-[-0.045em] md:text-[1.875rem]">{title}</h3>
        <p className="mt-2.5 max-w-md leading-snug tracking-tight text-pretty">{text}</p>
      </div>
      <div aria-hidden="true" className="relative mt-9 flex grow flex-col justify-end">
        {children}
      </div>
    </li>
  );
}

const BILL = [
  ["Loan taken", "₹2,00,000"],
  ["Interest", "₹68,400"],
  ["Late fees", "₹11,600"],
];

const Bill = () => (
  <div className="torn mx-auto -mt-1 mb-9 w-[84%] max-w-96 bg-white px-6 pt-6 pb-9 text-[0.9375rem] tracking-tight">
    <p className="flex justify-between border-b border-dashed border-navy/50 pb-3 text-sm">
      Loan bill <span>Sample</span>
    </p>
    {BILL.map(([row, amount]) => (
      <p key={row} className="flex justify-between pt-3 tabular-nums">
        {row} <span>{amount}</span>
      </p>
    ))}
    <p className="mt-3 flex justify-between border-t border-dashed border-navy/50 pt-3 tabular-nums">
      Bank asks for <span className="line-through decoration-2">₹2,80,000</span>
    </p>
    <p className="mt-2 flex items-baseline justify-between text-xl font-semibold tracking-tighter tabular-nums">
      You settle for <Mark>₹1,40,000</Mark>
    </p>
  </div>
);

const CALLS = ["9:10 am", "9:42 am", "11:45 am", "1:15 pm", "4:20 pm"];

/** A page from a call diary: every call crossed out and passed on. */
const Calls = () => (
  <ul className="px-6 pb-5 tracking-tight md:px-9 md:pb-7">
    {CALLS.map((time) => (
      <li key={time} className="grid grid-cols-[5rem_1fr_auto] items-baseline border-t border-navy/25 py-3 text-[0.9375rem] tabular-nums">
        {time}
        <span className="line-through decoration-[1.5px]">Recovery agent</span>
        <span className="font-semibold">Our helpline</span>
      </li>
    ))}
  </ul>
);

const Letter = () => (
  <div className="paper relative mx-auto -mb-6 w-[84%] max-w-96 rotate-[-2deg] p-6 pb-14 text-[0.8125rem] md:p-8 md:pb-16">
    <p className="flex justify-between">
      Your bank <span>Sample</span>
    </p>
    <p className="mt-5 text-base leading-snug font-semibold tracking-tight">Settlement of your loan account</p>
    <p className="mt-3">Dear customer,</p>
    <p className="mt-2">
      We accept your one-time payment as full and final settlement. Once it is received, your account will be closed and{" "}
      <Mark>no further dues will be claimed.</Mark>
    </p>
    <Signature className="mt-5 w-28" />
    <p className="mt-1">Bank manager</p>
    <span className="stamp absolute right-5 bottom-10 rotate-[-9deg] text-[1.75rem] md:text-4xl">Settled</span>
  </div>
);

export default function Help() {
  return (
    <section id="help" className="section">
      <div className="wrap">
        <h2 className="section-title">
          Sleep well again.
          <br />
          We’ll handle the bank.
        </h2>

        <ul className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-12">
          <Card
            title="Pay less than you owe"
            text="Our legal team negotiates a lower one-time payment with your bank or NBFC. Each lender decides its own terms."
            className="bg-navy/10 lg:col-span-7"
          >
            <Bill />
          </Card>
          <Card
            title="Fewer stressful calls"
            text="Forward recovery calls to our legal helpline. Our advocates send notices to stop threats and home visits."
            className="border-[1.5px] border-navy lg:col-span-5"
          >
            <Calls />
          </Card>
          <Card
            title="Everything in writing"
            text="Your bank gives you a formal settlement letter that protects you from future claims. You pay the bank directly."
            className="bg-sun lg:col-span-5"
          >
            <Letter />
          </Card>
          <Card
            title="Lawyers on your side"
            text="Qualified advocates and debt experts run your case, with clear terms and no hidden fees."
            className="bg-navy text-white lg:col-span-7"
          >
            <Image src={team} alt="" unoptimized className="mx-auto w-[94%] max-w-152" />
          </Card>
        </ul>
      </div>
    </section>
  );
}
