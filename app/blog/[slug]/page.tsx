import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import { ButtonLink, PenTick, Tile } from "@/components/ui/kit";
import { Mark } from "@/components/ui/Mark";
import { POSTS } from "@/lib/posts";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

/** Every page here is built ahead of time. An unknown address gets a real 404. */
export const instant = false;
export const ensureStatic = "navigation";

export const generateStaticParams = () => POSTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((item) => item.slug === slug);
  return post ? { title: `${post.title} | CredSettle`, description: post.summary, openGraph: { type: "article", title: post.title, description: post.summary } } : {};
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const at = POSTS.findIndex((item) => item.slug === slug);
  if (at < 0) notFound();

  const post = POSTS[at];
  const service = SERVICES.find((item) => item.slug === post.service);
  const more = [1, 2].map((step) => POSTS[(at + step) % POSTS.length]);

  return (
    <>
      <SiteNav />
      <main>
        <article className="wrap pt-32 md:pt-44">
          <header>
            <p className="text-[0.9375rem] font-medium tracking-tight">
              <Link href="/blog" className="underline decoration-navy/30 underline-offset-4 hover:decoration-navy">
                Blog
              </Link>{" "}
              / {post.topic}
            </p>
            <h1 className="display-title mt-6 max-w-5xl leading-[1.06] text-balance">{post.title}</h1>
            <div className="mt-10 grid gap-x-12 gap-y-3 rounded-lg bg-sun p-6 md:mt-14 md:p-10 lg:grid-cols-[1fr_3fr]">
              <p className="font-medium tracking-tight">The short answer</p>
              <p className="text-[clamp(1.375rem,2.5vw,2rem)] leading-[1.25] font-medium tracking-[-0.035em] text-pretty">{post.answer}</p>
            </div>
          </header>

          <div className="grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_3fr]">
            <nav aria-label="On this page" className="self-start max-lg:hidden lg:sticky lg:top-28">
              <ol className="border-l border-navy/25">
                {post.sections.map(({ title }, i) => (
                  <li key={title}>
                    <a href={`#part-${i + 1}`} className="-ml-px block border-l-3 border-transparent py-2 pl-5 text-[0.9375rem] leading-snug font-medium tracking-tight text-balance transition-colors hover:border-navy">
                      {title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="max-w-2xl">
              {post.sections.map(({ title, text, list, kind }, i) => (
                <section key={title} id={`part-${i + 1}`} className="scroll-mt-28 not-first:mt-14">
                  <h2 className="text-[clamp(1.625rem,3vw,2.25rem)] leading-[1.12] font-semibold tracking-[-0.045em] text-balance">{title}</h2>
                  {text.map((paragraph) => (
                    <p key={paragraph} className="mt-4 text-lg leading-relaxed tracking-tight text-pretty">
                      {paragraph}
                    </p>
                  ))}
                  {list && (
                    <ul className="mt-6 border-b border-navy/25">
                      {list.map((item, n) => (
                        <li key={item} className="flex gap-4 border-t border-navy/25 py-3.5 text-lg leading-snug font-medium tracking-tight">
                          {kind === "order" ? (
                            <b className="w-5 shrink-0 text-center font-semibold tabular-nums">{n + 1}</b>
                          ) : kind === "avoid" ? (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true" className="mt-0.5 w-5 shrink-0">
                              <path d="M4 5c5 4 10 9 16 15M20 4C14 9 9 14 4 20" />
                            </svg>
                          ) : (
                            <PenTick className="mt-0.5 w-5" />
                          )}
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <aside className="mt-16">
                <h2 className="text-[clamp(1.625rem,3vw,2.25rem)] leading-[1.12] font-semibold tracking-[-0.045em]">
                  Words you <Mark>can use</Mark>
                </h2>
                <div className="mt-6 rounded-2xl rounded-br-none bg-navy p-6 text-white md:p-8">
                  <p className="text-sm tracking-tight">To: {post.say.to}</p>
                  <p className="mt-3 text-xl leading-snug font-medium tracking-[-0.025em] text-pretty">{post.say.text}</p>
                </div>
              </aside>

              <p className="mt-10 text-sm leading-relaxed tracking-tight text-navy/72">
                This is general information, not legal advice for your case. Rules change and every loan is different. For yours,{" "}
                <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="font-medium text-navy underline underline-offset-4">
                  talk to our team
                </a>
                .
              </p>
            </div>
          </div>
        </article>

        {service && (
          <section className="wrap">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-5 rounded-lg border-[1.5px] border-navy p-6 md:p-9">
              <Tile icon={service.icon} className="size-14" />
              <div className="grow basis-72">
                <h2 className="text-2xl leading-tight font-semibold tracking-[-0.045em] md:text-[1.875rem]">{service.name} trouble?</h2>
                <p className="mt-1.5 max-w-xl leading-snug tracking-tight text-pretty">{service.lead}</p>
              </div>
              <ButtonLink href={`/services/${service.slug}`} arrow>
                See how we help
              </ButtonLink>
            </div>
          </section>
        )}

        <section className="wrap section">
          <h2 className="section-title">Keep reading</h2>
          <ul className="mt-8 border-b-[1.5px] border-navy md:mt-12">
            {more.map(({ slug: next, title, topic }) => (
              <li key={next} className="border-t border-navy/25 first:border-t-[1.5px] first:border-navy">
                <Link href={`/blog/${next}`} className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-6 lg:grid-cols-[1fr_3fr_auto]">
                  <span className="text-[0.9375rem] tracking-tight max-lg:col-span-2">{topic}</span>
                  <h3 className="text-xl leading-tight font-semibold tracking-[-0.04em] decoration-sun decoration-4 underline-offset-4 group-hover:underline md:text-[1.75rem]">{title}</h3>
                  <HugeiconsIcon icon={ArrowRight02Icon} size={28} strokeWidth={1.8} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
