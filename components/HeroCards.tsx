import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import lawyer from "@/public/brand/lawyer.webp";

/* Small pictures in the three brand colours, all on a 48 by 40 grid. */
const N = "#000c6f";
const Y = "#fbf711";

const Pic = ({ children, className }: { children: ReactNode; className?: string }) => (
  <svg viewBox="0 0 48 40" className={cn("w-[4.4em]", className)} fill="none" stroke={N} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const CardPic = () => (
  <Pic>
    <rect x="11" y="6" width="31" height="20" rx="3" fill="#fff" transform="rotate(6 26 16)" />
    <g transform="rotate(-8 22 22)">
      <rect x="5" y="12" width="34" height="22" rx="3" fill={N} />
      <path d="M5 19h34" stroke={Y} strokeWidth="4.5" strokeLinecap="butt" />
      <path d="M10 28h8" stroke="#fff" />
    </g>
  </Pic>
);

const CashPic = () => (
  <Pic>
    <rect x="9" y="5" width="34" height="20" rx="3" fill={N} transform="rotate(7 26 15)" />
    <g transform="rotate(-5 23 23)">
      <rect x="5" y="13" width="36" height="21" rx="3" fill="#fff" />
      <circle cx="23" cy="23.500" r="6.500" fill={Y} />
      <path d="M20.500 20.500h5M20.500 23h5M21 20.500c4.500 0 4.500 4.500 0 4.500l3.500 2.800" strokeWidth="1.3" />
    </g>
  </Pic>
);

const AppPic = () => (
  <Pic>
    <rect x="14" y="3" width="20" height="34" rx="4" fill={N} />
    <rect x="17" y="8" width="14" height="23" rx="1" fill="#fff" stroke="none" />
    <path d="M20 21h8M20 25h5" />
    <circle cx="34" cy="10" r="7" fill={Y} />
    <path d="M34 6.500v4M34 13.300v.1" strokeWidth="2.2" />
  </Pic>
);

const ShopPic = () => (
  <Pic>
    <path d="M9 18h30v18H9z" fill="#fff" />
    <path d="M14 24h7v12h-7z" fill={N} />
    <path d="M26 24h8v6h-8z" fill={Y} />
    <path d="M9 5h30l4 11a4.500 4.500 0 0 1-9 0 4.500 4.500 0 0 1-10 0 4.500 4.500 0 0 1-10 0 4.500 4.500 0 0 1-9 0z" fill={Y} />
    <path d="M17 5l-3 11M24 5v11M31 5l3 11M5 36h38" />
  </Pic>
);

const ChatPic = () => (
  <Pic className="w-full">
    <path d="M6 6h22a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H15l-6 5v-5H6a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3z" fill={N} />
    <path d="M10 12h14M10 16.500h8" stroke="#fff" />
    <path d="M23 18h19a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-2v5l-6-5H23a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3z" fill={Y} />
    <path d="m28 25 3.500 3.500 6-6.500" strokeWidth="2.2" />
  </Pic>
);

const BankPic = () => (
  <Pic className="w-full">
    <path d="M24 3 43 14H5z" fill={Y} />
    <path d="M9 14h30v18H9z" fill="#fff" stroke="none" />
    <path d="M12 17v13M20 17v13M28 17v13M36 17v13" strokeWidth="3.6" />
    <path d="M7 33h34M4 37h40" strokeWidth="2.6" />
  </Pic>
);

const LetterPic = () => (
  <Pic className="w-full">
    <path d="M11 3h19l7 7v27H11z" fill="#fff" />
    <path d="M30 3v7h7M16 15h15M16 20h15M16 25h7" />
    <circle cx="35" cy="30" r="7.500" fill={Y} />
    <path d="m31.500 30 2.700 2.700 4.600-5" strokeWidth="2.2" />
  </Pic>
);

const FlagPic = () => (
  <Pic className="w-full">
    <path d="M17 37V4" strokeWidth="2.6" />
    <path d="M17 5h23l-6 7.500 6 7.500H17z" fill={Y} />
    <path d="M6 37h30" strokeWidth="2.6" />
    <path d="m23 12.500 2.800 2.800 4.700-5" strokeWidth="2.2" />
  </Pic>
);

/** Text is set in em, so one font size scales the whole card. */
const Card = ({ className, children }: { className?: string; children: ReactNode }) => (
  <div
    className={cn(
      "overflow-clip rounded-2xl border-[1.5px] border-navy bg-white text-left text-[0.6875rem] leading-snug tracking-tight shadow-bar lg:text-xs xl:text-[0.8125rem]",
      className,
    )}
  >
    {children}
  </div>
);

const Title = ({ children }: { children: ReactNode }) => (
  <p className="text-[1.3em] leading-[1.15] font-semibold tracking-[-0.035em] text-balance">{children}</p>
);

const LOANS = [
  { name: "Credit card", pic: <CardPic />, on: true },
  { name: "Personal", pic: <CashPic /> },
  { name: "Loan app", pic: <AppPic /> },
  { name: "Business", pic: <ShopPic /> },
];

export const LoanCard = () => (
  <Card className="p-[1em] pt-[1.5em]">
    <Title>Which loan troubles you?</Title>
    <div className="mt-[0.9em] grid grid-cols-2 gap-[0.5em]">
      {LOANS.map(({ name, pic, on }) => (
        <div
          key={name}
          className={cn("relative flex flex-col items-center gap-[0.3em] rounded-xl pt-[0.8em] pb-[0.6em] font-medium", on ? "ring-2 ring-navy ring-inset" : "bg-navy/7")}
        >
          {pic}
          {name}
          {on && (
            <svg viewBox="0 0 20 20" className="absolute -top-[0.4em] -right-[0.4em] w-[1.7em]" fill="none">
              <circle cx="10" cy="10" r="9" fill={N} />
              <path d="m6 10.500 2.800 2.800L14.200 7.500" stroke={Y} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </div>
      ))}
    </div>
  </Card>
);

/** A 24 hour dial with noon at the top. RBI allows recovery calls from 8 am to 7 pm. */
export const HoursCard = () => (
  <Card className="bg-navy p-[1em] pt-[1.5em] text-center text-white">
    <Title>Agents can call only in the day</Title>
    <div className="relative mx-auto mt-[0.8em] w-[8.4em]">
      <svg viewBox="0 0 100 100" fill="none" strokeWidth="13">
        <circle cx="50" cy="50" r="43" stroke="#fff" strokeOpacity="0.25" />
        <circle cx="50" cy="50" r="43" stroke={Y} pathLength="24" strokeDasharray="11 13" transform="rotate(-150 50 50)" />
      </svg>
      <p className="absolute inset-0 grid place-content-center text-[1.25em] leading-[1.1] font-semibold">
        8 am
        <span className="text-[0.65em] font-normal">to</span>7 pm
      </p>
    </div>
  </Card>
);

const PATH = [
  { title: "You tell us", text: "One free call", pic: <ChatPic /> },
  { title: "We ask your bank", text: "To accept less", pic: <BankPic /> },
  { title: "Bank writes back", text: "It can say yes or no", pic: <LetterPic /> },
  { title: "You pay, loan closes", text: "Paid to the bank", pic: <FlagPic /> },
];

export const PathCard = () => (
  <Card>
    <div className="rounded-b-2xl bg-navy p-[1em] pt-[1.5em] text-white">
      <Title>How a settlement works</Title>
    </div>
    <ol className="p-[1em]">
      {PATH.map(({ title, text, pic }, i) => (
        <li key={title} className="relative flex items-center gap-[0.8em] pb-[0.9em] last:pb-0">
          {i < PATH.length - 1 && <span className="absolute top-1/2 left-[1.6em] h-full w-[0.25em] bg-navy" />}
          <span className="relative grid size-[3.4em] shrink-0 place-items-center rounded-full bg-[#eeeff6] p-[0.55em]">{pic}</span>
          <span>
            <b className="block leading-tight font-semibold">{title}</b>
            <span className="text-[0.92em]">{text}</span>
          </span>
        </li>
      ))}
    </ol>
  </Card>
);

export const LawyerCard = () => (
  <Card className="bg-sun pt-[1.5em]">
    <div className="px-[1em]">
      <Title>A lawyer talks for you</Title>
    </div>
    <div className="relative mt-[0.6em] h-[8.6em]">
      <Image src={lawyer} alt="" unoptimized loading="eager" className="absolute -bottom-px left-[0.2em] h-full w-auto max-w-none" />
      <p className="absolute top-[0.9em] right-[0.7em] w-[5.6em] rounded-xl rounded-bl-none bg-navy p-[0.6em] leading-tight font-medium text-white">
        Send me those calls.
      </p>
    </div>
  </Card>
);
