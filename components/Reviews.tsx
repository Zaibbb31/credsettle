import { ButtonLink } from "@/components/ui/kit";
import { Mark } from "@/components/ui/Mark";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

/* Client reviews as published on credsettle.com, split around the words we highlight. */
const REVIEWS = [
  {
    quote: [
      "After months of stress from credit card debt, CredSettle helped me settle my outstanding balance at ",
      "40% of the original amount.",
      " The process was smooth and professional.",
    ],
    name: "Prabhdeep Singh",
    loan: "Credit card",
  },
  {
    quote: [
      "CredSettle ",
      "stopped the constant harassment",
      " immediately. They negotiated a Personal Loan settlement for far less than I owed, restoring my peace of mind and dignity.",
    ],
    name: "Ram Badhoriya",
    loan: "Personal loan",
  },
  {
    quote: [
      "I was struggling with my car loan payments. CredSettle negotiated a settlement that ",
      "saved me thousands",
      " and helped me get back on track financially. Highly recommended!",
    ],
    name: "Venugopal K.",
    loan: "Car loan",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="section">
      <div className="wrap">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="section-title">
            They were
            <br />
            buried too.
          </h2>
          <ButtonLink href={SITE.googleReviews} variant="line" arrow>
            {SITE.rating} from {SITE.reviewCount} Google reviews
          </ButtonLink>
        </div>

        <ul className="mt-10 grid border-t-[1.5px] border-navy md:mt-14 lg:grid-cols-2">
          {REVIEWS.map(({ quote: [before, marked, after], name, loan }, i) => (
            <li
              key={name}
              className={cn(
                "py-8 md:py-10",
                i === 0 && "lg:col-span-2 lg:py-14",
                i > 0 && "border-t border-navy/25",
                i === 1 && "lg:pr-12",
                i === 2 && "lg:border-l lg:pl-12",
              )}
            >
              <figure className={cn("flex h-full flex-col justify-between gap-8", i === 0 && "lg:grid lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16")}>
                <blockquote
                  className={cn(
                    "text-pretty",
                    i === 0
                      ? "max-w-4xl text-[clamp(1.625rem,3.3vw,2.75rem)] leading-[1.2] font-medium tracking-[-0.045em]"
                      : "text-xl leading-snug tracking-[-0.025em]",
                  )}
                >
                  {before}
                  <Mark>{marked}</Mark>
                  {after}
                </blockquote>
                <figcaption className="leading-snug tracking-tight">
                  <span className="block font-semibold">{name}</span>
                  {loan}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
