import type { CSSProperties } from "react";
import type { IconSvgElement } from "@hugeicons/react";
import { BankIcon, Car01Icon, CreditCardIcon, Money03Icon, SmartPhone01Icon, Store01Icon } from "@hugeicons/core-free-icons";
import { Carousel } from "@/components/ui/Carousel";
import { Tile, type Tone } from "@/components/ui/kit";
import { NEW_TAB, whatsapp } from "@/lib/site";

const LOANS: { name: string; text: string; icon: IconSvgElement; tone: Tone; papers: [string, string] }[] = [
  { name: "Personal loan", text: "Settle unpaid dues through legal negotiation and close the loan with a bank NOC.", icon: Money03Icon, tone: "navy", papers: ["Overdue", "Notice"] },
  { name: "Credit card", text: "Clear your card with a one-time settlement that cuts the interest.", icon: CreditCardIcon, tone: "sun", papers: ["Card bill", "Interest"] },
  { name: "Business loan", text: "Cash flow trouble? We negotiate your unsecured business loans legally.", icon: Store01Icon, tone: "navy", papers: ["Demand", "Notice"] },
  { name: "Car loan", text: "We negotiate a lower payoff and help protect your car from illegal seizure.", icon: Car01Icon, tone: "sun", papers: ["EMI due", "Seizure"] },
  { name: "NBFC loan", text: "Our advocates negotiate your dues and a full legal closure.", icon: BankIcon, tone: "navy", papers: ["Reminder", "Overdue"] },
  { name: "Loan app", text: "Threats from loan apps? We defend you and get an official closure.", icon: SmartPhone01Icon, tone: "sun", papers: ["Threats", "Overdue"] },
];

const Lines = () => (
  <span className="mt-2 grid gap-1.5">
    <span className="h-1 rounded-full bg-navy/12" />
    <span className="h-1 w-4/5 rounded-full bg-navy/12" />
  </span>
);

const sheet = (x: string, r: string, y = "0px") => ({ "--x": x, "--r": r, "--y": y }) as CSSProperties;

/** One case folder per loan. Each opens a chat that already names the loan. */
export default function Loans() {
  return (
    <section id="loans" aria-labelledby="loans-title" className="scroll-mt-24 pb-14 md:pb-20">
      <h2 id="loans-title" className="sr-only">
        Loans we settle
      </h2>
      <Carousel id="loan-cards" label="Scroll through the loans" className="wrap md:grid md:grid-cols-2 md:gap-x-4 md:gap-y-10 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-14">
        {LOANS.map(({ name, text, icon, tone, papers }) => (
          <li key={name}>
            <a
              href={whatsapp(`Hi, I want to book a free call about settling my ${name.toLowerCase()}.`)}
              {...NEW_TAB}
              className="folder block rounded-3xl text-center"
            >
              <span aria-hidden="true" className="relative isolate block h-44 overflow-clip rounded-3xl [overflow-clip-margin:2rem] md:h-52">
                <span className="absolute inset-x-0 top-9 bottom-0 rounded-3xl rounded-tl-none bg-navy/10" />
                <span className="absolute top-5 left-0 h-12 w-2/5 rounded-t-2xl bg-navy/10 [clip-path:inset(0_0_2rem)]" />
                <span className="sheet text-left" style={sheet("-46%", "-7deg", "0.375rem")}>
                  <span className="block">{papers[0]}</span>
                  <Lines />
                </span>
                <span className="sheet text-left" style={sheet("46%", "6deg", "0.25rem")}>
                  <span className="block text-right">{papers[1]}</span>
                  <Lines />
                </span>
                <span className="sheet border-transparent! bg-sun! text-center" style={sheet("0%", "-2deg", "0.625rem")}>
                  Settled
                </span>
                <span className="absolute inset-x-0 bottom-0 h-[56%] rounded-3xl bg-white/85 shadow-soft ring-1 ring-navy/8 backdrop-blur-sm ring-inset">
                  <span className="absolute inset-x-5 bottom-5 grid gap-1.5">
                    <span className="h-px bg-navy/10" />
                    <span className="h-px bg-navy/10" />
                  </span>
                  <Tile icon={icon} tone={tone} className="absolute top-4 right-4 rotate-4 md:size-13" />
                </span>
              </span>
              <span className="card-title mt-5 block">{name}</span>
              <span className="mx-auto mt-2 block max-w-xs text-sm leading-relaxed tracking-tight text-pretty text-navy/72 md:text-[0.9375rem]">
                {text}
              </span>
            </a>
          </li>
        ))}
      </Carousel>
    </section>
  );
}
