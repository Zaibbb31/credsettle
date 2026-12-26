import { HugeiconsIcon } from "@hugeicons/react";
import { BubbleChatQuestionIcon, PlusSignIcon, WhatsappIcon } from "@hugeicons/core-free-icons";
import { ButtonLink, Tag, Tile } from "@/components/ui/kit";
import { SITE, whatsapp } from "@/lib/site";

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

export default function Faq() {
  return (
    <section id="faq" className="section">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <div>
          <Tag icon={BubbleChatQuestionIcon}>FAQ</Tag>
          <h2 className="section-title">
            Questions,
            <br />
            answered.
          </h2>
          <div className="mt-8 max-w-sm rounded-3xl bg-mist p-6 max-lg:hidden">
            <Tile icon={WhatsappIcon} />
            <p className="mt-5 font-medium tracking-tight">Something else on your mind?</p>
            <p className="mt-1 text-[0.9375rem] leading-relaxed tracking-tight text-navy/72">Ask our team on WhatsApp.</p>
            <ButtonLink href={whatsapp("Hi, I have a question about settling my loan.")} arrow className="mt-5">
              Ask a question
            </ButtonLink>
          </div>
        </div>

        <div className="grid content-start gap-2.5">
          {QUESTIONS.map(({ q, a }, i) => (
            <details key={q} name="faq" open={i === 0} className="group rounded-3xl bg-mist">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-3xl p-4 pl-6 font-medium tracking-tight md:text-lg">
                {q}
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white transition group-open:rotate-45 group-open:bg-sun">
                  <HugeiconsIcon icon={PlusSignIcon} size={18} strokeWidth={2} aria-hidden="true" />
                </span>
              </summary>
              <p className="lead max-w-xl px-6 pb-6 text-base!">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
