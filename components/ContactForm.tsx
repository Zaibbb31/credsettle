"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon } from "@hugeicons/core-free-icons";
import { NEW_TAB, SITE, whatsapp } from "@/lib/site";
import { cn } from "@/lib/utils";

const STATES = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand",
  "Karnataka", "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha",
  "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Other",
];

const FIELD = "mt-1 block h-11 w-full rounded-none border-b-[1.5px] border-navy/40 bg-transparent text-base tracking-tight placeholder:text-navy/60 focus:border-navy";

function Field({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <label className={cn("block text-sm font-medium tracking-tight", className)}>
      {label}
      {children}
    </label>
  );
}

const Select = ({ options, empty, ...props }: { options: string[]; empty: string; name: string; required?: boolean; defaultValue?: string }) => (
  <span className="relative block">
    <select {...props} className={cn(FIELD, "cursor-pointer appearance-none truncate pr-7")}>
      <option value="">{empty}</option>
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
    <HugeiconsIcon icon={ArrowDown01Icon} size={20} aria-hidden="true" className="pointer-events-none absolute top-3 right-0" />
  </span>
);

/** The form itself. There is no server behind it: it writes the visitor's WhatsApp message for them. */
export function ContactForm({ loans, loan = "", owed = "" }: { loans: string[]; loan?: string; owed?: string }) {
  const [chat, setChat] = useState("");

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const line = (label: string, key: string) => {
      const value = String(data.get(key) ?? "").trim();
      return value && `${label}: ${value}`;
    };
    const message = [
      "Hi, I want to book a free call about settling my loan.",
      line("Name", "name"),
      line("Mobile", "number"),
      line("Email", "email"),
      line("State", "state"),
      line("Loan", "loan"),
      line("Message", "message"),
    ];
    const link = whatsapp(message.filter(Boolean).join("\n"));
    setChat(link);
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={send} className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
      <Field label="Name">
        <input name="name" required maxLength={80} autoComplete="name" placeholder="Your name" className={FIELD} />
      </Field>
      <Field label="Mobile number">
        <input
          name="number"
          type="tel"
          required
          autoComplete="tel"
          placeholder="98765 43210"
          pattern="\s*(\+?91[\s\-]?|0)?[6-9]\d{4}[\s\-]?\d{5}\s*"
          title="A 10-digit Indian mobile number"
          className={FIELD}
        />
      </Field>
      <Field label="Email">
        <input name="email" type="email" required maxLength={120} autoComplete="email" placeholder="you@email.com" className={FIELD} />
      </Field>
      <Field label="State">
        <Select name="state" required options={STATES} empty="Select state" />
      </Field>
      <Field label="Loan (optional)">
        <Select name="loan" options={loans} empty="Select loan" defaultValue={loan} />
      </Field>
      <Field label="Message (optional)">
        <input name="message" maxLength={500} placeholder="Anything we should know?" defaultValue={owed} className={FIELD} />
      </Field>
      <div className="sm:col-span-2">
        <button type="submit" className="mt-2 h-12 w-full cursor-pointer rounded-lg bg-navy px-6 font-medium tracking-tight text-white transition-colors hover:bg-sun hover:text-navy">
          Send on WhatsApp
        </button>
        <p role="status" className={cn("mt-3 text-sm leading-snug font-medium", !chat && "hidden")}>
          {chat && (
            <>
              Your message is ready in WhatsApp. Press send there to reach us. Did it not open?{" "}
              <a href={chat} {...NEW_TAB} className="underline underline-offset-4">
                Open WhatsApp
              </a>
            </>
          )}
        </p>
        <p className="mt-3 text-[0.8125rem] leading-snug text-pretty text-navy/72">
          By sending this, you agree to share these details so we can contact you about our services. See our{" "}
          <a href={SITE.privacy} {...NEW_TAB} className="underline underline-offset-4">
            privacy policy
          </a>
          .
        </p>
      </div>
    </form>
  );
}

/** Fills in what the button that led here already knew. See contact() in lib/site. */
export default function PrefilledContactForm({ loans }: { loans: string[] }) {
  const params = useSearchParams();
  const loan = loans.find((name) => name === params.get("loan"));
  const owed = Number(params.get("owed"));
  return (
    <ContactForm key={params.toString()} loans={loans} loan={loan} owed={owed > 0 ? `I owe about ₹${owed.toLocaleString("en-IN")}.` : ""} />
  );
}
