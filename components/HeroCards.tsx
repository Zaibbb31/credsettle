import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/* The problems that bring people here, each with how we help. */

const N = "#000c6f";
const Y = "#fbf711";

/** A small picture in the brand colours, on a 48 by 40 grid. */
const Pic = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 48 40" className="w-full" fill="none" stroke={N} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

/** Text is set in em, so one font size scales the whole card. */
const Card = ({ title, help, className, children }: { title: string; help: string; className?: string; children: ReactNode }) => (
  <div
    className={cn(
      "overflow-clip rounded-2xl border-[1.5px] border-navy bg-white text-left text-[0.6875rem] leading-snug tracking-tight shadow-bar lg:text-xs xl:text-[0.8125rem]",
      className,
    )}
  >
    <div className="p-[1em] pt-[1.5em]">
      <p className="text-[1.3em] leading-[1.15] font-semibold tracking-[-0.035em] text-balance">{title}</p>
      {children}
    </div>
    <p className="border-t-[1.5px] border-navy bg-sun px-[1em] py-[0.6em] font-semibold text-navy">{help}</p>
  </div>
);

const CALLS = ["8:02 am", "9:10 am", "11:45 am", "1:15 pm"];

export const CallsCard = () => (
  <Card title="Recovery calls all day?" help="Send them to us.">
    <div className="relative mt-[0.9em]">
      <ul className="grid gap-[0.35em]">
        {CALLS.map((time, i) => (
          <li key={time} style={{ opacity: 1 - i * 0.2 }} className="flex items-center gap-[0.6em] rounded-lg bg-navy/7 p-[0.55em] max-md:last:hidden">
            <svg viewBox="0 0 24 24" className="w-[1.9em] shrink-0" fill="none">
              <circle cx="12" cy="12" r="12" fill={N} />
              <path d="M8.300 6.500c1 0 1.900 2.200 1.500 2.900l-.9 1.100c.6 1.700 1.600 2.700 3.400 3.500l1.100-1c.7-.4 3 .5 3 1.600 0 1.500-1.100 2.600-2.600 2.600-3.800 0-7.500-4-7.500-7.900 0-1.500.8-2.800 2-2.800z" fill={Y} />
            </svg>
            <span className="leading-tight">
              <b className="block font-semibold">Missed call</b>
              {time}
            </span>
          </li>
        ))}
      </ul>
      <span className="absolute -top-[0.8em] -right-[0.5em] grid size-[2.5em] place-items-center rounded-full bg-navy font-semibold text-sun ring-2 ring-white">14</span>
    </div>
  </Card>
);

export const SalaryCard = () => (
  <Card title="EMIs bigger than your salary?" help="We ask for less." className="bg-navy text-white">
    <div className="mt-[1em] grid h-[8.200em] grid-cols-2 items-end gap-[0.7em] text-center font-semibold">
      <div>
        Salary
        <div className="mt-[0.3em] h-[3.4em] rounded-t-md border-[1.5px] border-b-0 border-white" />
      </div>
      <div>
        EMIs
        <div className="mt-[0.3em] h-[6.4em] rounded-t-md bg-sun" />
      </div>
    </div>
    <div className="-mb-[1em] h-px bg-white" />
  </Card>
);

export const InterestCard = () => (
  <Card title="Interest keeps growing?" help="We negotiate it.">
    <svg viewBox="0 0 120 74" className="mt-[0.7em] w-full" fill={Y} stroke={N} strokeWidth="1.8">
      {[1, 2, 4, 7].map((coins, column) =>
        Array.from({ length: coins }, (_, coin) => (
          <path key={`${column}-${coin}`} d={`M${3 + column * 30} ${62 - coin * 8}v5c0 2.800 5.400 5 12 5s12-2.200 12-5v-5`} />
        )).concat(<ellipse key={`${column}-top`} cx={15 + column * 30} cy={62 - (coins - 1) * 8} rx="12" ry="5" />),
      )}
    </svg>
  </Card>
);

const REASONS = [
  {
    name: "Job loss",
    pic: (
      <Pic>
        <path d="M17 12V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5" />
        <rect x="6" y="12" width="36" height="23" rx="3" fill={N} />
        <path d="M6 21c12 5 24 5 36 0" stroke="#fff" />
        <path d="M21 21h6v5h-6z" fill={Y} stroke={Y} />
      </Pic>
    ),
  },
  {
    name: "Hospital bills",
    pic: (
      <Pic>
        <path d="M9 11h30v25H9z" fill="#fff" />
        <path d="M15 4h18v14H15z" fill={Y} />
        <path d="M24 7.500v7M20.500 11h7" strokeWidth="2.600" />
        <path d="M20 26h8v10h-8z" fill={N} />
        <path d="M14 23v3M34 23v3M5 36h38" />
      </Pic>
    ),
  },
  {
    name: "Slow business",
    pic: (
      <Pic>
        <path d="M9 18h30v18H9z" fill="#fff" />
        <path d="M9 5h30l4 11a4.500 4.500 0 0 1-9 0 4.500 4.500 0 0 1-10 0 4.500 4.500 0 0 1-10 0 4.500 4.500 0 0 1-9 0z" fill={Y} />
        <path d="M17 5l-3 11M24 5v11M31 5l3 11M5 36h38" />
        <path d="M14 26h20v6H14z" fill={N} />
      </Pic>
    ),
  },
  {
    name: "Family needs",
    pic: (
      <Pic>
        <path d="M10 19v17h28V19" fill="#fff" />
        <path d="M5 20 24 4l19 16" fill={Y} />
        <path d="M24 32c-9-5.500-6.500-11-3-11 1.800 0 3 1.800 3 1.800s1.200-1.800 3-1.800c3.500 0 6 5.500-3 11z" fill={N} />
      </Pic>
    ),
  },
];

export const ReasonsCard = () => (
  <Card title="What made it hard to pay?" help="We listen first.">
    <ul className="mt-[0.9em] grid grid-cols-2 gap-[0.5em]">
      {REASONS.map(({ name, pic }) => (
        <li key={name} className="flex flex-col items-center gap-[0.4em] rounded-xl bg-navy/7 px-[0.3em] pt-[0.8em] pb-[0.6em] text-center leading-tight font-medium">
          <span className="block w-[4em]">{pic}</span>
          {name}
        </li>
      ))}
    </ul>
  </Card>
);
