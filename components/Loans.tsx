import type { CSSProperties } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { NEW_TAB, whatsapp } from "@/lib/site";

const LOANS: { name: string; text: string; papers: [string, string][] }[] = [
  { name: "Personal loan", text: "Settle unpaid dues through legal negotiation and close the loan with a bank NOC.", papers: [["Loan statement", "3 EMIs unpaid"], ["Demand notice", "Pay within 7 days"]] },
  { name: "Credit card", text: "Clear your card with a one-time settlement that cuts the interest.", papers: [["Card statement", "Minimum due missed"], ["Interest charged", "Added this month"]] },
  { name: "Business loan", text: "Cash flow trouble? We negotiate your unsecured business loans legally.", papers: [["Overdue letter", "Working capital loan"], ["Legal notice", "Reply in 15 days"]] },
  { name: "Car loan", text: "We negotiate a lower payoff and help protect your car from illegal seizure.", papers: [["EMI bounced", "Auto-debit failed"], ["Seizure warning", "Vehicle loan"]] },
  { name: "NBFC loan", text: "Our advocates negotiate your dues and a full legal closure.", papers: [["Final reminder", "Account overdue"], ["Penal charges", "Added to dues"]] },
  { name: "Loan app", text: "Threats from loan apps? We defend you and get an official closure.", papers: [["“Pay today or else”", "Message, 7:02 am"], ["23 missed calls", "Unknown numbers"]] },
];

/** A drawer of case files, tabs staggered. Each opens a chat that already names the loan. */
export default function Loans() {
  return (
    <section id="loans" aria-labelledby="loans-title" className="scroll-mt-20 pb-16 md:pb-24">
      <h2 id="loans-title" className="sr-only">
        Loans we settle
      </h2>
      <ul className="wrap grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-12">
        {LOANS.map(({ name, text, papers }, i) => (
          <li key={name}>
            <a
              href={whatsapp(`Hi, I want to book a free call about settling my ${name.toLowerCase()}.`)}
              {...NEW_TAB}
              className="file relative flex h-full flex-col rounded-lg pt-24 md:pt-28"
            >
              {/* Back of the file, with its tab */}
              <span aria-hidden="true" className="absolute inset-x-0 top-8 bottom-0 rounded-lg border-[1.5px] border-navy bg-sun" />
              <span
                aria-hidden="true"
                style={{ left: `${[7, 34, 61][i % 3]}%` }}
                className="absolute top-3 h-5.5 w-[32%] rounded-t-lg border-[1.5px] border-b-0 border-navy bg-sun"
              />
              {papers.map(([title, line], p) => (
                <span
                  key={title}
                  aria-hidden="true"
                  style={{ "--lift": p ? "3.5deg" : "-3deg", transform: `rotate(${p ? 2 : -1.5}deg)` } as CSSProperties}
                  className={`file-paper paper absolute h-32 w-[52%] p-3 text-xs ${p ? "top-13 right-[5%]" : "top-11 left-[5%]"}`}
                >
                  <b className="block truncate font-semibold">{title}</b>
                  <span className="block truncate">{line}</span>
                </span>
              ))}
              <span className="file-cover relative flex grow flex-col rounded-lg border-[1.5px] border-navy bg-sun p-5 md:min-h-44 md:p-6">
                <span className="flex items-start justify-between gap-3 text-[1.625rem] leading-none font-semibold tracking-[-0.045em] md:text-3xl">
                  {name}
                  <HugeiconsIcon icon={ArrowUpRight01Icon} size={26} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="mt-auto max-w-72 pt-7 text-[0.9375rem] leading-snug tracking-tight text-pretty">{text}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
