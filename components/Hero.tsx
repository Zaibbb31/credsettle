import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BankIcon,
  LockIcon,
  ShieldCheckIcon,
  TelephoneIcon,
} from "@inkheart/core-solid-rounded";
import umbrella from "@/public/hero-umbrella.webp";

/**
 * Loan notices that fly in, bounce off the umbrella and settle beside it.
 * Coordinates are in cqw (1% of the scene width) from the scene's top left:
 * `from` = start, `hit` = contact with the umbrella, `rest` = final position.
 */
const NOTICES = [
  { label: "EMI overdue", from: [-52, -44], hit: [6, 4], rest: [-25, -5], tilt: -9, delay: 0.3 },
  { label: "Final notice", from: [142, -46], hit: [74, 3], rest: [109, -7], tilt: 8, delay: 0.55 },
  { label: "Late fee", from: [-66, -26], hit: [-6, 11], rest: [-41, 17], tilt: 7, delay: 0.85 },
  { label: "Card dues", from: [154, -28], hit: [86, 11], rest: [124, 15], tilt: -7, delay: 1.1 },
  { label: "Recovery call", from: [-60, -10], hit: [-9, 15], rest: [-26, 38], tilt: -5, delay: 1.4 },
  { label: "Legal notice", from: [150, -12], hit: [90, 15], rest: [110, 36], tilt: 10, delay: 1.65 },
];

const ASSURANCES = [
  { icon: ShieldCheckIcon, text: "We follow RBI guidelines" },
  { icon: BankIcon, text: "You pay your bank directly" },
  { icon: LockIcon, text: "Your details stay private" },
];

export default function Hero() {
  return (
    <section className="relative isolate flex h-svh min-h-[34rem] flex-col overflow-clip bg-linear-to-b from-white to-primary/20">
      <header className="mx-auto flex w-full max-w-8xl items-center justify-between px-5 py-[min(1.25rem,2svh)] sm:px-8">
        <Link href="/" aria-label="CredSettle home">
          {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, nothing to optimize */}
          <img src="/logo.svg" alt="CredSettle" width={114} height={35} className="h-8 w-auto sm:h-9" />
        </Link>
        <a
          href="#book-call"
          className="rounded-full border border-navy/20 px-5 py-2.5 text-sm font-medium transition-colors hover:border-navy hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Book a call
        </a>
      </header>

      <div className="relative z-10 mx-auto max-w-4xl px-5 pt-[2.5svh] text-center">
        <h1 className="hero-title leading-[1.06] font-semibold tracking-[-0.035em]">
          Loan problems? <br />
          We’ve got you covered.
        </h1>
        <p className="mx-auto mt-[min(1.25rem,2svh)] max-w-xl text-base leading-normal text-balance text-navy/80 sm:text-lg">
          We talk to your bank for you and help you settle your loan or credit
          card dues for a lower amount.
        </p>
        <a
          href="#book-call"
          className="mt-[min(1.75rem,2.8svh)] inline-flex items-center gap-2.5 rounded-full bg-navy px-7 py-[min(1rem,1.8svh)] font-medium text-white transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <HugeiconsIcon icon={TelephoneIcon} size={18} aria-hidden="true" />
          Book a free call
        </a>
      </div>

      <div className="hero-stage">
      <div className="hero-scene">
        <div aria-hidden="true" className="hero-hill absolute -z-10 rounded-[50%] bg-primary/12" />
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={umbrella}
            alt="CredSettle advisors and a client standing together under one large blue umbrella"
            preload
            sizes="(max-width: 640px) 110vw, (orientation: portrait) 92vw, 960px"
            className="h-auto w-full"
          />
        </div>
        <div aria-hidden="true">
          {NOTICES.map(({ label, from, hit, rest, tilt, delay }) => (
            <div
              key={label}
              className="hero-notice"
              style={
                {
                  "--from": `${from[0]}cqw ${from[1]}cqw`,
                  "--hit": `${hit[0]}cqw ${hit[1]}cqw`,
                  "--rest": `${rest[0]}cqw ${rest[1]}cqw`,
                  "--tilt": `${tilt}deg`,
                  "--delay": `${delay}s`,
                } as CSSProperties
              }
            >
              <span className="block text-xs font-semibold whitespace-nowrap">{label}</span>
              <span className="mt-2.5 block h-1 w-full rounded-full bg-navy/15" />
              <span className="mt-1.5 block h-1 w-3/5 rounded-full bg-navy/15" />
            </div>
          ))}
        </div>
      </div>

      </div>

      <div className="relative z-10 bg-navy text-white">
        <ul className="mx-auto grid max-w-5xl grid-cols-3 gap-3 px-4 py-[min(1.25rem,2svh)] text-xs font-medium sm:flex sm:justify-between sm:px-8 sm:text-base">
          {ASSURANCES.map(({ icon, text }) => (
            <li key={text} className="flex flex-col items-center gap-1.5 text-center text-balance sm:flex-row sm:gap-2.5">
              <HugeiconsIcon icon={icon} size={20} aria-hidden="true" className="shrink-0" />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
