"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import shop from "@/public/services/business-loan.webp";
import handshake from "@/public/services/handshake.webp";
import calls from "@/public/services/loan-app.webp";
import advocate from "@/public/services/nbfc-loan.webp";
import couple from "@/public/services/personal-loan.webp";

/* The story as published on credsettle.com/about. One entry a year from 2021,
   so an entry's place in the list is also its last digit. */
const STORY = [
  {
    title: "The Beginning",
    text: "CredSettle was founded to give borrowers a dignified path to debt relief through RBI compliance and empathetic client care.",
    art: calls,
  },
  {
    title: "Strengthening Our Foundation",
    text: "We expanded our legal team and compliance framework to ensure every settlement meets strict legal standards.",
    art: advocate,
  },
  {
    title: "Building Trust and Excellence",
    text: "This year brought strong growth in settled accounts. We refined our negotiation methods to deliver better outcomes for borrowers.",
    art: handshake,
  },
  {
    title: "Expanding Our Reach",
    text: "We expanded our services across India to help more clients achieve debt relief through ethical, RBI-compliant settlements.",
    art: shop,
  },
  {
    title: "A New Chapter for You",
    text: "Our journey continues with a focus on your future. We provide legal solutions that clear your debt and restore your peace of mind.",
    art: couple,
  },
];

/** One screen a year. The year stays put while the scenes scroll by, and its last digit rolls over. */
export default function Story() {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const update = () => {
      const items = [...(list.current?.children ?? [])];
      const reached = items.filter((item) => item.getBoundingClientRect().top < window.innerHeight * 0.55).length;
      setActive(Math.max(0, reached - 1));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <section id="story" aria-label="Our story">
      <div className="wrap grid lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div
          aria-hidden="true"
          className="sticky top-0 z-10 flex h-52 flex-col justify-end self-start bg-white pb-4 lg:h-svh lg:justify-center lg:pt-16 lg:pb-0"
        >
          <span className="flex h-[1em] overflow-y-clip text-[clamp(6.5rem,19vw,16rem)] leading-none font-semibold tracking-[-0.07em] tabular-nums">
            202
            <span
              className="transition-transform duration-700 ease-[cubic-bezier(0.6,0,0.2,1)] motion-reduce:transition-none"
              style={{ transform: `translateY(${-active}em)` }}
            >
              {STORY.map(({ title }, i) => (
                <span key={title} className="block h-[1em]">
                  {i + 1}
                </span>
              ))}
            </span>
          </span>
          <span className="mt-4 flex gap-2 lg:mt-8 lg:max-w-136">
            {STORY.map(({ title }, i) => (
              <span key={title} className={cn("h-1.5 grow rounded-full transition-colors duration-500", i <= active ? "bg-navy" : "bg-navy/12")} />
            ))}
          </span>
        </div>
        <ol ref={list}>
          {STORY.map(({ title, text, art }, i) => (
            <li key={title} className="flex h-[calc(100svh-13rem)] min-h-96 flex-col pt-2 pb-6 lg:h-svh lg:min-h-136 lg:pt-24 lg:pb-10">
              <div className={cn("relative min-h-0 grow overflow-clip rounded-3xl", i % 2 ? "bg-navy/10" : "bg-sun")}>
                <Image src={art} alt="" unoptimized className="absolute inset-0 size-full object-contain object-bottom px-4 pt-6 md:px-8" />
              </div>
              <h3 className="section-title mt-6">
                <span className="sr-only">{2021 + i}: </span>
                {title}
              </h3>
              <p className="lead mt-3 max-w-lg md:text-lg">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
