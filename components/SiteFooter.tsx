import type { CSSProperties } from "react";
import { cacheLife } from "next/cache";
import type { IconSvgElement } from "@hugeicons/react";
import { BankIcon, Car01Icon, CreditCardIcon, FileVerifiedIcon, Money03Icon, Store01Icon } from "@hugeicons/core-free-icons";
import { ButtonLink, Tile, type Tone } from "@/components/ui/kit";
import { NEW_TAB, SITE } from "@/lib/site";

const COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Loans", href: "#loans" },
      { label: "How we help", href: "#help" },
      { label: "Steps", href: "#steps" },
      { label: "Calculator", href: "#calculator" },
    ],
  },
  {
    title: "CredSettle",
    links: [
      { label: "Reviews", href: "#reviews" },
      { label: "FAQ", href: "#faq" },
      { label: "Privacy policy", href: SITE.privacy },
      { label: "Terms", href: SITE.terms },
    ],
  },
  {
    title: "Follow",
    links: [
      { label: "LinkedIn", href: SITE.linkedin },
      { label: "Instagram", href: SITE.instagram },
      { label: "Facebook", href: SITE.facebook },
    ],
  },
];

async function Year() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

/* The loans again, now circling a settled letter instead of hanging overhead. */
const RINGS: { size: string; turn: string; items: { icon: IconSvgElement; tone: Tone; at: number }[] }[] = [
  {
    size: "15rem",
    turn: "44s",
    items: [
      { icon: CreditCardIcon, tone: "white", at: 20 },
      { icon: Car01Icon, tone: "sun", at: 200 },
    ],
  },
  {
    size: "25rem",
    turn: "70s",
    items: [
      { icon: BankIcon, tone: "navy", at: 75 },
      { icon: Store01Icon, tone: "white", at: 195 },
      { icon: Money03Icon, tone: "navy", at: 315 },
    ],
  },
];

const Orbit = () => (
  <div aria-hidden="true" className="absolute top-1/2 right-56 hidden lg:block">
    {RINGS.map(({ size, turn, items }) => (
      <div
        key={size}
        style={{ "--turn": turn, width: size, height: size, margin: `calc(${size} / -2)` } as CSSProperties}
        className="orbit absolute rounded-full border border-navy/12"
      >
        {items.map(({ icon, tone, at }) => (
          <div
            key={at}
            className="absolute top-1/2 left-1/2 -m-5.5"
            style={{ transform: `rotate(${at}deg) translateX(calc(${size} / 2)) rotate(${-at}deg)` }}
          >
            <div className="orbit-item">
              <Tile icon={icon} tone={tone} />
            </div>
          </div>
        ))}
      </div>
    ))}
    <Tile icon={FileVerifiedIcon} tone="sun" className="absolute -m-10 size-20 shadow-lift" />
  </div>
);

export default function SiteFooter() {
  return (
    <footer className="p-2.5 pt-8 md:p-4 md:pt-10">
      <div className="rounded-[2.25rem] bg-white p-2.5 ring-1 ring-navy/10 ring-inset md:p-6">
        <div className="relative overflow-clip rounded-[1.75rem] bg-white p-6 py-10 shadow-soft ring-1 ring-navy/8 ring-inset md:p-12 lg:py-20">
          <h2 className="section-title">
            Make this the
            <br />
            last notice.
          </h2>
          <p className="lead mt-5 max-w-sm">Tell us about your loan. The first call is free, and a legal team is on the other end.</p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <ButtonLink href={SITE.whatsapp}>Book a free call</ButtonLink>
            <ButtonLink href="#calculator" variant="quiet" arrow>
              Try the calculator
            </ButtonLink>
          </div>
          <Orbit />
        </div>

        <div className="grid gap-12 px-4 pt-12 pb-10 md:px-6 lg:grid-cols-[1fr_1.6fr] lg:pt-16">
          <div>
            <span role="img" aria-label="CredSettle" className="logo h-8" />
            <address className="mt-6 max-w-72 text-sm leading-relaxed tracking-tight not-italic text-navy/72">{SITE.address}</address>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {COLUMNS.map(({ title, links }) => (
              <nav key={title} aria-label={title}>
                <h3 className="text-sm font-medium tracking-tight">{title}</h3>
                <ul className="mt-2 text-sm tracking-tight">
                  {links.map(({ label, href }) => (
                    <li key={label}>
                      <a
                        href={href}
                        {...(href.startsWith("http") && NEW_TAB)}
                        className="inline-block rounded-sm py-2 text-navy/72 decoration-sun decoration-3 underline-offset-4 hover:text-navy hover:underline"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mx-4 flex flex-col gap-4 border-t border-navy/12 pt-6 pb-4 text-[0.8125rem] leading-relaxed tracking-tight text-navy/72 md:mx-6 lg:flex-row lg:justify-between lg:gap-16">
          <p className="shrink-0">
            © <Year /> CredSettle. All rights reserved.
          </p>
          <p className="max-w-2xl text-pretty">
            CredSettle is a debt settlement support service operated by {SITE.operator}, Gurugram. We are not a bank, NBFC or lender,
            and we do not give loans. A settlement is not guaranteed, and each lender decides its own terms.
          </p>
        </div>
      </div>
    </footer>
  );
}
