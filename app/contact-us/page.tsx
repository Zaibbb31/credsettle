import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { Call02Icon, Mail01Icon, WhatsappIcon } from "@hugeicons/core-free-icons";
import PrefilledContactForm, { ContactForm } from "@/components/ContactForm";
import Faq from "@/components/Faq";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import { ButtonLink, PenTick } from "@/components/ui/kit";
import { Mark } from "@/components/ui/Mark";
import { SERVICES } from "@/lib/services";
import { NEW_TAB, SITE } from "@/lib/site";
import caller from "@/public/services/loan-app.webp";

export const metadata: Metadata = {
  title: "Contact us: book a free loan settlement call | CredSettle",
  description: "Book a free call about settling your loan or card dues. Send us a message, call, email, or visit our office in Gurugram.",
};

const LOANS = SERVICES.map(({ name }) => name);

const WAYS = [
  { label: "Call", value: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, "")}`, icon: Call02Icon },
  { label: "WhatsApp", value: "Chat with us", href: SITE.whatsapp, icon: WhatsappIcon },
  { label: "Email", value: SITE.email, href: `mailto:${SITE.email}`, icon: Mail01Icon },
];

const HOURS = [
  { days: "Monday to Friday", time: "10 am to 7 pm" },
  { days: "Saturday", time: "10 am to 4 pm" },
  { days: "Sunday", time: "Closed" },
];

const REASONS = ["Face-to-face consultation with legal experts", "Document verification and analysis", "Confidential and secure environment"];

const QUESTIONS = [
  { q: "How can I contact CredSettle?", a: `Send the form on this page, email ${SITE.email}, call ${SITE.phone}, or visit us at ${SITE.address}.` },
  { q: "Do you provide loans?", a: "No. CredSettle does not provide loans. We only help clients settle the loans they already have, through RBI-compliant legal processes." },
  {
    q: "What should I write in the form?",
    a: "Your name, mobile number, email and state are enough. If you can, add which loan it is, how much you owe and whether you are facing harassment.",
  },
  { q: "What happens after I send it?", a: "Our experts read your details and call you back to guide you through the settlement process." },
];

export default function ContactUs() {
  return (
    <>
      <SiteNav />
      <main>
        <header className="mx-auto flex min-h-svh max-w-360 px-3 pt-22 pb-3 md:px-5 md:pt-24 md:pb-5">
          <div className="grid w-full overflow-clip rounded-3xl bg-sun lg:grid-cols-[1fr_1.15fr]">
            <div className="flex flex-col px-6 pt-10 sm:px-10 lg:pt-[6svh] lg:pr-4 lg:pl-12 xl:pl-14">
              <h1 className="text-[clamp(2.875rem,min(6.4vw,10.5svh),6rem)] leading-[0.98] font-semibold tracking-[-0.065em]">
                Let’s get
                <br />
                in touch.
              </h1>
              <p className="mt-5 max-w-sm text-lg leading-snug tracking-tight text-pretty md:text-xl">The first call is free. Tell us about your loan and our legal team will call you back.</p>
              <div className="relative mt-4 hidden min-h-0 grow lg:block">
                <Image src={caller} alt="" unoptimized loading="eager" className="absolute inset-0 size-full object-contain object-bottom-left" />
              </div>
            </div>
            <div className="self-center p-4 pt-8 sm:p-8 lg:py-6 lg:pr-10">
              <div className="paper mx-auto max-w-2xl px-5 py-6 sm:px-9 sm:py-8 short:py-5">
                <h2 className="text-2xl leading-tight font-semibold tracking-[-0.045em] md:text-[1.875rem]">Book your free call</h2>
                <p className="mt-1.5 mb-5 text-[0.9375rem]">We do not give loans. We only help you settle them.</p>
                <Suspense fallback={<ContactForm loans={LOANS} />}>
                  <PrefilledContactForm loans={LOANS} />
                </Suspense>
              </div>
            </div>
          </div>
        </header>

        <section aria-labelledby="visit" className="screen gap-10 pt-24 pb-10 lg:gap-[7svh] short:gap-4 short:pb-5">
          <ul className="wrap grid md:grid-cols-3">
            {WAYS.map(({ label, value, href, icon }) => (
              <li key={label} className="border-t-[1.5px] border-navy">
                <a href={href} {...(href.startsWith("http") && NEW_TAB)} className="group flex items-center gap-4 rounded-sm py-4 md:py-6">
                  <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-navy text-sun">
                    <HugeiconsIcon icon={icon} size={22} strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0 tracking-tight">
                    <span className="block text-sm">{label}</span>
                    <span className="block text-lg font-semibold decoration-sun decoration-4 underline-offset-4 group-hover:underline lg:text-xl">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="wrap grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
            <div>
              <h2 id="visit" className="section-title">
                Or come and <Mark>sit with us.</Mark>
              </h2>
              <p className="lead mt-5 max-w-lg md:text-lg">
                Asking for help is often the hardest part. At our Gurugram office you can talk openly, without being judged, and get a plan that fits what you can pay.
              </p>
              <ul className="mt-6 grid gap-3">
                {REASONS.map((reason) => (
                  <li key={reason} className="flex gap-3.5 leading-snug font-medium tracking-tight">
                    <PenTick className="w-5" />
                    {reason}
                  </li>
                ))}
              </ul>
            </div>
            <div className="on-navy rounded-3xl bg-navy p-6 text-white md:p-9">
              <h3 className="text-2xl font-semibold tracking-[-0.045em] text-sun">Office hours</h3>
              <dl className="mt-3 tracking-tight">
                {HOURS.map(({ days, time }) => (
                  <div key={days} className="flex justify-between gap-4 border-b border-white/25 py-3.5">
                    <dt>{days}</dt>
                    <dd className="font-semibold">{time}</dd>
                  </div>
                ))}
              </dl>
              <address className="mt-6 max-w-sm leading-normal tracking-tight not-italic">{SITE.address}</address>
              <ButtonLink href={SITE.map} arrow className="mt-6 bg-sun text-navy hover:bg-white">
                Get directions
              </ButtonLink>
            </div>
          </div>
        </section>

        <Faq questions={QUESTIONS} className="screen" />
      </main>
      <SiteFooter />
    </>
  );
}
