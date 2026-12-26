import { cacheLife } from "next/cache";
import Link from "next/link";
import { Hanging } from "@/components/ui/Hanging";
import { ButtonLink, Signature } from "@/components/ui/kit";
import { Mark } from "@/components/ui/Mark";
import { contact, NEW_TAB, SITE } from "@/lib/site";

const COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Services", href: "/services" },
      { label: "How we help", href: "/#help" },
      { label: "Steps", href: "/#steps" },
      { label: "Calculator", href: "/#calculator" },
    ],
  },
  {
    title: "CredSettle",
    links: [
      { label: "About us", href: "/about-us" },
      { label: "Contact us", href: "/contact-us" },
      { label: "Reviews", href: "/#reviews" },
      { label: "FAQ", href: "/#faq" },
      { label: "Blog", href: "/blog" },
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

/** The pile from the top of the page, down to one sheet. */
const LastNotice = () => (
  <Hanging className="w-72 max-lg:static max-lg:mx-auto max-lg:mt-14 max-lg:max-w-full lg:right-[9%] xl:right-[12%] xl:w-80" string="h-14 max-lg:hidden">
    <div className="paper relative p-7 pt-9 pb-8 text-sm">
      <p className="text-xl font-semibold tracking-tight">Loan account closed</p>
      <p className="mt-3">Your settlement has been received. Nothing more is owed on this account.</p>
      <p className="mt-5 flex justify-between border-t border-navy/25 pt-3">
        Amount due <b className="font-semibold">₹0</b>
      </p>
      <Signature className="mt-6 w-28" />
      <p className="mt-1">Bank manager</p>
      <span className="stamp absolute right-5 bottom-8 rotate-[-10deg] text-[1.75rem] lg:text-4xl">Settled</span>
    </div>
  </Hanging>
);

export default function SiteFooter() {
  return (
    <footer className="wrap pt-10 pb-6">
      <div className="border-t-[1.5px] border-navy">
        <div className="relative py-14 md:py-20 lg:min-h-112">
          <h2 className="display-title">
            Make this the
            <br />
            <Mark>last notice.</Mark>
          </h2>
          <p className="lead mt-6 max-w-sm md:text-lg">Tell us about your loan. The first call is free, and a legal team is on the other end.</p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <ButtonLink href={contact()}>Book a free call</ButtonLink>
            <ButtonLink href="/#calculator" variant="line">
              Try the calculator
            </ButtonLink>
          </div>
          <LastNotice />
        </div>

        <div className="grid gap-12 border-t border-navy/25 py-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <span role="img" aria-label="CredSettle" className="logo h-8" />
            <address className="mt-6 max-w-72 text-sm leading-relaxed tracking-tight not-italic text-navy/72">{SITE.address}</address>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {COLUMNS.map(({ title, links }) => (
              <nav key={title} aria-label={title}>
                <h3 className="text-sm font-semibold tracking-tight">{title}</h3>
                <ul className="mt-2 text-sm tracking-tight">
                  {links.map(({ label, href }) => (
                    <li key={label}>
                      <Link
                        href={href}
                        {...(href.startsWith("http") && NEW_TAB)}
                        className="inline-block rounded-sm py-2 text-navy/72 decoration-sun decoration-3 underline-offset-4 hover:text-navy hover:underline"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-navy/25 pt-6 text-[0.8125rem] leading-relaxed tracking-tight text-navy/72 lg:flex-row lg:justify-between lg:gap-16">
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
