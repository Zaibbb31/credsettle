import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon, PlusSignIcon } from "@hugeicons/core-free-icons";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import { ButtonLink, PenTick, Tile } from "@/components/ui/kit";
import { Mark } from "@/components/ui/Mark";
import { POSTS } from "@/lib/posts";
import { SERVICES } from "@/lib/services";
import { whatsapp } from "@/lib/site";
import { cn } from "@/lib/utils";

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

  const { name, icon, headline, lead, notice, work, papers, honest, faqs } = service;
  const chat = whatsapp(`Hi, I want to book a free call about settling my ${name.toLowerCase()}.`);
  const notes = notice.lines.filter((line) => typeof line !== "string");
  const post = POSTS.find((item) => item.slug === service.post);

  return (
    <>
      <SiteNav />
      <main>
        <header className="wrap grid gap-14 pt-32 pb-14 md:pt-44 md:pb-20 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16">
          <div>
            <p className="flex items-center gap-3 text-[0.9375rem] font-medium tracking-tight">
              <Tile icon={icon} className="size-9" />
              <span>
                <Link href="/services" className="underline decoration-navy/30 underline-offset-4 hover:decoration-navy">
                  Services
                </Link>{" "}
                / {name}
              </span>
            </p>
            <h1 className="mt-7 text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.14] font-semibold tracking-[-0.055em]">
              {headline[0]}
              <br />
              <Mark>{headline[1]}</Mark>
            </h1>
            <p className="lead mt-6 max-w-lg md:text-lg">{lead}</p>
            <div className="mt-8 flex flex-wrap gap-2.5">
              <ButtonLink href={chat}>Book a free call</ButtonLink>
              <ButtonLink href="#help" variant="line">
                How we help
              </ButtonLink>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-120">
            {notice.chat ? (
              <div className="rounded-[2rem] border-[1.5px] border-navy bg-white p-3 shadow-soft">
                <p className="flex items-center gap-3 rounded-[1.4rem] bg-navy px-4 py-3 font-semibold tracking-tight text-white">
                  <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-white text-lg text-navy">
                    ?
                  </span>
                  {notice.from}
                </p>
                <div className="grid justify-items-start gap-3 px-1 pt-6 pb-8 text-[1.0625rem] leading-snug tracking-tight">
                  {notice.lines.map((line) =>
                    typeof line === "string" ? (
                      <p key={line} className="rounded-2xl rounded-bl-none bg-navy/8 px-4 py-3">
                        {line}
                      </p>
                    ) : (
                      <p key={line.say} className="flex max-w-full items-end gap-2.5 font-medium">
                        <span className="rounded-2xl rounded-bl-none bg-navy/8 px-4 py-3">
                          <Mark>{line.say}</Mark>
                        </span>
                        <b className="mb-1 grid size-6 shrink-0 place-items-center rounded-full bg-navy text-xs text-white">{notes.indexOf(line) + 1}</b>
                      </p>
                    ),
                  )}
                </div>
              </div>
            ) : (
              <div className="paper rotate-[1.2deg] p-6 text-[0.9375rem] sm:p-9">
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
                <div className="mt-5 grid gap-4 text-[1.0625rem] leading-relaxed tracking-tight">
                  {notice.lines.map((line) =>
                    typeof line === "string" ? (
                      <p key={line}>{line}</p>
                    ) : (
                      <p key={line.say} className="flex items-start justify-between gap-3 font-medium">
                        <span>
                          <Mark>{line.say}</Mark>
                        </span>
                        <b className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-navy text-xs text-white">{notes.indexOf(line) + 1}</b>
                      </p>
                    ),
                  )}
                </div>
              </div>
            )}
            <figcaption className="sr-only">A sample of what borrowers receive. Each numbered line is explained below.</figcaption>
          </figure>
        </header>

        <section className="wrap">
          <h2 className="text-2xl font-semibold tracking-[-0.045em] md:text-[1.875rem]">{notice.chat ? "What those messages really mean" : "What that letter really means"}</h2>
          <ol className="mt-6 grid border-t-[1.5px] border-navy lg:grid-cols-3 lg:gap-x-10">
            {notes.map(({ say, means }, i) => (
              <li key={say} className="flex gap-4 border-navy/25 py-6 max-lg:not-first:border-t">
                <b aria-hidden="true" className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-navy text-xs text-white">
                  {i + 1}
                </b>
                <div>
                  <h3 className="leading-snug font-semibold tracking-tight">“{say}”</h3>
                  <p className="mt-2 leading-normal tracking-tight text-pretty">{means}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="help" className="section">
          <div className="wrap grid gap-4 lg:grid-cols-[1.75fr_1fr]">
            <div className="rounded-lg bg-navy p-6 text-white md:p-10">
              <h2 className="section-title">What we do about it</h2>
              <ol className="mt-10 md:mt-16">
                {work.map(({ title, text }) => (
                  <li key={title} className="grid gap-x-10 gap-y-2 border-t border-white/25 py-6 md:grid-cols-2">
                    <h3 className="text-xl leading-tight font-semibold tracking-[-0.035em] text-sun md:text-2xl">{title}</h3>
                    <p className="leading-normal tracking-tight text-pretty">{text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="flex flex-col rounded-lg bg-sun p-6 md:p-10 lg:p-8">
              <h2 className="text-2xl leading-tight font-semibold tracking-[-0.045em] md:text-[1.875rem]">Keep these ready</h2>
              <p className="mt-2 leading-snug tracking-tight">Missing something? Call us anyway.</p>
              <ul className="mt-8 grow">
                {papers.map((paper) => (
                  <li key={paper} className="flex items-center justify-between gap-4 border-t border-navy/40 py-4 leading-snug font-medium tracking-tight">
                    {paper}
                    <PenTick />
                  </li>
                ))}
              </ul>
              <ButtonLink href={chat} arrow className="mt-6 hover:bg-white">
                Send them to us
              </ButtonLink>
            </div>
          </div>
        </section>

        <section className="wrap">
          <h2 className="section-title">
            Before you settle,
            <br />
            know this.
          </h2>
          <ul className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-2">
            {honest.map(({ title, text }) => (
              <li key={title} className="rounded-lg border-[1.5px] border-navy p-6 md:p-9">
                <h3 className="text-2xl leading-tight font-semibold tracking-[-0.045em] text-balance md:text-[1.875rem]">{title}</h3>
                <p className="mt-3 max-w-lg leading-normal tracking-tight text-pretty md:text-[1.0625rem]">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="section">
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
            <div>
              <h2 className="section-title">People also ask us</h2>
              {post && (
                <Link href={`/blog/${post.slug}`} className="group mt-8 block max-w-sm rounded-lg bg-navy/7 p-6 transition-colors hover:bg-sun">
                  <span className="text-sm tracking-tight">Read next</span>
                  <span className="mt-2 flex items-end justify-between gap-4 text-xl leading-snug font-semibold tracking-[-0.035em]">
                    {post.title}
                    <HugeiconsIcon icon={ArrowRight02Icon} size={24} strokeWidth={1.8} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              )}
            </div>
            <div className="self-start border-b-[1.5px] border-navy">
              {faqs.map(({ title, text }, i) => (
                <details key={title} name="faq" open={i === 0} className="group border-t border-navy/25 first:border-t-[1.5px] first:border-navy">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg leading-snug font-semibold tracking-[-0.03em] md:text-[1.375rem]">
                    {title}
                    <HugeiconsIcon icon={PlusSignIcon} size={24} strokeWidth={1.8} aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="max-w-xl pb-7 text-[1.0625rem] leading-normal tracking-tight text-pretty">{text}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <nav aria-label="Other loans" className="wrap pb-14">
          <h2 className="tracking-tight">Another loan troubling you?</h2>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {SERVICES.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/services/${item.slug}`}
                  aria-current={item.slug === slug ? "page" : undefined}
                  className={cn(
                    "inline-flex h-12 items-center rounded-lg px-5 text-lg font-medium tracking-tight ring-1 ring-navy/30 transition-colors ring-inset hover:bg-sun",
                    item.slug === slug && "bg-navy text-white hover:bg-navy",
                  )}
                >
                  {item.name}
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
