import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import { Mark } from "@/components/ui/Mark";
import { POSTS } from "@/lib/posts";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog: plain answers about loans in trouble | CredSettle",
  description: "Recovery calls, missed EMIs, settlement letters and credit reports, explained in simple words.",
};

const TONE = {
  navy: "bg-navy text-sun",
  sun: "bg-sun text-navy",
  tint: "bg-navy/10 text-navy",
  line: "border-[1.5px] border-navy text-navy",
};

/** Wide and narrow covers take turns, so each row leans the other way. */
const wide = (i: number) => [0, 3].includes(i % 4);

export default function Blog() {
  return (
    <>
      <SiteNav />
      <main>
        <header className="wrap grid items-end gap-8 pt-34 pb-12 md:pt-48 md:pb-20 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
          <h1 className="display-title text-balance">
            Loan trouble, in <Mark>plain words.</Mark>
          </h1>
          <p className="lead max-w-md md:text-lg">Short reads for a bad week. Each one starts with the answer and ends with words you can send.</p>
        </header>

        <ul className="wrap grid gap-x-5 gap-y-12 pb-16 md:grid-cols-2 md:gap-y-16 md:pb-24 lg:grid-cols-6">
          {POSTS.map((post, i) => (
            <li key={post.slug} className={wide(i) ? "lg:col-span-4" : "lg:col-span-2"}>
              <Link href={`/blog/${post.slug}`} className="group block">
                <span aria-hidden="true" className={cn("@container relative block overflow-clip rounded-lg", TONE[post.cover.tone])}>
                  <Image
                    src={post.cover.image}
                    alt=""
                    fill
                    unoptimized
                    loading={i < 2 ? "eager" : "lazy"}
                    className="object-cover object-right transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                  />
                  <span
                    className="relative z-10 flex h-64 flex-col justify-end p-[5cqi] leading-[0.95] font-semibold tracking-[-0.06em] md:h-80 lg:h-96"
                    style={{ fontSize: post.cover.size }}
                  >
                    <span className="transition-transform duration-500 ease-out group-hover:-translate-y-2 motion-reduce:transition-none">
                      {post.cover.lines.map((line) => (
                        <span key={line} className="block whitespace-nowrap">
                          {line}
                        </span>
                      ))}
                    </span>
                  </span>
                </span>
                <span className="mt-5 block text-sm tracking-tight">{post.topic}</span>
                <h2 className="mt-2 max-w-xl text-2xl leading-[1.15] font-semibold tracking-[-0.045em] text-balance decoration-sun decoration-4 underline-offset-4 group-hover:underline md:text-[1.75rem]">
                  {post.title}
                </h2>
                <p className="mt-2.5 max-w-lg leading-normal tracking-tight text-pretty text-navy/72">{post.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
