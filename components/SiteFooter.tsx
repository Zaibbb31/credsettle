import { cacheLife } from "next/cache";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { NEW_TAB, SITE } from "@/lib/site";
import { Footer, type FooterColumn } from "@/components/ui/footer-section";

const COLUMNS: FooterColumn[] = [
  {
    title: "Loans",
    links: [
      { label: "Personal loan", href: "#personal-loan" },
      { label: "Credit card", href: "#credit-card" },
      { label: "Business loan", href: "#business-loan" },
      { label: "Car loan", href: "#car-loan" },
      { label: "NBFC loan", href: "#nbfc-loan" },
      { label: "Loan app", href: "#loan-app" },
    ],
  },
  {
    title: "How we help",
    links: [
      { label: "Pay less than you owe", href: "#benefits" },
      { label: "Fewer stressful calls", href: "#benefits" },
      { label: "Everything in writing", href: "#benefits" },
      { label: "Lawyers on your side", href: "#benefits" },
    ],
  },
  {
    title: "CredSettle",
    links: [
      { label: "Client reviews", href: "#reviews" },
      { label: "LinkedIn", href: SITE.linkedin },
      { label: "Instagram", href: SITE.instagram },
      { label: "Facebook", href: SITE.facebook },
      { label: "Privacy policy", href: SITE.privacy },
      { label: "Terms", href: SITE.terms },
    ],
  },
];

async function Year() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default function SiteFooter() {
  return (
    <div className="page-section bg-white">
      <Footer
        columns={COLUMNS}
        brand={
          <>
            <span role="img" aria-label="CredSettle" className="footer-logo" />
            <div>
              <p className="footer-stamp">Settled</p>
              <p className="mt-6 max-w-xs text-2xl leading-none font-semibold tracking-tight text-balance sm:text-[1.75rem]">
                That’s how we want your loan to end.
              </p>
              <address className="mt-6 max-w-xs text-sm leading-snug not-italic">{SITE.address}</address>
              <p className="mt-3 text-sm">
                © <Year /> CredSettle. All rights reserved.
              </p>
            </div>
          </>
        }
      >
        <div className="flex flex-col gap-6 border-t border-navy/20 pt-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-xl text-sm leading-snug text-pretty text-navy/80">
            CredSettle is a debt settlement support service operated by {SITE.operator}, Gurugram. We are not a bank, NBFC
            or lender, and we do not give loans. A settlement is not guaranteed, and each lender decides its own terms.
          </p>
          <a
            href={SITE.whatsapp}
            {...NEW_TAB}
            className="group inline-flex shrink-0 items-center gap-5 self-start bg-navy px-6 py-3.5 font-medium text-white transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:self-auto"
          >
            Book a free call
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              strokeWidth={2}
              aria-hidden="true"
              className="size-5 transition-transform group-hover:translate-x-1.5"
            />
          </a>
        </div>
      </Footer>
    </div>
  );
}
