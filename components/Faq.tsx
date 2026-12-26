import { HugeiconsIcon } from "@hugeicons/react";
import { PlusSignIcon } from "@hugeicons/core-free-icons";
import { ButtonLink } from "@/components/ui/kit";
import { SITE, whatsapp } from "@/lib/site";
import { cn } from "@/lib/utils";

const QUESTIONS = [
  {
    q: "Is a settlement guaranteed?",
    a: "No. Each lender decides its own terms, so nobody can promise a result. We negotiate for you and tell you honestly what looks realistic.",
  },
  {
    q: "Who do I pay the settlement to?",
    a: "Your bank or NBFC, directly. You pay after they have given you a formal settlement letter.",
  },
  {
    q: "What happens to the recovery calls?",
    a: "You can forward them to our legal helpline. Our advocates also send notices to stop threats and home visits.",
  },
  {
    q: "Which loans can you help with?",
    a: "Personal loans, credit cards, unsecured business loans, car loans, NBFC loans and loan apps.",
  },
  {
    q: "What does the first call cost?",
    a: "Nothing. The first call is free, and there are no hidden fees after it.",
  },
  {
    q: "Do you give loans?",
    a: `No. We are not a bank, NBFC or lender. CredSettle is a debt settlement support service run by ${SITE.operator}, Gurugram.`,
  },
];

export default function Faq({ questions = QUESTIONS, className }: { questions?: typeof QUESTIONS; className?: string }) {
  return (
    <section id="faq" className={cn("section", className)}>
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <div>
          <h2 className="section-title">
            Questions,
            <br />
            answered.
          </h2>
          <p className="lead mt-6 max-w-xs">Something else on your mind? Ask our team on WhatsApp.</p>
          <ButtonLink href={whatsapp("Hi, I have a question about settling my loan.")} variant="line" arrow className="mt-6">
            Ask a question
          </ButtonLink>
        </div>

        <div className="self-start border-b-[1.5px] border-navy">
          {questions.map(({ q, a }, i) => (
            <details key={q} name="faq" open={i === 0} className="group border-t border-navy/25 first:border-t-[1.5px] first:border-navy">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg leading-snug font-semibold tracking-[-0.03em] md:text-[1.375rem]">
                {q}
                <HugeiconsIcon
                  icon={PlusSignIcon}
                  size={24}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="shrink-0 transition-transform group-open:rotate-45"
                />
              </summary>
              <p className="max-w-xl pb-7 text-[1.0625rem] leading-normal tracking-tight text-pretty">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
