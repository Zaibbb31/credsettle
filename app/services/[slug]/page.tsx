import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon, PlusSignIcon } from "@hugeicons/core-free-icons";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import { ButtonLink, PenTick } from "@/components/ui/kit";
import { Mark } from "@/components/ui/Mark";
import { POSTS } from "@/lib/posts";
import { SERVICES } from "@/lib/services";
import { whatsapp } from "@/lib/site";
import { cn } from "@/lib/utils";
import lawyer from "@/public/services/lawyer.webp";

type Props = { params: Promise<{ slug: string }> };

/** Every page here is built ahead of time. An unknown address gets a real 404. */
export const instant = false;
export const ensureStatic = "navigation";

export const generateStaticParams = () => SERVICES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);
  return service ? { title: `${service.name} settlement | CredSettle`, description: service.lead } : {};
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);
  if (!service) notFound();

  const { name, art, headline, lead, notice, work, papers, honest, faqs } = service;
  const chat = whatsapp(`Hi, I want to book a free call about settling my ${name.toLowerCase()}.`);
  const notes = notice.lines.filter((line) => typeof line !== "string");
  const post = POSTS.find((item) => item.slug === service.post);

  return (
    <>
      <SiteNav />
      <main>
        <header className="mx-auto max-w-360 px-3 pt-22 md:px-5 md:pt-26">
          <div className="relative grid overflow-clip rounded-3xl bg-navy/10 lg:min-h-[min(42rem,82svh)] lg:grid-cols-[1.1fr_1fr]">
            <div className="flex flex-col justify-center px-6 pt-8 sm:px-10 lg:py-14 lg:pr-0 lg:pl-16">
              <p className="text-[0.9375rem] font-medium tracking-tight">
                <Link href="/services" className="underline decoration-navy/30 underline-offset-4 hover:decoration-navy">
                  Services
                </Link>{" "}
                / {name}
              </p>
              <h1 className="mt-6 text-[clamp(2.625rem,5.2vw,4.875rem)] leading-[1.1] font-semibold tracking-[-0.06em]">
                {headline[0]}
                <br />
                <Mark>{headline[1]}</Mark>
              </h1>
              <p className="mt-6 max-w-md text-lg leading-snug tracking-tight text-pretty md:text-xl">{lead}</p>
              <div className="mt-8 flex flex-wrap gap-2.5">
                <ButtonLink href={chat}>Book a free call</ButtonLink>
                <ButtonLink href="#notice" variant="line">
                  Read the {notice.chat ? "messages" : "notice"}
                </ButtonLink>
              </div>
            </div>
            <div className="relative h-88 max-lg:mt-8 sm:h-112 lg:h-auto">
              <Image
                src={art}
                alt=""
                unoptimized
                loading="eager"
                className={cn(
                  "absolute inset-0 size-full object-contain object-bottom",
                  ["business-loan-settlement", "car-loan-settlement"].includes(slug) ? "p-6 lg:pr-12 lg:pb-12" : "lg:pt-14",
                  slug === "credit-card-settlement" && "object-right-bottom",
                )}
              />
            </div>
          </div>
        </header>

        <section id="notice" className="section scroll-mt-16">
          <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
            <figure className="relative mx-auto w-full max-w-120 lg:order-last">
              {notice.chat ? (
                <div className="rounded-[2.25rem] bg-navy p-3 shadow-soft lg:rotate-[2deg]">
                  <div className="rounded-[1.6rem] bg-white p-4 sm:p-5">
                    <p className="flex items-center gap-3 border-b border-navy/20 pb-4 font-semibold tracking-tight">
                      <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-navy text-lg text-sun">
                        ?
                      </span>
                      {notice.from}
                    </p>
                    <div className="grid justify-items-start gap-3 pt-6 pb-8 text-[1.0625rem] leading-snug tracking-tight">
                      {notice.lines.map((line) =>
                        typeof line === "string" ? (
                          <p key={line} className="rounded-2xl rounded-bl-none bg-navy/8 px-4 py-3">
                            {line}
                          </p>
                        ) : (
                          <p key={line.say} className="flex items-end gap-2.5 font-medium">
                            <span className="rounded-2xl rounded-bl-none bg-navy/8 px-4 py-3">
                              <Mark>{line.say}</Mark>
                            </span>
                            <b className="mb-1 grid size-7 shrink-0 place-items-center rounded-full bg-navy text-sm text-white">{notes.indexOf(line) + 1}</b>
                          </p>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <span aria-hidden="true" className="paper absolute inset-0 rotate-[-3deg]" />
                  <div className="paper relative rotate-[1.6deg] p-6 text-[0.9375rem] sm:p-9">
                    <p className="flex justify-between gap-4 text-[0.8125rem]">
                      {notice.from} <span>Sample</span>
                    </p>
                    <p className="mt-6 text-2xl leading-tight font-semibold tracking-[-0.04em] text-balance">{notice.title}</p>
                    {notice.rows && (
                      <dl className="mt-5 border-y border-navy/25">
                        {notice.rows.map(([label, value]) => (
                          <div key={label} className="flex justify-between gap-4 border-t border-navy/15 py-2.5 tabular-nums first:border-0">
                            <dt>{label}</dt>
                            <dd className="font-semibold">{value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    <div className="mt-6 grid gap-5 text-lg leading-snug tracking-tight">
                      {notice.lines.map((line) =>
                        typeof line === "string" ? (
                          <p key={line}>{line}</p>
                        ) : (
                          <p key={line.say} className="flex items-start justify-between gap-3 font-medium">
                            <span>
                              <Mark>{line.say}</Mark>
                            </span>
                            <b className="grid size-7 shrink-0 place-items-center rounded-full bg-navy text-sm text-white">{notes.indexOf(line) + 1}</b>
                          </p>
                        ),
                      )}
                    </div>
                  </div>
                </>
              )}
              <figcaption className="sr-only">A sample of what borrowers receive. Each numbered line is explained next to it.</figcaption>
            </figure>

            <div>
              <h2 className="section-title">
                Scary words.
                <br />
                Plain meaning.
              </h2>
              <ol className="mt-8 md:mt-10">
                {notes.map(({ say, means }, i) => (
                  <li key={say} className="flex gap-5 border-t border-navy/25 py-5">
                    <b aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-navy text-white">
                      {i + 1}
                    </b>
                    <div>
                      <h3 className="sr-only">“{say}”</h3>
                      <p className="text-lg leading-snug tracking-tight text-pretty">{means}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="help" className="wrap">
          <div className="on-navy grid overflow-clip rounded-3xl bg-navy text-white lg:grid-cols-[1fr_1.5fr]">
            <div aria-hidden="true" className="relative h-104 overflow-clip bg-sun max-lg:order-last lg:h-auto">
              <Image src={lawyer} alt="" unoptimized className="absolute top-16 left-0 h-[130%] sm:left-[12%] w-auto max-w-none lg:top-24 lg:left-[6%] lg:h-[120%]" />
              <p className="absolute top-5 right-4 max-w-34 rounded-2xl rounded-bl-none bg-navy px-4 py-3 text-lg leading-tight font-medium tracking-tight text-white sm:right-[24%] lg:top-8 lg:right-6">
                {notice.chat ? "Send me those messages." : "Give me that letter."}
              </p>
            </div>
            <div className="p-6 pt-10 md:p-12 lg:p-14">
              <h2 className="section-title">What we do about it</h2>
              <ol className="mt-8 md:mt-12">
                {work.map(({ title, text }) => (
                  <li key={title} className="border-t border-white/25 py-6 last:pb-0">
                    <h3 className="text-2xl leading-tight font-semibold tracking-[-0.045em] text-sun md:text-[1.875rem]">{title}</h3>
                    <p className="mt-2 max-w-lg leading-normal tracking-tight text-pretty md:text-lg">{text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-4 rounded-3xl bg-navy/10 p-6 md:p-10">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <h2 className="text-[1.875rem] leading-tight font-semibold tracking-[-0.05em] md:text-[2.5rem]">Keep these ready</h2>
                <p className="mt-1 text-lg tracking-tight">Missing something? Call us anyway.</p>
              </div>
              <ButtonLink href={chat} arrow>
                Send them to us
              </ButtonLink>
            </div>
            <ul className="mt-8 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
              {papers.map((paper, i) => (
                <li key={paper} className={cn("paper flex min-h-44 flex-col justify-between p-4 md:p-5", ["-rotate-1", "rotate-1", "rotate-[0.5deg]", "rotate-[-1.5deg]"][i % 4])}>
                  <span className="text-lg leading-tight font-semibold tracking-[-0.03em] text-balance md:text-xl">{paper}</span>
                  <span aria-hidden="true" className="flex items-end justify-between">
                    <span className="grid grow gap-1.5">
                      <span className="h-1 w-3/4 rounded-full bg-navy/15" />
                      <span className="h-1 w-1/2 rounded-full bg-navy/15" />
                    </span>
                    <PenTick className="w-9" />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <h2 className="section-title">
              The honest part, <Mark>before you sign.</Mark>
            </h2>
            <ul className="mt-10 grid gap-x-16 gap-y-10 md:mt-14 lg:grid-cols-2">
              {honest.map(({ title, text }) => (
                <li key={title} className="border-t-[1.5px] border-navy pt-6">
                  <h3 className="text-[1.75rem] leading-[1.1] font-semibold tracking-[-0.05em] text-balance md:text-[2.25rem]">{title}</h3>
                  <p className="mt-4 max-w-lg text-lg leading-normal tracking-tight text-pretty">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="wrap grid gap-10 pb-20 md:pb-28 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <div>
            <h2 className="section-title">People also ask us</h2>
            {post && (
              <Link href={`/blog/${post.slug}`} className="group mt-8 block max-w-md overflow-clip rounded-3xl bg-sun p-6 md:p-7">
                <span aria-hidden="true" className="@container block leading-[0.95] font-semibold tracking-[-0.06em]">
                  <span className="block pb-10 text-[17cqi]" style={post.cover.lines.some((line) => line.length > 10) ? { fontSize: "14cqi" } : undefined}>
                    {post.cover.lines.map((line) => (
                      <span key={line} className="block whitespace-nowrap">
                        {line}
                      </span>
                    ))}
                  </span>
                </span>
                <span className="flex items-end justify-between gap-4 border-t border-navy/40 pt-4 text-lg leading-snug font-medium tracking-tight">
                  {post.title}
                  <HugeiconsIcon icon={ArrowRight02Icon} size={24} strokeWidth={1.8} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            )}
          </div>
          <div className="self-start border-b-[1.5px] border-navy">
            {faqs.map(({ title, text }, i) => (
              <details key={title} name="faq" open={i === 0} className="group border-t border-navy/25 first:border-t-[1.5px] first:border-navy">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl leading-snug font-semibold tracking-[-0.035em] md:text-2xl">
                  {title}
                  <HugeiconsIcon icon={PlusSignIcon} size={26} strokeWidth={1.8} aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-45" />
                </summary>
                <p className="max-w-xl pb-8 text-lg leading-normal tracking-tight text-pretty">{text}</p>
              </details>
            ))}
          </div>
        </section>

        <nav aria-label="Other loans" className="wrap pb-16">
          <h2 className="text-[1.875rem] leading-tight font-semibold tracking-[-0.05em] md:text-[2.5rem]">Another loan troubling you?</h2>
          <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
            {SERVICES.filter((item) => item.slug !== slug).map((item, i) => (
              <li key={item.slug} className="max-md:last:col-span-2">
                <Link href={`/services/${item.slug}`} className={cn("group flex h-56 flex-col overflow-clip rounded-2xl", i % 2 ? "bg-sun" : "bg-navy/10")}>
                  <span className="p-4 text-xl leading-none font-semibold tracking-[-0.045em]">{item.name}</span>
                  <span className="relative min-h-0 grow">
                    <Image
                      src={item.art}
                      alt=""
                      unoptimized
                      className={cn("absolute inset-0 size-full origin-bottom object-contain object-bottom transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none", item.slug === "credit-card-settlement" && "object-right-bottom")}
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
