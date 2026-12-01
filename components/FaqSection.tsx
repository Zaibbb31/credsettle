'use client';

import { useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { MinusSignIcon, PlusSignIcon } from '@inkheart/core-solid-rounded';

const FAQ_ITEMS = [
  {
    question: 'What is an RBI-compliant loan settlement?',
    answer:
      'An RBI-compliant loan settlement is a formal, mutually agreed one-time or structured resolution between you and your lender for a reduced amount when genuine financial hardship prevents full repayment. The bank issues an official settlement letter and closes the loan upon payment.',
  },
  {
    question: 'How does CredSettle negotiate with banks and NBFCs?',
    answer:
      'Our legal and financial specialists review your outstanding balances, document your hardship, and engage directly with your bank or NBFC recovery and settlement teams. We handle every negotiation and ensure you receive a verified settlement letter before paying a single rupee.',
  },
  {
    question: 'Can I settle multiple loans or credit cards together?',
    answer:
      'Yes. Whether you are managing multiple credit card dues, personal loans, or both across different banks, we structure a unified settlement strategy prioritized by urgency and interest burden so you can resolve them step by step.',
  },
  {
    question: 'Will a loan settlement affect my credit score?',
    answer:
      'A settlement is marked as "Settled" on your credit report, which can temporarily impact your score. However, it immediately stops mounting defaults, legal notices, and collection pressure—and our post-settlement guidance helps you rebuild your credit steadily over time.',
  },
  {
    question: 'How long does the loan settlement process take?',
    answer:
      'Most individual credit card or personal loan settlements are negotiated and closed within 3 to 9 months, depending on the lender and your monthly savings pace. Throughout the process, we stand beside you and manage all lender communications.',
  },
];

/**
 * Interactive FAQ accordion section matching the two-column light-blue container layout.
 */
export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="py-16 lg:py-24 bg-white">
      <div className="w-full max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Heading & Contact Prompt */}
          <div className="lg:col-span-4 space-y-3 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 leading-[1.18]">
              Have Question?
              <br />
              We&apos;ve Got{' '}
              <span className="text-[#1F5EFF] font-semibold">Answers.</span>
            </h2>

            <p className="text-sm sm:text-base font-normal text-slate-600">
              Still have questions?{' '}
              <a
                href="#book-call"
                className="text-[#1F5EFF] underline underline-offset-4 hover:text-[#154ed8] transition-colors"
              >
                Contact us
              </a>{' '}
              anytime.
            </p>
          </div>

          {/* Right Column: Soft Blue Container with Accordion Cards */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl bg-[#EEF5FF] p-3 sm:p-4 space-y-3 shadow-[0_2px_12px_rgba(31,94,255,0.04)]">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openIndex === index;

                return (
                  <div
                    key={item.question}
                    className="rounded-xl bg-white shadow-[0_1px_6px_rgba(15,23,42,0.03)] overflow-hidden transition-shadow duration-200"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleItem(index)}
                      className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-4.5 text-left cursor-pointer"
                    >
                      <span className="text-sm sm:text-[15px] font-normal text-slate-900">
                        {item.question}
                      </span>
                      <span className="shrink-0 text-slate-900 flex items-center justify-center">
                        <HugeiconsIcon
                          icon={isOpen ? MinusSignIcon : PlusSignIcon}
                          size={16}
                          className="text-slate-900"
                        />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-4 sm:pb-5 pt-0 text-xs sm:text-sm font-normal text-slate-500 leading-relaxed">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
