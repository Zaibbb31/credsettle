"use client";

import { Agreement02Icon, Home01Icon, RupeeCircleIcon } from "@hugeicons/core-free-icons";
import { NEW_TAB, SITE } from "@/lib/site";
import { NavBar, type NavItem } from "@/components/ui/tubelight-navbar";

const ITEMS: NavItem[] = [
  { name: "Home", section: "home", icon: Home01Icon },
  { name: "Loans", section: "services", icon: RupeeCircleIcon },
  { name: "How we help", section: "benefits", icon: Agreement02Icon },
];

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function SiteNav() {
  return (
    <NavBar
      items={ITEMS}
      logo={
        <a href="#home" aria-label="CredSettle home" className={`block ${FOCUS}`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, nothing to optimize */}
          <img src="/logo.svg" alt="CredSettle" width={114} height={35} className="h-5.5 w-auto sm:h-6.5" />
        </a>
      }
      action={
        <a
          href={SITE.whatsapp}
          {...NEW_TAB}
          className={`flex h-10 items-center rounded-full bg-navy px-5 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-primary ${FOCUS}`}
        >
          Book a call
        </a>
      }
    />
  );
}
