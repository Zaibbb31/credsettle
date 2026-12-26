import { HugeiconsIcon } from "@hugeicons/react";
import { QuoteDownIcon, StarIcon } from "@hugeicons/core-free-icons";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink, Tag } from "@/components/ui/kit";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

/* Client reviews as published on credsettle.com. */
const REVIEWS = [
  {
    quote:
      "CredSettle stopped the constant harassment immediately. They negotiated a Personal Loan settlement for far less than I owed, restoring my peace of mind and dignity.",
    name: "Ram Badhoriya",
    loan: "Personal loan",
  },
  {
    quote:
      "After months of stress from credit card debt, CredSettle helped me settle my outstanding balance at 40% of the original amount. The process was smooth and professional.",
    name: "Prabhdeep Singh",
    loan: "Credit card",
  },
  {
    quote:
      "I was struggling with my car loan payments. CredSettle negotiated a settlement that saved me thousands and helped me get back on track financially. Highly recommended!",
    name: "Venugopal K.",
    loan: "Car loan",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="section">
      <div className="wrap">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Tag icon={StarIcon}>Reviews</Tag>
            <h2 className="section-title">
              They were
              <br />
              buried too.
            </h2>
          </div>
          <ButtonLink href={SITE.googleReviews} variant="quiet" arrow>
            {SITE.rating} from {SITE.reviewCount} Google reviews
          </ButtonLink>
        </div>

        <ul className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-3">
          {REVIEWS.map(({ quote, name, loan }, i) => (
            <li key={name}>
              <Reveal delay={i * 0.08} className="h-full">
                <figure className={cn("flex h-full flex-col rounded-4xl p-6 md:p-8", i === 1 ? "bg-sun" : "bg-mist")}>
                  <HugeiconsIcon icon={QuoteDownIcon} size={30} strokeWidth={1.8} aria-hidden="true" className="fill-navy" />
                  <blockquote className="mt-6 grow text-lg leading-normal tracking-[-0.02em] text-pretty">{quote}</blockquote>
                  <figcaption className="mt-10 flex items-center gap-3 leading-snug tracking-tight">
                    <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-navy font-medium text-white">
                      {name[0]}
                    </span>
                    <span>
                      <span className="block font-medium">{name}</span>
                      <span className="text-sm opacity-75">{loan}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
