"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { PenTick, Signature } from "@/components/ui/kit";
import { cn } from "@/lib/utils";

const Chat = () => (
  <div className="mx-auto grid w-full max-w-sm gap-2.5 text-[0.9375rem] leading-snug tracking-tight">
    <p className="ml-auto max-w-[85%] rounded-xl rounded-br-none bg-navy px-4 py-3 text-balance text-white">
      Hi, I want to book a free call about settling my loan.
    </p>
    <p className="max-w-[85%] rounded-xl rounded-bl-none border border-navy/30 px-4 py-3">Of course. Which loan is troubling you?</p>
    <p className="ml-auto rounded-xl rounded-br-none bg-navy px-4 py-3 text-white">My credit card</p>
    <p className="max-w-[85%] rounded-xl rounded-bl-none border border-navy/30 px-4 py-3">Can we call you at 5 pm today?</p>
  </div>
);

const Papers = () => (
  <ul className="paper mx-auto w-full max-w-sm rotate-1 px-6 py-3 text-[0.9375rem] font-medium">
    {["Loan statement", "Bank notices", "Recovery messages", "Call recordings"].map((paper) => (
      <li key={paper} className="flex items-center justify-between gap-4 border-b border-navy/20 py-3.5 last:border-0">
        {paper}
        <PenTick />
      </li>
    ))}
  </ul>
);

const OFFERS = [
  { who: "Bank asks", amount: "₹2,80,000", size: "100%", look: "border border-navy" },
  { who: "We offer", amount: "₹1,00,000", size: "36%", look: "bg-navy" },
  { who: "Bank comes down", amount: "₹1,90,000", size: "68%", look: "border border-navy" },
  { who: "Both agree", amount: "₹1,40,000", size: "50%", look: "bg-sun border border-navy" },
];

const Offers = () => (
  <div className="mx-auto grid w-full max-w-lg gap-3 text-[0.9375rem] tracking-tight">
    {OFFERS.map(({ who, amount, size, look }) => (
      <div key={who}>
        <p className="flex justify-between tabular-nums">
          {who} <b className="font-semibold">{amount}</b>
        </p>
        <div className={`mt-1 h-5 ${look}`} style={{ width: size }} />
      </div>
    ))}
    <p className="text-[0.8125rem]">Sample figures. Every lender decides its own terms.</p>
  </div>
);

const Closing = () => (
  <div className="paper relative mx-auto w-full max-w-sm rotate-[-1.5deg] p-6 text-[0.8125rem] md:p-7">
    <p className="text-lg leading-tight font-semibold tracking-tight">No objection certificate</p>
    <p className="mt-3">This is to certify that the loan account has been settled and closed. The bank has no further claim on the borrower.</p>
    <p className="mt-4 flex justify-between border-t border-navy/20 pt-2">
      Amount due <b className="font-semibold">₹0</b>
    </p>
    <Signature className="mt-4 w-24" />
    <p className="mt-1">Bank manager</p>
    <span className="stamp absolute right-5 bottom-6 rotate-[-8deg] text-3xl">Closed</span>
  </div>
);

const STEPS: { name: string; text: string; scene: ReactNode }[] = [
  { name: "Book a free call", text: "Send us a short message. The first call costs nothing and there are no hidden fees.", scene: <Chat /> },
  { name: "We read your case", text: "Share your papers. Our advocates go through them and tell you where you stand.", scene: <Papers /> },
  { name: "We negotiate", text: "We talk to your bank or NBFC for a lower one-time payment, and handle the recovery calls.", scene: <Offers /> },
  { name: "You pay and close", text: "Your money goes to the bank, never through us. The loan ends on paper.", scene: <Closing /> },
];

export default function Steps() {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  // The current step is the last card to have reached the middle of the screen.
  useEffect(() => {
    const update = () => {
      const cards = [...(list.current?.children ?? [])];
      const reached = cards.filter((card) => card.getBoundingClientRect().top < window.innerHeight * 0.5).length;
      setActive(Math.max(0, reached - 1));
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <section id="steps" className="section">
      <div className="wrap">
        <h2 className="section-title">
          From first call
          <br />
          to loan closed.
        </h2>

        <div className="mt-10 grid md:mt-14 lg:grid-cols-[1fr_2.9fr] lg:gap-10">
          <ol aria-hidden="true" className="sticky top-32 hidden self-start border-l border-navy/12 lg:block">
            {STEPS.map(({ name }, i) => (
              <li
                key={name}
                className={cn(
                  "-ml-px border-l-3 py-2 pl-5 text-[0.9375rem] font-medium tracking-tight transition-colors",
                  i === active ? "border-navy" : "border-transparent text-navy/60",
                )}
              >
                {name}
              </li>
            ))}
          </ol>

          <ol ref={list} className="grid gap-6">
            {STEPS.map(({ name, text, scene }, i) => (
              <li
                key={name}
                style={{ "--i": i } as CSSProperties}
                className="step grid overflow-clip rounded-lg border-[1.5px] border-navy bg-white md:grid-cols-[1fr_1.35fr]"
              >
                <div className="flex justify-between gap-6 p-5 md:flex-col md:p-8">
                  <span aria-hidden="true" className="text-6xl leading-[0.8] font-semibold tracking-[-0.06em] md:order-first md:text-[8rem]">
                    {i + 1}
                  </span>
                  <div className="max-md:order-first">
                    <h3 className="text-2xl leading-tight font-semibold tracking-[-0.045em] md:text-[1.875rem]">{name}</h3>
                    <p className="mt-2 min-h-16 leading-snug tracking-tight text-pretty md:min-h-22">{text}</p>
                  </div>
                </div>
                <div aria-hidden="true" className="flex h-84 items-center bg-navy/7 p-5 md:h-104 md:p-8">
                  {scene}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
