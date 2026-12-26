"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import { Call02Icon, FileSearchIcon, HandshakeIcon, Route01Icon, Tick02Icon, FileVerifiedIcon } from "@hugeicons/core-free-icons";
import { Tag, Tile, type Tone } from "@/components/ui/kit";
import { cn } from "@/lib/utils";

const Done = () => (
  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sun">
    <HugeiconsIcon icon={Tick02Icon} size={16} strokeWidth={2.8} />
  </span>
);

const Chat = () => (
  <div className="mx-auto grid w-full max-w-md gap-3 text-[0.9375rem] leading-snug tracking-tight">
    <p className="ml-auto max-w-[85%] rounded-3xl rounded-br-md bg-navy px-5 py-3.5 text-balance text-white">
      Hi, I want to book a free call about settling my loan.
    </p>
    <p className="max-w-[85%] rounded-3xl rounded-bl-md bg-mist px-5 py-3.5">Of course. Which loan is troubling you?</p>
    <p className="ml-auto rounded-full bg-sun px-5 py-2.5 font-medium">Credit card</p>
  </div>
);

const Papers = () => (
  <ul className="mx-auto w-full max-w-md font-medium tracking-tight">
    {["Loan statement", "Bank notices", "Recovery calls and messages"].map((paper) => (
      <li key={paper} className="flex items-center justify-between gap-4 border-b border-navy/8 py-4.5 last:border-0">
        {paper}
        <Done />
      </li>
    ))}
  </ul>
);

const OFFERS = [
  { who: "Lender’s claim", size: "100%", look: "bg-navy/12" },
  { who: "Lender’s first offer", size: "80%", look: "bg-navy/25" },
  { who: "Our counter", size: "42%", look: "bg-navy" },
  { who: "Agreed in writing", size: "56%", look: "bg-sun" },
];

const Offers = () => (
  <div className="mx-auto grid w-full max-w-lg gap-3.5 text-sm font-medium tracking-tight">
    {OFFERS.map(({ who, size, look }) => (
      <div key={who}>
        {who}
        <div className={`mt-1.5 h-6 rounded-lg ${look}`} style={{ width: size }} />
      </div>
    ))}
    <p className="text-xs font-normal text-navy/72">Example only. Every lender decides its own terms.</p>
  </div>
);

const Closing = () => (
  <ol className="mx-auto w-full max-w-md tracking-tight">
    {[
      ["Settlement letter", "Issued by your bank"],
      ["One-time payment", "Paid by you, straight to the bank"],
      ["Loan closed", "Confirmed with a bank NOC"],
    ].map(([title, text]) => (
      <li key={title} className="relative flex gap-4 pb-6 last:pb-0 [&:not(:last-child)]:before:absolute [&:not(:last-child)]:before:top-7 [&:not(:last-child)]:before:bottom-0 [&:not(:last-child)]:before:left-3.5 [&:not(:last-child)]:before:w-px [&:not(:last-child)]:before:bg-navy/20">
        <Done />
        <span className="leading-snug">
          <span className="block font-medium">{title}</span>
          <span className="text-sm text-navy/72">{text}</span>
        </span>
      </li>
    ))}
  </ol>
);

const STEPS: { name: string; text: string; icon: IconSvgElement; tone: Tone; scene: ReactNode }[] = [
  { name: "Book a free call", text: "Message us on WhatsApp. The first call costs nothing and there are no hidden fees.", icon: Call02Icon, tone: "navy", scene: <Chat /> },
  { name: "We read your case", text: "Share your papers. Our advocates go through them and tell you where you stand.", icon: FileSearchIcon, tone: "sun", scene: <Papers /> },
  { name: "We negotiate", text: "We talk to your bank or NBFC for a lower one-time payment, and handle the recovery calls.", icon: HandshakeIcon, tone: "navy", scene: <Offers /> },
  { name: "You pay and close", text: "Your money goes to the bank, never through us. The loan ends on paper.", icon: FileVerifiedIcon, tone: "sun", scene: <Closing /> },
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
        <div className="flex flex-col items-center text-center">
          <Tag icon={Route01Icon}>Steps</Tag>
          <h2 className="section-title">
            From first call
            <br />
            to loan closed.
          </h2>
          <p className="lead mt-5 max-w-md">Four steps, with a lawyer beside you in each one.</p>
        </div>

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
            {STEPS.map(({ name, text, icon, tone, scene }, i) => (
              <li
                key={name}
                style={{ "--i": i } as CSSProperties}
                className="step rounded-4xl bg-mist p-4 shadow-[0_-10px_30px_-12px_rgb(0_12_111/0.14)] ring-1 ring-navy/8 ring-inset md:p-6"
              >
                <div className="flex items-center gap-3.5">
                  <Tile icon={icon} tone={tone} />
                  <h3 className="card-title">{name}</h3>
                </div>
                <div aria-hidden="true" className="mt-4 flex h-76 items-center rounded-3xl bg-white p-5 ring-1 ring-navy/6 ring-inset md:mt-6 md:h-80 md:p-8">
                  {scene}
                </div>
                <p className="mt-4 min-h-18 max-w-lg px-1 text-[0.9375rem] leading-relaxed tracking-tight text-pretty text-navy/72 md:mt-5 md:min-h-12">
                  {text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
